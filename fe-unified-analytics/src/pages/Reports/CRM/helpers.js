import { parseSecondsForLabel } from "../../../utils/dateHelpers"
import { formatNumberThousandSeparatedWithoutCurrency } from "../../../utils/helpers"

export const parseColumnsForFields = (columns, additionalFields) => {
  if (!columns?.order?.length) return []
  const dimensions = columns.order[0]?.options?.map(item => item.key)
  const metrics = columns.order[1]?.options?.map(item => item.key)
  const combined = [...dimensions, ...metrics, ...additionalFields]
  return combined
}

export const parseColumnsForTable = (columns) => {
  if (!columns?.dimensions?.length || !columns?.metrics?.length) return []
  return {
    dimensions: columns.dimensions.flatMap(item => item.options.map(opt => ({ ...opt, label: opt.name, dataTargetKey: opt.key }))),
    metrics: columns.metrics.flatMap(item => item.options.map(opt => ({ ...opt, label: opt.name, dataTargetKey: opt.key })))
  }
}

export const parsePinnedColumns = (columns) => {
  if (!columns?.order?.length) return []
  return columns.order?.[0].options
    .map(item => ({ ...item, label: item.name, dataTargetKey: item.key }))
    .map(item => `${JSON.stringify(item)}`)
}

export const formatDataToType = (value, type) => {
  if (!type) return value || "";
  if (typeof value !== "number" || isNaN(value)) return "N/A";
  if (type === "percentageFromFraction") {
    return `${formatNumberThousandSeparatedWithoutCurrency(
      value * 100,
      "standard",
      0,
      2
    )}%`;
  }
  if (type === "percentage") {
    return `${formatNumberThousandSeparatedWithoutCurrency(
      value,
      "standard",
      0,
      2
    )}%`;
  }
  if (type === "seconds") {
    return parseSecondsForLabel(value);
  }
  return value;
}