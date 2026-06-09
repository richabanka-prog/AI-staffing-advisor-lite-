import JobHealthDistribution from "../../../../../widgets/PredictiveAnalytics/overview/JobHealthDistribution";
import { GLOBAL_FILTER_KEYS } from "../../../../../constants/AppConstants";

const ADDITIONAL_FILTERS = [
  { globalKey: "healthType", localKey: "type" },
  { globalKey: "jobHealthDimension", localKey: "jobHealthParam" },
  { globalKey: "jobHealthMetric", localKey: "jobValueParam" },
  { globalKey: "useOldNewTable", localKey: "useOldNewTable" },
];

const WIDGET_IDENTIFIER = "predictive_analytics_job_health_distribution_by";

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
  title: "Order Health Distribution by",
  titleKey: "Job Health Metrics",
  labelKey: "Job Labels",
  scoreKey: "Job Scores",
  countKey: "Total Jobs",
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
    {
      key: "job^_category",
      display: "Order Category",
      column: "Job category",
      filterKey: "jobCategory",
      placeholder: "Search order categories",
    },
    {
      key: "job^_type",
      display: "Order Type",
      column: "Job type",
      filterKey: "jobType",
      placeholder: "Search order types",
    },
    {
      key: "region",
      display: "Region",
      column: "Region",
      filterKey: "region",
      placeholder: "Search regions",
    },
    {
      key: "branch",
      display: "Branch",
      column: "Branch",
      filterKey: "branch",
      placeholder: "Search branches",
    },
  ],
  metricOptions: [
    {
      key: "time^_to^_fill",
      display: "Time to fill",
      column: "Time to fill",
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
    { globalKey: "jobHealthDimension", localKey: "dimension" },
    { globalKey: "jobHealthMetric", localKey: "metric" },
    { globalKey: "healthType", localKey: "type" },
  ],
  dimensionUpdateKey: "jobHealthDimension",
  metricUpdateKey: "jobHealthMetric",
};

export const JOB_HEALTH_DISTRIBUTION_CONFIG_MAP = {
  buildFilterProps,
  buildPayload,
  buildQueryKey,
  identifierKey: WIDGET_IDENTIFIER,
  Component: JobHealthDistribution,
  downloadedFileName: "Job health distribution",
  config: CONFIG,
};
