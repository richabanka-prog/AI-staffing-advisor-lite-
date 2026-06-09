import BreakdownBy from "../../../../../widgets/PredictiveAnalytics/analytics/BreakdownBy";
import { GLOBAL_FILTER_KEYS } from "../../../../../constants/AppConstants";
import { ORDERS_LOCAL_DIMENSION_FILTERS } from "./ordersLocalFilters";

const ADDITIONAL_FILTERS = [
  { globalKey: "upToDateParam", localKey: "upToDateParam" },
  { globalKey: "breakdownByDimension", localKey: "breakdownParam" },
  { globalKey: "breakdownByMetric", localKey: "breakdownValueParam" },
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

const WIDGET_IDENTIFIER = "predictive_analytics_breakdown_by";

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
  title: "Breakdown by",
  labelKey: "Breakdown Labels",
  jobsKey: "Total Active Orders",
  dateKey: "Event Date",
  prevCurrentKey: "Prev Current",
  parseFromPrevCurrent: true,
  dimensionOptions: [
    {
      key: "client",
      display: "Client",
      column: "Client",
      placeholder: "Search clients",
    },
    {
      key: "cost^_center",
      display: "Cost center",
      column: "Cost center",
      placeholder: "Search cost centers",
    },
    {
      key: "region",
      display: "Region",
      column: "Region",
      placeholder: "Search regions",
    },
    {
      key: "branch",
      display: "Branch",
      column: "Branch",
      placeholder: "Search branches",
    },
    {
      key: "job^_type",
      display: "Order Type",
      column: "Job type",
      placeholder: "Search order types",
    },
    {
      key: "job^_category",
      display: "Order Category",
      column: "Job category",
      placeholder: "Search order categories",
    },
  ],
  metricOptions: [
    {
      key: "time^_to^_fill",
      display: "Time to fill",
      type: "days",
      suffix: "days",
      column: "Time to fill",
      label: "Time to fill (days)",
    },
    {
      key: "fill^_probability",
      display: "Fill probability",
      type: "percentage",
      column: "Fill Probability",
      label: "Fill Probability (%)",
    },
    {
      key: "risk",
      display: "Risk score",
      type: "percentage",
      column: "Risk",
      label: "Risk (%)",
    },
    // {
    //   "key": "overall^_health",
    //   "display": "Overall health",
    //   type: "percentage",
    //   column: "Overall health",
    //   label: "Overall health (%)"
    // }
  ],
  filterTargets: [
    { globalKey: "breakdownByDimension", localKey: "dimension" },
    { globalKey: "breakdownByMetric", localKey: "metric" },
  ],
  dimensionUpdateKey: "breakdownByDimension",
  metricUpdateKey: "breakdownByMetric",
};

export const BREAKDOWN_BY_CONFIG_MAP = {
  buildFilterProps,
  buildPayload,
  buildQueryKey,
  identifierKey: WIDGET_IDENTIFIER,
  Component: BreakdownBy,
  downloadedFileName: "Breakdown by",
  config: CONFIG,
};
