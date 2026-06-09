import RegionHealthDistribution from "../../../../../widgets/PredictiveAnalytics/overview/RegionHealthDistribution";
import { GLOBAL_FILTER_KEYS } from "../../../../../constants/AppConstants";

const ADDITIONAL_FILTERS = [
  { globalKey: "regionHealthDimension", localKey: "regionHealthParam" },
  { globalKey: "regionHealthMetric", localKey: "regionValueParam" },
  { globalKey: "useOldNewTable", localKey: "useOldNewTable" },
];

const WIDGET_IDENTIFIER = "predictive_analytics_region_health_distribution_by";

export const buildQueryKey = ({ filters }) => {
  const keys = [...Object.values(GLOBAL_FILTER_KEYS)];

  const filterMap = keys.reduce((acc, key) => {
    if (filters[key]) {
      acc[key] = filters[key];
    }
    return acc;
  }, {});

  ADDITIONAL_FILTERS.forEach((item) => {
    if (filters[item.globalKey]) {
      filterMap[item.localKey] = filters[item.globalKey];
    }
  });

  return [WIDGET_IDENTIFIER, filterMap];
};

export const buildPayload = ({ filters }) => {
  const keys = [...Object.values(GLOBAL_FILTER_KEYS)];

  const filterMap = keys.reduce((acc, key) => {
    if (filters[key]) {
      acc[key] = filters[key];
    }
    return acc;
  }, {});

  ADDITIONAL_FILTERS.forEach((item) => {
    if (filters[item.globalKey]) {
      filterMap[item.localKey] = filters[item.globalKey];
    }
  });

  return {
    filters: filterMap,
  };
};

export const buildFilterProps = ({ filters, config }) => {
  const filterTargets = config?.filterTargets || [];

  const filterProps = filterTargets.reduce((acc, item) => {
    if (filters[item.globalKey]) {
      acc[item.localKey] = filters[item.globalKey];
    }
    return acc;
  }, {});

  return filterProps;
};

export const CONFIG = {
  title: "Region Health Distribution by",
  titleKey: "Region",
  labelKey: "Region Labels",
  scoreKey: "Region Scores",
  countKey: "Region Metric Count",
  dimensionOptions: [
    {
      key: "client",
      display: "Client",
      column: "Client",
      filterKey: "client",
      placeholder: "Search clients",
    },
    {
      key: "cost^_center",
      display: "Cost center",
      column: "Cost center",
      filterKey: "costCenter",
      placeholder: "Search cost centers",
    },
  ],
  metricOptions: [
    {
      key: "time^_to^_fill",
      display: "Time to fill",
      column: "Average time to fill",
      filterKey: "timeToFillLabel",
      order: ["1 Week", "2 Weeks", "1 Month", "2 Months", "More than 2 Months"],
    },
    {
      key: "fill^_probability",
      display: "Fill probability",
      column: "Fill probability",
      filterKey: "fillProbabilityLabel",
      order: ["Extremely possible", "Highly possible", "Slightly possible", "Possible", "Doubtful"],
    },
    {
      key: "risk",
      display: "Risk score",
      column: "Risk",
      filterKey: "riskGroupLabel",
      order: ["Very low risk", "Low risk", "Medium risk", "High risk", "Very high risk"],
    },
    // { key: "overall^_health", display: "Overall health", column: "Overall health", filterKey: "healthStatus", order: ["Excellent", "Good", "Fair", "Poor", "Critical"] },
  ],
  filterTargets: [
    { globalKey: "healthType", localKey: "type" },
    { globalKey: "regionHealthDimension", localKey: "dimension" },
    { globalKey: "regionHealthMetric", localKey: "metric" },
  ],
  dimensionUpdateKey: "regionHealthDimension",
  metricUpdateKey: "regionHealthMetric",
  filterKey: "region",
};

export const REGION_HEALTH_DISTRIBUTION_CONFIG_MAP = {
  buildFilterProps,
  buildPayload,
  buildQueryKey,
  identifierKey: WIDGET_IDENTIFIER,
  Component: RegionHealthDistribution,
  downloadedFileName: "Region health distribution",
  config: CONFIG,
};
