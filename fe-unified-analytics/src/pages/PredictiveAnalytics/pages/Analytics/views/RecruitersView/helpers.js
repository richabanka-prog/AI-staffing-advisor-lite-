import { useMemo } from "react";
import { useShallow } from "zustand/react/shallow";

import {
  GLOBAL_FILTER_KEYS,
  PREDICTIVE_ANALYTICS_IDENTIFIERS,
} from "../../../../../../constants/AppConstants";
import { useFetchWidgetsForDashboard } from "../../../../../../api/common";
import { useGlobalDataStore, useGlobalFiltersStore } from "../../../../../../stores/global";
import { getDashboardIdForProduct } from "../../../../../../utils/helpers";

// Widget identifiers (without the _pre_prod suffix). Backend may suffix with _pre_prod;
// we match either using startsWith.
export const WIDGET_IDS = {
  // TA Lead / Manager KPI row
  ACTIVE_RECRUITER: "predictive_analytics_active_recruiter",
  AVG_ORDERS_TREND: "predictive_analytics_average_orders_trend",
  OVERLOADED_TREND: "predictive_analytics_overloaded_recruiters_trend",
  // TA Lead / Manager Row 2
  OVERLOADED_BY: "predictive_analytics_overloaded_recruiter_by",
  // Shared scatter (TA Lead / Manager Row 3; Recruiter Row 2)
  RECRUITERS_COMPARISON: "predictive_analytics_recruiters_comparison",
  // TA Lead / Manager Row 3 Widget 6
  RECRUITER_BANDWIDTH_DISTRIBUTION: "predictive_analytics_recruiter_bandwidth_distribution",
  // Shared table Row 4
  ALL_RECRUITERS_TABLE: "predictive_analytics_all_recruiters_in_the_team",

  // Recruiter persona KPI row
  TOTAL_CLIENTS: "predictive_analytics_total_clients_trend",
  TOTAL_ORDER_CATEGORIES: "predictive_analytics_total_order_categories_trend",
  TOTAL_HIRES: "predictive_analytics_total_hires_trend",
  WITHDRAWAL_RATE: "predictive_analytics_withdrawal_rate_trend",
  // Recruiter persona Row 2 Widget 5
  RECRUITER_ORDERS_BY: "predictive_analytics_recruiter_orders_by",
  // Recruiter persona Row 3
  RECRUITER_HIRING_FUNNEL: "predictive_analytics_recruiter_hiring_funnel",
};

// Filter keys passed in payloads. Manager / Recruiter persona builders inject these.
const FILTER_KEYS_FOR_PAYLOAD = [
  ...Object.values(GLOBAL_FILTER_KEYS),
  "managerId",
  "managerIdFilter",
  "recruiterId",
  "recruiterIdFilter",
  "overLoadRecruiterBy",
  "ordersBy",
  "useOldNewTable",
  "upToDateParam",
  "weekStartDay",
  // Dimension filters seeded from the Overview "Recruiter Capacity By" row redirect.
  // TODO(BE): confirm these keys are honored by the Recruiters sub-tab widgets.
  "client",
  "costCenter",
  "region",
  "team",
  "jobCategory",
  "jobType",
  "branch",
];

const pickFilters = (filters) => {
  if (!filters) return {};
  return FILTER_KEYS_FOR_PAYLOAD.reduce((acc, key) => {
    if (filters[key] !== undefined && filters[key] !== null && filters[key] !== "") {
      acc[key] = filters[key];
    }
    return acc;
  }, {});
};

/**
 * Build a single useFetchWidgetsData entry for a widget id + optional local params.
 * Returns null when filters are not yet ready.
 */
export const buildKpiQueryEntry = ({
  filters,
  widgetId,
  localParams = {},
  enabled = true,
  stripKeys = [],
}) => {
  if (!widgetId) return null;
  let filterMap = { ...pickFilters(filters), ...localParams };
  if (stripKeys?.length) {
    filterMap = Object.fromEntries(
      Object.entries(filterMap).filter(([k]) => !stripKeys.includes(k))
    );
  }
  return {
    queryKey: [widgetId, filterMap],
    payload: { filters: filterMap },
    apiIdentifier: widgetId,
    enabled: enabled && !!filters,
    productId: PREDICTIVE_ANALYTICS_IDENTIFIERS.apiIdentifierKey,
  };
};

/**
 * Resolve the actual widgetId (with potential _pre_prod suffix) from a list of widgets
 * for a given identifier prefix. Uses startsWith to support either base or _pre_prod ids.
 */
export const resolveWidgetId = (widgetList, prefix) => {
  if (!widgetList?.length || !prefix) return null;
  return widgetList.find((w) => w?.widgetId?.startsWith(prefix))?.widgetId || null;
};

// Buckets to search per persona, in priority order. The first bucket containing
// a given widget id wins. TA Lead falls back to `main` and `managerDashboard`
// because a handful of widgets (e.g. predictive_analytics_active_recruiter) are
// not in the `overview` bucket but exist elsewhere in the dashboard payload.
const BUCKETS_BY_PERSONA = {
  ta_lead: ["overview", "main", "managerDashboard"],
  manager: ["managerDashboard"],
  recruiter: ["recruiterDashboard"],
};

/**
 * Hook: fetch the PA dashboard widget list and resolve real widget ids
 * (with `_pre_prod` suffix) from the bucket matching the current persona.
 * Returns an object keyed by base widget id with the resolved suffixed id.
 */
export const useRecruitersWidgetIdMap = (selectedPersonaType) => {
  const { dashboards } = useGlobalDataStore(
    useShallow((state) => ({ dashboards: state.dashboards }))
  );
  const { globalFilters } = useGlobalFiltersStore(
    useShallow((state) => ({ globalFilters: state.globalFilters }))
  );

  const dashboardId = getDashboardIdForProduct({
    dashboards,
    filters: globalFilters,
    productId: PREDICTIVE_ANALYTICS_IDENTIFIERS.productKey,
  });

  const { data: { data = {} } = {} } = useFetchWidgetsForDashboard({
    productId: PREDICTIVE_ANALYTICS_IDENTIFIERS.productKey,
    dashboardId,
  });

  const widgetList = useMemo(() => {
    if (!data || typeof data !== "object") return [];
    const buckets = BUCKETS_BY_PERSONA[selectedPersonaType] || ["overview"];
    // Concatenate buckets in priority order so resolveWidgetId (which uses
    // the first startsWith match) picks the highest-priority match.
    return buckets.flatMap((b) => data[b] || []);
  }, [data, selectedPersonaType]);

  const idMap = useMemo(() => {
    const out = {};
    Object.values(WIDGET_IDS).forEach((baseId) => {
      out[baseId] = resolveWidgetId(widgetList, baseId);
    });
    return out;
  }, [widgetList]);

  return { widgetList, idMap };
};

/**
 * Build combined filters (global + local + persona). Mirrors the analytics
 * combinedFilters block used by OrdersView, minus advanced filters.
 */
export const buildCombinedFilters = ({
  globalFilters,
  selectedPersonaType,
  selectedPersona,
  weekStart,
  localFilters,
  advancedFilters,
}) => {
  if (!globalFilters) return null;
  // The Analytics global filter bar (Client / Cost center / Region) lives in
  // advancedFilters. Reduce it in so the Recruiters/Benchmark sub-tab honors the
  // global filters, mirroring OrdersView's combinedFilters.
  const advanced = advancedFilters?.reduce(
    (acc, item) => ({ ...acc, [item.field]: String(item.value).replaceAll(",", "^,") }),
    {}
  );
  const out = {
    ...globalFilters,
    weekStartDay: String(weekStart ?? 0),
    ...(localFilters || {}),
    ...(advanced || {}),
  };
  if (selectedPersonaType === "manager" && selectedPersona?.id) {
    out.managerId = selectedPersona.id;
    if (!out.managerIdFilter) out.managerIdFilter = selectedPersona.id;
  }
  if (selectedPersonaType === "recruiter" && selectedPersona?.id) {
    out.recruiterId = selectedPersona.id;
    if (!out.recruiterIdFilter) out.recruiterIdFilter = selectedPersona.id;
  }
  return out;
};
