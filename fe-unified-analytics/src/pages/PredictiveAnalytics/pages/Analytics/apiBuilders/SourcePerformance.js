import SourcePerformance from "../../../../../widgets/PredictiveAnalytics/analytics/SourcePerformance";
import { GLOBAL_FILTER_KEYS } from "../../../../../constants/AppConstants";
import { ORDERS_LOCAL_DIMENSION_FILTERS } from "./ordersLocalFilters";

const ADDITIONAL_FILTERS = [
  { globalKey: "sourceAndFunnelSourceType", localKey: "sourceType" },
  { globalKey: "upToDateParam", localKey: "upToDateParam" },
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

const WIDGET_IDENTIFIER = "predictive_analytics_source_performance";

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
  if (!filters) return {};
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
  clicksKey: "Clicks",
  appliesKey: "Applies",
  showTitle: true,
  title: "Compare sources by",
  spendKey: "Total Spend",
  sourceKey: "Source",
  options: [
    // { "key": "Health Score", "display": "Overall health", type: "percentage", suffix: "%", label: "Avg health score" },
    {
      key: "Average Time to Fill(in days)",
      display: "Time to fill",
      type: "average",
      suffix: "days",
      label: "Avg time to fill",
    },
    {
      key: "Fill Probability",
      display: "Fill probability",
      type: "percentage",
      suffix: "%",
      label: "Avg fill probability",
    },
    {
      key: "Risk Score",
      display: "Risk score",
      type: "percentage",
      suffix: "%",
      label: "Avg risk score",
    },
    { key: "Total Spend", display: "Spend", type: "currency", suffix: "", label: "Avg spend" },
  ],
  filterTargets: [
    { globalKey: "sourceAndFunnelSourceType", localKey: "source" },
    { globalKey: "upToDateParam", localKey: "upToDateParam" },
  ],
  sourceUpdateKey: "sourceAndFunnelSourceType",
  tableSourceUpdateKey: "tableSourceType",
};

export const SOURCE_PERFORMANCE_CONFIG_MAP = {
  buildFilterProps,
  buildPayload,
  buildQueryKey,
  identifierKey: WIDGET_IDENTIFIER,
  Component: SourcePerformance,
  downloadedFileName: "Source performance",
  config: CONFIG,
};
