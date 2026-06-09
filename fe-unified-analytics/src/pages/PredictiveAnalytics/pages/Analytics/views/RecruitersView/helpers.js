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
// NOTE: the local identifier keys `managerIdFilter`/`recruiterIdFilter` are intentionally NOT
// here — they are LOCAL match-keys (AddFilters chip field + redirect seed). They are translated
// to the BE keys `managerId`/`recruiterId` by translateIdFilters() before payload build. (The
// scatter widget is the one exception that keeps the raw *IdFilter — see translateIdFilters.)
const FILTER_KEYS_FOR_PAYLOAD = [
  ...Object.values(GLOBAL_FILTER_KEYS),
  "managerId",
  "recruiterId",
  "overLoadRecruiterBy",
  "ordersBy",
  "useOldNewTable",
  "upToDateParam",
  "weekStartDay",
  // Dimension filters seeded from the Overview "Recruiter Capacity By" row redirect.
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

// Widgets that must receive the RAW managerIdFilter/recruiterIdFilter instead of the translated
// managerId/recruiterId. The "All recruiters comparison" scatter needs the raw filter so the BE
// can flag is_selected_team ("My team"/"You" coloring) while still returning EVERY recruiter.
const RAW_ID_FILTER_WIDGETS = [WIDGET_IDS.RECRUITERS_COMPARISON];
const wantsRawIdFilters = (widgetId) =>
  !!widgetId && RAW_ID_FILTER_WIDGETS.some((p) => widgetId.startsWith(p));

// Translate the LOCAL id-filter keys into the BE keys before a payload is built.
//  - Default (no widgetId, or any non-scatter widget): managerIdFilter→managerId,
//    recruiterIdFilter→recruiterId; the raw *IdFilter keys are dropped.
//  - Scatter widget: keep the raw *IdFilter and drop the persona managerId/recruiterId (so the BE
//    returns all recruiters but knows which team is "mine").
export const translateIdFilters = (filters, widgetId) => {
  const out = { ...(filters || {}) };
  const rawMgr = out.managerIdFilter;
  const rawRec = out.recruiterIdFilter;
  delete out.managerIdFilter;
  delete out.recruiterIdFilter;
  if (wantsRawIdFilters(widgetId)) {
    if (rawMgr) out.managerIdFilter = rawMgr;
    if (rawRec) out.recruiterIdFilter = rawRec;
    delete out.managerId;
    delete out.recruiterId;
  } else {
    if (!out.managerId && rawMgr) out.managerId = rawMgr;
    if (!out.recruiterId && rawRec) out.recruiterId = rawRec;
  }
  return out;
};

// Email → readable name (recruiter@demo.com → "Recruiter"). Mirrors the WFP formatName.
const recruiterNameFromEmail = (value) => {
  if (!value) return "";
  const raw = String(value);
  const local = raw.includes("@") ? raw.split("@")[0] : raw;
  return local
    .replace(/[._]+/g, " ")
    .trim()
    .split(" ")
    .filter(Boolean)
    .map((w) => w.charAt(0).toUpperCase() + w.slice(1))
    .join(" ");
};

/**
 * Build recruiter dropdown options ([{ id, name }]) from the filter_value_catalog response.
 * The catalog nests values under `data[0]` and ships "Recruiter Values" as a JSON-stringified
 * array of emails. Each email is mapped to the persona `recruiters` list (case-insensitive) to
 * resolve an id + display name; an unmatched email becomes its own id (the recruiterId filter
 * accepts the email too, same as the Overview Hiring-Funnel). Never drops a catalog email.
 *
 * @param {object} filterCatalog - the `filterCatalog` object (reads `filterCatalog.data[0]`)
 * @param {Array<{id,name,email}>} recruiters - persona-provided recruiter list (for id/name)
 * @returns {Array<{id:string, name:string}>}
 */
export const buildRecruiterOptionsFromCatalog = (filterCatalog, recruiters) => {
  const raw = filterCatalog?.data?.[0]?.["Recruiter Values"];
  if (!raw) return [];
  let emails = [];
  try {
    emails = typeof raw === "string" ? JSON.parse(raw) : raw;
  } catch {
    emails = [];
  }
  if (!Array.isArray(emails)) return [];
  const byEmail = (recruiters || []).reduce((acc, r) => {
    if (r?.email) acc[String(r.email).toLowerCase()] = r;
    return acc;
  }, {});
  return [...new Set(emails)]
    .filter(Boolean)
    .map((email) => {
      const match = byEmail[String(email).toLowerCase()];
      return {
        id: String(match?.id ?? email),
        name: match?.name || recruiterNameFromEmail(email),
        email,
      };
    })
    .sort((a, b) => a.name.localeCompare(b.name));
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
  // Re-attach the raw local id-filters (pickFilters intentionally drops them) so the translator
  // can map/keep them per widget. Translate FIRST, then spread localParams so an explicitly
  // injected id (e.g. TA-Lead scatter dropdown's managerId) always wins.
  const base = translateIdFilters(
    {
      ...pickFilters(filters),
      ...(filters?.managerIdFilter ? { managerIdFilter: filters.managerIdFilter } : {}),
      ...(filters?.recruiterIdFilter ? { recruiterIdFilter: filters.recruiterIdFilter } : {}),
    },
    widgetId
  );
  let filterMap = { ...base, ...localParams };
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
