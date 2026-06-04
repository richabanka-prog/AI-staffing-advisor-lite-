import React from "react";
import { ChangeRow, ChangeIcon } from "./styles";
import { computeMetricDelta } from "../../../../../../../metricDelta";

const ArrowDown = ({ color }) => (
  <svg width="10" height="10" viewBox="0 0 10 10" fill="none">
    <path d="M5 8.5L1 3h8L5 8.5z" fill={color} />
  </svg>
);

const ArrowUp = ({ color }) => (
  <svg width="10" height="10" viewBox="0 0 10 10" fill="none">
    <path d="M5 1.5L9 7H1L5 1.5z" fill={color} />
  </svg>
);

const ChangeIndicator = ({ latest, last, diffType = "normal", suffix = "from last month" }) => {
  // Math + edge cases are shared with the Analytics KpiTrendCard (single source of truth).
  const delta = computeMetricDelta(latest, last, { diffType });
  if (!delta) return null;

  // Equal → genuinely no change (neutral).
  if (delta.noChange) {
    return (
      <ChangeRow $direction="neutral">
        <span>No change</span>
      </ChangeRow>
    );
  }

  // Overview presentation: value-in-parens + "from last month" + a direction arrow.
  const color = delta.direction === "good" ? "#16a34a" : "#dc2626";
  return (
    <ChangeRow $direction={delta.direction}>
      <ChangeIcon>
        {delta.isUp ? <ArrowUp color={color} /> : <ArrowDown color={color} />}
      </ChangeIcon>
      <span>
        {delta.percentDisplay}%({delta.previousDisplay}) {suffix}
      </span>
    </ChangeRow>
  );
};

export default ChangeIndicator;
