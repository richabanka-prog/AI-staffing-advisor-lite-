import { GLOBAL_FILTER_KEYS } from "../../../../../../constants/AppConstants";
import OrderPerformanceBreakdownWidget from "../../views/ManagerView/components/OrderPerformanceBreakdownWidget";

const WIDGET_IDENTIFIER = "predictive_analytics_manager_order_breakdowns";

const ADDITIONAL_FILTERS = [
  { globalKey: "managerId", localKey: "managerId" },
  { globalKey: "useOldNewTable", localKey: "useOldNewTable" },
  { globalKey: "orderBreakdownDimension", localKey: "breakdownBy" },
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

export const buildFilterProps = ({ filters, config }) => {
  return {};
};

export const CONFIG = {
  showTitle: true,
  title: "Order Performance Breakdown",
};

export const MANAGER_ORDER_BREAKDOWNS_CONFIG_MAP = {
  buildFilterProps,
  buildPayload,
  buildQueryKey,
  identifierKey: WIDGET_IDENTIFIER,
  Component: OrderPerformanceBreakdownWidget, // Add your component here
  downloadedFileName: "ManagerOrderBreakdowns",
  config: CONFIG,
};
