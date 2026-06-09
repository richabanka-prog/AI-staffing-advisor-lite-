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

const WIDGET_IDENTIFIER = "predictive_analytics_risky_positions";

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
  title: "Risky Orders",
  iconHeight: 24,
  iconWidth: 24,
  icon: "warning",
  key: "Risky Positions",
  dateKey: "Event Date",
  prevCurrentKey: "Prev Current",
  parseFromPrevCurrent: true,
  type: "average",
  diffType: "reverse",
  dynamicTitle: true,
  showPrimaryGradient: true,
};

export const RISKY_POSITIONS_CONFIG_MAP = {
  buildFilterProps,
  buildPayload,
  buildQueryKey,
  identifierKey: WIDGET_IDENTIFIER,
  Component: StatWithChartWidget,
  downloadedFileName: "Risky Positions",
  config: CONFIG,
};
