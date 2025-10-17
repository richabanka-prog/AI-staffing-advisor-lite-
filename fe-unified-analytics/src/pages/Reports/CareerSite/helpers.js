import { parseSecondsForLabel } from "../../../utils/dateHelpers"
import { formatNumberThousandSeparatedWithoutCurrency } from "../../../utils/helpers"

const checkDSPAndPageMetricSelected = (dimensions = []) => {
  const options = dimensions[0]?.options || [];

  const isDSPSelected = options.some(item => item.name === "DSP");
  const isPageMetricSelected = options.some(
    item => item.name === "Page name" || item.name === "Page URL"
  );

  return { isDSPSelected, isPageMetricSelected };
};

const getMetricsKey = (item, isDSPSelected, isPageMetricSelected) => {
  // check if item contains dspKey
  const keysIncludeDSPorPage = Object.keys(item).includes("dspKey") || Object.keys(item).includes("pageKey")
  if (!keysIncludeDSPorPage) {
    return item.key;
  }
  else {
    if (isDSPSelected) {
      return item.dspKey;
    }
    if (isPageMetricSelected) {
      return item.pageKey;
    }
  }
  return item.key;
}

export const parseColumnsForFields = (columns, additionalFields) => {
  if (!columns?.order?.length) return []
  const dimensions = columns.order[0]?.options?.map(item => item.key)
  const { isDSPSelected, isPageMetricSelected } = checkDSPAndPageMetricSelected(columns?.order);
  const metrics = columns.order[1]?.options?.map(item => getMetricsKey(item, isDSPSelected, isPageMetricSelected))
  const combined = [...dimensions, ...metrics, ...additionalFields]
  return combined
}

export const parseColumnsForTable = (columns) => {
  if (!columns?.dimensions?.length || !columns?.metrics?.length) return []
  const { isDSPSelected, isPageMetricSelected } = checkDSPAndPageMetricSelected(columns.dimensions);
  return {
    dimensions: columns.dimensions.flatMap(item => item.options.map(opt => ({ ...opt, label: opt.name, dataTargetKey: opt.key }))),
    metrics: columns.metrics.flatMap(item => item.options.map(opt => ({ ...opt, label: opt.name, dataTargetKey: getMetricsKey(opt, isDSPSelected, isPageMetricSelected) })))
  }
}

export const parsePinnedColumns = (columns) => {
  if (!columns?.order?.length) return []
  const { isDSPSelected, isPageMetricSelected } = checkDSPAndPageMetricSelected(columns?.order);
  return columns.order?.[0].options
    .map(item => ({ ...item, label: item.name, dataTargetKey: getMetricsKey(item, isDSPSelected, isPageMetricSelected) }))
    .map(item => `${JSON.stringify(item)}`)
}

export const formatDataToType = (value, type) => {
  if (!type || type === "url") return value || "";
  if (typeof value !== "number" || isNaN(value) || !isFinite(value)) return "N/A";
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
