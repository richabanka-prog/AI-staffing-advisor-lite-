import React from "react";
import { ChangeRow, ChangeIcon } from "./styles";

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
  if (latest === null || latest === undefined || last === null || last === undefined) return null;
  if (last === 0) return null;
  if (latest === last)
    return (
      <ChangeRow $direction="neutral">
        <span>0%(0) {suffix}</span>
      </ChangeRow>
    );

  const diff = ((latest - last) / Math.abs(last)) * 100;
  const isUp = diff > 0;
  const direction =
    diffType === "reverse" ? (isUp ? "bad" : "good") : isUp ? "good" : "bad";
  const color = direction === "good" ? "#16a34a" : "#dc2626";
  const formattedDiff =
    Math.abs(diff) < 1 ? Math.abs(diff).toFixed(1) : Math.abs(Math.round(diff)).toString();
  const lastDisplay =
    typeof last === "number" && Number.isFinite(last)
      ? Math.abs(last) < 1 && Math.abs(last) > 0
        ? Number(last).toFixed(2)
        : Math.round(last).toString()
      : last;

  return (
    <ChangeRow $direction={direction}>
      <ChangeIcon>{isUp ? <ArrowUp color={color} /> : <ArrowDown color={color} />}</ChangeIcon>
      <span>
        {formattedDiff}%({lastDisplay}) {suffix}
      </span>
    </ChangeRow>
  );
};

export default ChangeIndicator;
