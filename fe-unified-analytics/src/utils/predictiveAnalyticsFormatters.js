import { formatUAData } from "./helpers";

export const formatPredictiveMetrics = ({ value, column, type = "standard", currencyKey }) => {
  if (typeof value !== "number") return value;
  if (column.toLocaleLowerCase().includes("time to fill")) {
    return `${Math.round(value)} ${type === "compact" ? "d" : "days"}`;
  }
  if (column.toLocaleLowerCase().includes("fill probability")) {
    return `${parseFloat((value * 100).toFixed(1))}%`;
  }
  if (column.toLocaleLowerCase().includes("risk score")) {
    return `${Math.round(value * 100)}%`;
  }
  if (column.toLocaleLowerCase().includes("withdrawal")) {
    return `${parseFloat((value * 100).toFixed(1))}%`;
  }
  if (column.toLocaleLowerCase().includes("health")) {
    return `${Math.round(value * 100)}%`;
  }
  if (column.toLocaleLowerCase().includes("Clicks")) {
    return value.toLocaleString();
  }
  if (column.toLocaleLowerCase().includes("spend")) {
    return formatUAData({
      value,
      currency: currencyKey,
      column: "Spend",
      type: type,
    });
  }
  return Math.round(value).toLocaleString();
};

export const formatPredictiveMetricsRaw = ({ value, column, type = "standard", currencyKey }) => {
  if (typeof value !== "number") return value;
  if (column.toLocaleLowerCase().includes("time to fill")) {
    return Math.round(value);
  }
  if (column.toLocaleLowerCase().includes("fill probability")) {
    return parseFloat((value * 100).toFixed(1));
  }
  if (column.toLocaleLowerCase().includes("risk score")) {
    return value * 100;
  }
  if (column.toLocaleLowerCase().includes("withdrawal")) {
    return value * 100;
  }
  if (column.toLocaleLowerCase().includes("health")) {
    return value * 100;
  }
  if (column.toLocaleLowerCase().includes("Clicks")) {
    return value.toLocaleString();
  }
  if (column.toLocaleLowerCase().includes("spend")) {
    return formatUAData({
      value,
      currency: currencyKey,
      column: "Spend",
      type: type,
    });
  }
  return value;
};
