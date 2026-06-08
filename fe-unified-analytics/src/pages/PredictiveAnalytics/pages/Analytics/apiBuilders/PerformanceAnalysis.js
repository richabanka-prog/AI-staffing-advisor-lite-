import PerformanceAnalysis from "../../../../../widgets/PredictiveAnalytics/analytics/PerformanceAnalysis";
import { GLOBAL_FILTER_KEYS } from "../../../../../constants/AppConstants";
import { ORDERS_LOCAL_DIMENSION_FILTERS } from "./ordersLocalFilters";

const ADDITIONAL_FILTERS = [
  { globalKey: "upToDateParam", localKey: "upToDateParam" },
  { globalKey: "performanceAnalysisDimension", localKey: "performanceParam" },
  { globalKey: "useOldNewTable", localKey: "useOldNewTable" },
  { globalKey: "managerId", localKey: "managerId" },
  { globalKey: "recruiterId", localKey: "recruiterId" },
  { globalKey: "riskGroupLabel", localKey: "riskGroupLabel" },
  { globalKey: "fillProbabilityLabel", localKey: "fillProbabilityLabel" },
  { globalKey: "timeToFillLabel", localKey: "timeToFillLabel" },
  { globalKey: "orderPurpose", localKey: "orderPurpose" },
  // Location / Source / Order-detail "+ Add filters" chips (Leadership had these as no-op chips).
  ...ORDERS_LOCAL_DIMENSION_FILTERS,
];

const WIDGET_IDENTIFIER = "predictive_analytics_performance_analysis_by";

export const buildQueryKey = ({ advancedFilterOptions, filters }) => {
  const keys = [
    ...Object.values(GLOBAL_FILTER_KEYS),
    ...advancedFilterOptions?.map((item) => item.field),
  ];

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

export const buildPayload = ({ filters, advancedFilterOptions }) => {
  const keys = [
    ...Object.values(GLOBAL_FILTER_KEYS),
    ...advancedFilterOptions?.map((item) => item.field),
  ];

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
  showTitle: true,
  title: "Performance analysis by",
  timeToFillKey: "Average Time to Fill(in days)",
  fillProbabilityKey: "Fill Probability",
  riskScoreKey: "Risk Score",
  noOfJobsKey: "Total Jobs",
  labelKey: "Entity Risk Label",
  options: [
    {
      key: "client",
      display: "Client",
      column: "Client",
    },
    {
      key: "region",
      display: "Region",
      column: "Region",
    },
    {
      key: "cost^_center",
      display: "Cost center",
      column: "Cost center",
    },
    {
      key: "branch",
      display: "Branch",
      column: "Branch",
    },
    {
      key: "job^_type",
      display: "Order Type",
      column: "Job type",
    },
    {
      key: "job^_category",
      display: "Order Category",
      column: "Job category",
    },
  ],
  filterTargets: [{ globalKey: "performanceAnalysisDimension", localKey: "dimension" }],
  dimensionUpdateKey: "performanceAnalysisDimension",
};

export const PERFORMANCE_ANALYSIS_CONFIG_MAP = {
  buildFilterProps,
  buildPayload,
  buildQueryKey,
  identifierKey: WIDGET_IDENTIFIER,
  Component: PerformanceAnalysis,
  downloadedFileName: "Performance analysis by",
  config: CONFIG,
};
