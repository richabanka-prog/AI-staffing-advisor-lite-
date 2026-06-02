import { GLOBAL_FILTER_KEYS } from "../../../../../../constants/AppConstants";
import PerformanceOverviewV3 from "../../views/ManagerView/components/v3/PerformanceOverviewV3";

const WIDGET_IDENTIFIER = "predictive_analytics_manager_overview";

const ADDITIONAL_FILTERS = [
  { globalKey: "managerId", localKey: "managerId" },
  { globalKey: "entity", localKey: "entity" },
  { globalKey: "useOldNewTable", localKey: "useOldNewTable" },
];

export const buildQueryKey = ({ filters }) => {
  const keys = [...Object.values(GLOBAL_FILTER_KEYS)];
  const filterMap = keys.reduce((acc, key) => {
    if (filters[key]) acc[key] = filters[key];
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
    if (filters[key]) acc[key] = filters[key];
    return acc;
  }, {});

  ADDITIONAL_FILTERS.forEach((item) => {
    if (filters[item.globalKey]) {
      filterMap[item.localKey] = filters[item.globalKey];
    }
  });

  return { filters: filterMap };
};

export const buildFilterProps = () => ({});

export const CONFIG = {
  showTitle: true,
  title: "Performance Overview",
};

export const MANAGER_OVERVIEW_CONFIG_MAP = {
  buildFilterProps,
  buildPayload,
  buildQueryKey,
  identifierKey: WIDGET_IDENTIFIER,
  Component: PerformanceOverviewV3,
  downloadedFileName: "ManagerPerformanceOverview",
  config: CONFIG,
};
