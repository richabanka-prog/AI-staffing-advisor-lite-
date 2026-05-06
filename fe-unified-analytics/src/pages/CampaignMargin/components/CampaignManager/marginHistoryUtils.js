export function marginsHasHistory(margins) {
  return Array.isArray(margins) && margins.length > 0;
}

function parseYmdUtc(value) {
  if (value == null || String(value).trim() === "") return NaN;
  const str = String(value).slice(0, 10);
  const [y, m, d] = str.split("-").map(Number);
  if (!y || !m || !d) return NaN;
  return Date.UTC(y, m - 1, d);
}

function sortByStartAsc(rows) {
  return [...rows].sort((a, b) => {
    const ta = parseYmdUtc(a?.startDate);
    const tb = parseYmdUtc(b?.startDate);
    if (Number.isNaN(ta) && Number.isNaN(tb)) return 0;
    if (Number.isNaN(ta)) return 1;
    if (Number.isNaN(tb)) return -1;
    return ta - tb;
  });
}

function isNonEmptyDate(value) {
  return value != null && String(value).trim() !== "";
}

/**
 * Expand API margin history with default margin rows for uncovered gaps.
 *
 * Rules:
 * - API rows are marked as source "USER"
 * - Generated rows are marked as source "SYSTEM" with value = defaultMargin (30)
 * - A leading SYSTEM row is added with startDate=null, endDate=firstUser.startDate
 * - Gap SYSTEM rows are added between [prev.endDate, next.startDate) when prev.endDate exists and is before next.startDate
 * - A trailing SYSTEM row is added only when lastUser.endDate is non-null/non-empty (endDate=null)
 * - If there are no API rows, a single SYSTEM row is returned (startDate=null, endDate=null)
 */
export function expandMarginsWithDefault(margins, defaultMargin = 30) {
  const raw = Array.isArray(margins) ? margins : [];
  if (raw.length === 0) {
    return [
      {
        value: defaultMargin,
        startDate: null,
        endDate: null,
        source: "SYSTEM",
      },
    ];
  }

  const userRows = sortByStartAsc(raw).map((r) => ({
    ...r,
    source: "USER",
  }));

  /** @type {Array<{value: number, startDate: string|null, endDate: string|null, source: "SYSTEM"}>} */
  const systemRows = [];

  const first = userRows[0];
  if (isNonEmptyDate(first?.startDate)) {
    systemRows.push({
      value: defaultMargin,
      startDate: null,
      endDate: String(first.startDate).slice(0, 10),
      source: "SYSTEM",
    });
  }

  for (let i = 0; i < userRows.length - 1; i++) {
    const curr = userRows[i];
    const next = userRows[i + 1];
    if (!isNonEmptyDate(curr?.endDate) || !isNonEmptyDate(next?.startDate)) continue;
    const endMs = parseYmdUtc(curr.endDate);
    const nextStartMs = parseYmdUtc(next.startDate);
    if (!Number.isFinite(endMs) || !Number.isFinite(nextStartMs)) continue;
    if (nextStartMs > endMs) {
      systemRows.push({
        value: defaultMargin,
        startDate: String(curr.endDate).slice(0, 10),
        endDate: String(next.startDate).slice(0, 10),
        source: "SYSTEM",
      });
    }
  }

  const last = userRows[userRows.length - 1];
  if (isNonEmptyDate(last?.endDate)) {
    systemRows.push({
      value: defaultMargin,
      startDate: String(last.endDate).slice(0, 10),
      endDate: null,
      source: "SYSTEM",
    });
  }

  return [...userRows, ...systemRows];
}
