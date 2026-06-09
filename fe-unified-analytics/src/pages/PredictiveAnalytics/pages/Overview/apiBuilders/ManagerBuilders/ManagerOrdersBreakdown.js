import { GLOBAL_FILTER_KEYS } from "../../../../../../constants/AppConstants";
import OrderPerformanceBreakdownWidget from "../../views/ManagerView/components/OrderPerformanceBreakdownWidget";

const WIDGET_IDENTIFIER = "predictive_analytics_manager_order_breakdowns";

// Widget dimension token → BE `breakdownBy` value. The widget keeps the stable internal tokens
// (client/category/costCenter) — they double as the redirect `dimensionKey` in
// buildOrdersTabUrlFromBreakdownSegment — so the BE-contract naming is confined to this boundary.
// 🟡 BE-contract values: client / jobCategory / costCenter.
const BREAKDOWN_BY_API = {
  client: "client",
  category: "jobCategory",
  costCenter: "costCenter",
};

// Widget metric token → BE `breakdownValueParam` value. 🟡 BE-contract values:
// risk / timeToFill / fillProbability.
const BREAKDOWN_VALUE_API = {
  risk: "risk",
  ttf: "timeToFill",
  fillProbability: "fillProbability",
};

const ADDITIONAL_FILTERS = [
  { globalKey: "managerId", localKey: "managerId" },
  { globalKey: "useOldNewTable", localKey: "useOldNewTable" },
  // Dimension AND metric are BOTH sent to the BE now (breakdownBy + breakdownValueParam), so the
  // returned data is scoped to the chosen metric and switching either refetches.
  { globalKey: "orderBreakdownDimension", localKey: "breakdownBy" },
  { globalKey: "orderBreakdownMetric", localKey: "breakdownValueParam" },
];

// Map a dimension/metric value to its BE token; pass everything else through.
const mapAdditionalValue = (localKey, value) => {
  if (localKey === "breakdownBy") return BREAKDOWN_BY_API[value] ?? value;
  if (localKey === "breakdownValueParam") return BREAKDOWN_VALUE_API[value] ?? value;
  return value;
};

export const buildQueryKey = ({ filters }) => {
  const keys = [...Object.values(GLOBAL_FILTER_KEYS)];
  const filterMap = keys.reduce((acc, key) => {
    if (filters[key]) acc[key] = filters[key];
    return acc;
  }, {});

  ADDITIONAL_FILTERS.forEach((item) => {
    if (filters[item.globalKey]) {
      filterMap[item.localKey] = mapAdditionalValue(item.localKey, filters[item.globalKey]);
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
      filterMap[item.localKey] = mapAdditionalValue(item.localKey, filters[item.globalKey]);
    }
  });

  return { filters: filterMap };
};

// Expose the current dimension + metric selection (the widget's raw tokens, e.g. client / risk) so
// the widget can DERIVE its dropdown selection from props. The widget unmounts during the breakdown
// refetch (ManagerView swaps it for a loader), so deriving from props — which survive the remount
// via the parent's localFilters — keeps the metric dropdown from snapping back to Risk.
export const buildFilterProps = ({ filters }) => ({
  orderBreakdownDimension: filters?.orderBreakdownDimension || null,
  orderBreakdownMetric: filters?.orderBreakdownMetric || null,
});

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
