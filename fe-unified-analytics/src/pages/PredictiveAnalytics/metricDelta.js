// Shared period-over-period delta computation for Predictive Analytics KPIs.
//
// Both the Analytics KpiTrendCard and the Overview ChangeIndicator render a
// "X% (from last period/month)" comparison. The MATH must be identical in both
// places — only the PRESENTATION differs (Analytics: "X% from last period";
// Overview: "X%(prevValue) from last month"). This is the single source of truth
// for the percentage, the edge cases, and the direction.
//
// Edge cases:
//  - either value null/undefined/non-numeric → return null (caller renders nothing)
//  - both zero → return null (no prior + no current signal)
//  - current === previous → noChange (exact-equality rule)
//  - previous === 0 and current !== 0 → 100% (avoids divide-by-zero)
//  - otherwise → (current - previous) / |previous| * 100
//
// Inputs may arrive as strings ("14", "0") from the BE, so they are coerced to
// numbers before any comparison (string "0" !== number 0 would otherwise break
// the zero-baseline and equality branches).

// Round a percentage for display: < 1 keeps one decimal, otherwise a whole number.
const formatPercentDisplay = (absPct) =>
  absPct < 1 ? absPct.toFixed(1) : Math.round(absPct).toString();

// Format the "previous" value for the Overview parens display: sub-1 magnitudes keep
// two decimals (e.g. 0.47), otherwise a whole number.
const formatPreviousDisplay = (previousNum) =>
  Math.abs(previousNum) < 1 && Math.abs(previousNum) > 0
    ? previousNum.toFixed(2)
    : Math.round(previousNum).toString();

/**
 * Compute the shared KPI delta.
 *
 * @param {number|string} current  current-period value
 * @param {number|string} previous previous-period value
 * @param {object} [opts]
 * @param {"normal"|"reverse"} [opts.diffType="normal"] reverse → an increase is "bad"
 * @returns {null | {
 *   pct: number,            // signed percentage (e.g. -40, 100)
 *   isUp: boolean,          // pct > 0
 *   noChange: boolean,      // current === previous
 *   direction: "good"|"bad"|"neutral",
 *   percentDisplay: string, // unsigned, rounded ("40", "0.5", "100")
 *   previousDisplay: string // previous value for parens display ("0", "13", "0.47")
 * }}
 */
export const computeMetricDelta = (current, previous, { diffType = "normal" } = {}) => {
  if (current === null || current === undefined || previous === null || previous === undefined) {
    return null;
  }

  const currentNum = Number(current);
  const previousNum = Number(previous);
  if (!Number.isFinite(currentNum) || !Number.isFinite(previousNum)) return null;

  // Both zero → nothing to compare.
  if (previousNum === 0 && currentNum === 0) return null;

  const previousDisplay = formatPreviousDisplay(previousNum);

  // Exact-equality rule for "no change".
  if (currentNum === previousNum) {
    return {
      pct: 0,
      isUp: false,
      noChange: true,
      direction: "neutral",
      percentDisplay: "0",
      previousDisplay,
    };
  }

  // Prior was 0 (current non-zero) → 100% increase; otherwise standard formula.
  const pct = previousNum === 0 ? 100 : ((currentNum - previousNum) / Math.abs(previousNum)) * 100;
  const isUp = pct > 0;
  const direction = diffType === "reverse" ? (isUp ? "bad" : "good") : isUp ? "good" : "bad";

  return {
    pct,
    isUp,
    noChange: false,
    direction,
    percentDisplay: formatPercentDisplay(Math.abs(pct)),
    previousDisplay,
  };
};
