import { GLOBAL_FILTER_KEYS } from "../../../../../../constants/AppConstants";
import OrdersOverviewV3 from "../../views/ManagerView/components/v3/OrdersOverviewV3";

const WIDGET_IDENTIFIER = "predictive_analytics_orders_overview";

// `predictive_analytics_orders_overview` is shared across Manager (with managerId) and
// Recruiter (with recruiterId) views. Both keys are conditionally included — only the one
// present in combinedFilters lands in the payload.
const ADDITIONAL_FILTERS = [
  { globalKey: "managerId", localKey: "managerId" },
  { globalKey: "recruiterId", localKey: "recruiterId" },
  { globalKey: "entity", localKey: "entity" },
  { globalKey: "useOldNewTable", localKey: "useOldNewTable" },
];

// Widget-local "Evergreen" chip on OrdersOverviewV3: All / Sourcing / Hiring.
// The widget writes its chip state to `ordersOverviewOrderPurpose` via onFilterChange;
// we map it to the canonical `orderPurpose` BE key. Default is "Hiring": when the key is
// absent (first load, no chip clicked yet) we send "hiring". The "All" chip uses the
// sentinel value "all", which omits `orderPurpose` entirely (unfiltered).
const resolveOrderPurpose = (filters) => {
  const raw = filters?.ordersOverviewOrderPurpose;
  if (raw === "all") return undefined;
  return raw || "hiring";
};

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

  const orderPurpose = resolveOrderPurpose(filters);
  if (orderPurpose) filterMap.orderPurpose = orderPurpose;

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

  const orderPurpose = resolveOrderPurpose(filters);
  if (orderPurpose) filterMap.orderPurpose = orderPurpose;

  return { filters: filterMap };
};

export const buildFilterProps = () => ({});

export const CONFIG = {
  showTitle: true,
  title: "Orders Overview",
};

export const MANAGER_ORDERS_OVERVIEW_V3_CONFIG_MAP = {
  buildFilterProps,
  buildPayload,
  buildQueryKey,
  identifierKey: WIDGET_IDENTIFIER,
  Component: OrdersOverviewV3,
  downloadedFileName: "OrdersOverview",
  config: CONFIG,
};
