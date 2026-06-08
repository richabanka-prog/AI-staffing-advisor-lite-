import StatWithChartWidget from "../../../../../widgets/common/StatWithChart";
import { GLOBAL_FILTER_KEYS } from "../../../../../constants/AppConstants";
import { ORDERS_LOCAL_DIMENSION_FILTERS } from "./ordersLocalFilters";

const ADDITIONAL_FILTERS = [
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

const WIDGET_IDENTIFIER = "predictive_analytics_total_active_jobs";

export const buildQueryKey = ({ filters, advancedFilterOptions }) => {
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
  title: "Total Active Orders",
  iconHeight: 24,
  iconWidth: 24,
  icon: "CRM__hire",
  key: "Total Active Jobs",
  dateKey: "Event Date",
  prevCurrentKey: "Prev Current",
  parseFromPrevCurrent: true,
  type: "average",
  diffType: "normal",
  dynamicTitle: true,
  showPrimaryGradient: true,
};

export const ACTIVE_JOBS_CONFIG_MAP = {
  buildFilterProps,
  buildPayload,
  buildQueryKey,
  identifierKey: WIDGET_IDENTIFIER,
  Component: StatWithChartWidget,
  downloadedFileName: "Active Jobs",
  config: CONFIG,
};
