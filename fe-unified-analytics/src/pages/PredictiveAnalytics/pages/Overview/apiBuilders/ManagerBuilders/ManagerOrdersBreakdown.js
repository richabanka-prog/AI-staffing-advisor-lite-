import { GLOBAL_FILTER_KEYS } from "../../../../../../constants/AppConstants";
import OrderPerformanceBreakdownWidget from "../../views/ManagerView/components/OrderPerformanceBreakdownWidget";

const WIDGET_IDENTIFIER = "predictive_analytics_manager_order_breakdowns";

// Widget dimension token → BE `breakdownBy` value. The widget keeps the stable
// internal tokens (client/category/costCenter) — they double as the redirect
// `dimensionKey` in buildOrdersTabUrlFromBreakdownSegment — so the BE-contract
// naming is confined to this boundary (mirrors hiringFunnelRecruiterId → recruiter
// in ManagerHiringFunnel.js).
const BREAKDOWN_BY_API = {
  client: "client",
  category: "job_category",
  costCenter: "cost_center",
};

const ADDITIONAL_FILTERS = [
  { globalKey: "managerId", localKey: "managerId" },
  { globalKey: "useOldNewTable", localKey: "useOldNewTable" },
  { globalKey: "orderBreakdownDimension", localKey: "breakdown_by" },
  // NOTE: the metric (Risk / Time to fill / Fill probability) is NOT sent to the BE.
  // One response already carries high_risk_*, avg_ttf and avg_fill_probability per row,
  // so the widget switches metric views purely client-side — no refetch.
];

// Map a dimension/breakdown_by value to its BE token; pass everything else through.
const mapAdditionalValue = (localKey, value) =>
  localKey === "breakdown_by" ? (BREAKDOWN_BY_API[value] ?? value) : value;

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
