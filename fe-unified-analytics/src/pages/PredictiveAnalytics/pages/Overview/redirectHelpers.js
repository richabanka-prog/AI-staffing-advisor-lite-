import {
  PREDICTIVE_ANALYTICS_ANALYTICS_ROUTE,
  PREDICTIVE_ANALYTICS_INSIGHTS_RECOMMENDATIONS_ROUTE,
} from "../../../../constants/AppRoutes";
import { GLOBAL_FILTER_KEYS } from "../../../../constants/AppConstants";
import { HIGHLIGHT_PARAM } from "../Analytics/scrollTargets";

// Overview-tab risk enum → Analytics-tab `riskGroupLabel` filter label
// (matches keys of RISK_LABEL_MAP in pages/PredictiveAnalytics/constants.js).
const RISK_ENUM_TO_LABEL = {
  VERY_LOW_RISK: "Very low risk",
  LOW_RISK: "Low risk",
  MEDIUM_RISK: "Medium risk",
  HIGH_RISK: "High risk",
  VERY_HIGH_RISK: "Very high risk",
};

// OrderPerformanceBreakdownWidget segment series names → riskGroupLabel filter value.
// ("Other" intentionally has no entry — see plan: dimension applies, risk does not.)
const SEGMENT_RISK_TO_LABEL = {
  "High risk": "High risk",
  "Very high risk": "Very high risk",
};

// Local-filter URL params, NAMESPACED per destination tab+sub-tab. Each redirect
// only ever writes its own target's params, and only that target's seed effect
// reads+clears them — so a param can never be grabbed by the wrong view, and a
// stale param from one CTA can't collide with another (the "mess" we're fixing).
//
// localStateKey → URL param name. The localStateKey is the key the value lands on
// in that view's `localFilters` (and the field a removable chip uses).
export const ANALYTICS_ORDERS_PARAMS = {
  riskGroupLabel: "analyticsOrdersLocalRiskGroupLabel",
  recruiterIdFilter: "analyticsOrdersLocalRecruiterIdFilter",
  client: "analyticsOrdersLocalClient",
  costCenter: "analyticsOrdersLocalCostCenter",
  region: "analyticsOrdersLocalRegion",
  jobCategory: "analyticsOrdersLocalJobCategory",
  // Orders "Breakdown by" metric preset → seeds the `breakdownByMetric` local key.
  breakdownByMetric: "analyticsOrdersLocalBreakdownValue",
  // Hiring/Sourcing chip carried from the Risky-Orders-Overview segment click → seeds the
  // `orderPurpose` local key (consumed by every Orders widget via combinedFilters).
  orderPurpose: "analyticsOrdersLocalOrderPurpose",
};

export const ANALYTICS_RECRUITERS_PARAMS = {
  managerIdFilter: "analyticsRecruitersLocalManagerIdFilter",
  recruiterIdFilter: "analyticsRecruitersLocalRecruiterIdFilter",
  client: "analyticsRecruitersLocalClient",
  costCenter: "analyticsRecruitersLocalCostCenter",
  region: "analyticsRecruitersLocalRegion",
  team: "analyticsRecruitersLocalTeam",
  jobCategory: "analyticsRecruitersLocalJobCategory",
};

export const ANALYTICS_WFP_PARAMS = {
  recruiterIdFilter: "analyticsWfpLocalRecruiterIdFilter",
};

// Build a paramsToSet object (URL param name → value) from a namespaced map and a
// values object keyed by the map's localStateKeys. Unspecified/empty values are
// passed through so setOrDelete removes them from baseSearchParams.
const paramsFromMap = (map, values) =>
  Object.fromEntries(
    Object.entries(map).map(([stateKey, paramName]) => [paramName, values[stateKey]])
  );

export const SUB_TABS = {
  ORDERS: "orders",
  RECRUITERS: "recruiters",
  WORKFORCE_PLANNING: "workforce-planning",
};

// Workforce Planning recruiter-orders table tab preselect (reallocation | redeployment).
export const WFP_TABLE_TAB_PARAM = "wfpTableTab";
export const WFP_TABLE_TABS = {
  REALLOCATION: "reallocation",
  REDEPLOYMENT: "redeployment",
};

const cloneBaseParams = (baseSearchParams) => {
  if (!baseSearchParams) return new URLSearchParams();
  if (typeof baseSearchParams === "string") return new URLSearchParams(baseSearchParams);
  // URLSearchParams or any iterable of entries
  return new URLSearchParams(baseSearchParams);
};

// Every namespaced local-filter URL param across all 3 sub-tabs, plus the two control params
// (highlight, wfpTableTab). Used to strip local params on PLAIN tab/sub-tab navigation so they
// never ride across routes. The build*Url CTAs intentionally do NOT use this — they setOrDelete
// only their own target's params from baseSearchParams.
export const ALL_ANALYTICS_LOCAL_PARAMS = [
  ...Object.values(ANALYTICS_ORDERS_PARAMS),
  ...Object.values(ANALYTICS_RECRUITERS_PARAMS),
  ...Object.values(ANALYTICS_WFP_PARAMS),
  HIGHLIGHT_PARAM,
  WFP_TABLE_TAB_PARAM,
];

// Strip all analytics local-filter params from a search-params-like input (URLSearchParams, query
// string, or entries-iterable). ALWAYS returns a NEW URLSearchParams; never mutates the input.
// Use on plain tab/sub-tab navigation only.
export const stripLocalFilterParams = (searchParamsLike) => {
  const params = cloneBaseParams(searchParamsLike);
  ALL_ANALYTICS_LOCAL_PARAMS.forEach((k) => params.delete(k));
  return params;
};

const setOrDelete = (params, key, value) => {
  if (value === null || value === undefined || value === "") {
    params.delete(key);
  } else {
    params.set(key, String(value));
  }
};

const buildAnalyticsUrl = ({ subTab, baseSearchParams, paramsToSet = {} }) => {
  const params = cloneBaseParams(baseSearchParams);
  Object.entries(paramsToSet).forEach(([k, v]) => setOrDelete(params, k, v));
  const search = params.toString();
  return {
    pathname: `${PREDICTIVE_ANALYTICS_ANALYTICS_ROUTE}/${subTab}`,
    search: search ? `?${search}` : "",
  };
};

/**
 * Build a navigate() target for the Orders sub-tab.
 *
 * Filter inputs (all optional):
 *  - riskEnum: Overview-tab risk enum (e.g. "VERY_HIGH_RISK") OR
 *  - riskLabel: already a label string (e.g. "High risk")
 *  - client / jobCategory / costCenter: advanced-filter `field` values
 *  - recruiterIdFilter: local filter, scopes by recruiter id
 *  - highlight: SCROLL_TARGETS.* value
 */
export const buildOrdersTabUrl = ({
  baseSearchParams,
  riskEnum,
  riskLabel,
  client,
  jobCategory,
  costCenter,
  region,
  recruiterIdFilter,
  breakdownValue,
  orderPurpose,
  highlight,
} = {}) => {
  const resolvedRiskLabel = riskLabel || (riskEnum ? RISK_ENUM_TO_LABEL[riskEnum] : null);
  return buildAnalyticsUrl({
    subTab: SUB_TABS.ORDERS,
    baseSearchParams,
    paramsToSet: {
      ...paramsFromMap(ANALYTICS_ORDERS_PARAMS, {
        riskGroupLabel: resolvedRiskLabel,
        recruiterIdFilter,
        client,
        costCenter,
        region,
        jobCategory,
        breakdownByMetric: breakdownValue,
        orderPurpose,
      }),
      [HIGHLIGHT_PARAM]: highlight,
    },
  });
};

/**
 * OrderPerformanceBreakdown segment click: translates `dimension`+`category`+
 * `riskLabel` into an Orders-tab URL with the right filters seeded.
 */
export const buildOrdersTabUrlFromBreakdownSegment = ({
  baseSearchParams,
  dimensionKey, // "client" | "category" | "costCenter"
  category, // string entity name from segment
  riskLabel, // "High risk" | "Very high risk" | "Other" | …
  highlight,
}) => {
  const args = { baseSearchParams, highlight };
  if (dimensionKey === "client") args.client = category;
  else if (dimensionKey === "category") args.jobCategory = category;
  else if (dimensionKey === "costCenter") args.costCenter = category;

  const mappedRisk = SEGMENT_RISK_TO_LABEL[riskLabel];
  if (mappedRisk) args.riskLabel = mappedRisk;

  return buildOrdersTabUrl(args);
};

/**
 * Build a navigate() target for the Recruiters (or "Benchmark" for recruiter
 * persona) sub-tab.
 */
export const buildRecruitersTabUrl = ({
  baseSearchParams,
  managerIdFilter,
  recruiterIdFilter,
  client,
  costCenter,
  region,
  team,
  jobCategory,
  highlight,
} = {}) => {
  return buildAnalyticsUrl({
    subTab: SUB_TABS.RECRUITERS,
    baseSearchParams,
    paramsToSet: {
      ...paramsFromMap(ANALYTICS_RECRUITERS_PARAMS, {
        managerIdFilter,
        recruiterIdFilter,
        client,
        costCenter,
        region,
        team,
        jobCategory,
      }),
      [HIGHLIGHT_PARAM]: highlight,
    },
  });
};

/**
 * Build a navigate() target for the Workforce Planning (or "Scenario Planning" for
 * recruiter persona) sub-tab.
 *
 *  - recruiterIdFilter: scopes the recruiter-orders table by recruiter id
 *  - tableTab: preselect the recruiter-orders table tab (reallocation | redeployment)
 *  - highlight: SCROLL_TARGETS.* value to scroll+pulse a section
 */
export const buildWorkforcePlanningUrl = ({
  baseSearchParams,
  recruiterIdFilter,
  tableTab,
  highlight,
} = {}) =>
  buildAnalyticsUrl({
    subTab: SUB_TABS.WORKFORCE_PLANNING,
    baseSearchParams,
    paramsToSet: {
      ...paramsFromMap(ANALYTICS_WFP_PARAMS, { recruiterIdFilter }),
      [WFP_TABLE_TAB_PARAM]: tableTab,
      [HIGHLIGHT_PARAM]: highlight,
    },
  });

/**
 * Build a navigate() target for the Insights & Recommendations tab,
 * optionally scoped by recruiterId (consumed by InsightsAndRecommendations
 * apiBuilder via ADDITIONAL_FILTERS).
 */
export const buildInsightsTabUrl = ({ baseSearchParams, recruiterId } = {}) => {
  const params = cloneBaseParams(baseSearchParams);
  setOrDelete(params, "recruiterId", recruiterId);
  const search = params.toString();
  return {
    pathname: PREDICTIVE_ANALYTICS_INSIGHTS_RECOMMENDATIONS_ROUTE,
    search: search ? `?${search}` : "",
  };
};

/**
 * Set a value on the global-filter URL params (client/jobCategory/etc. are
 * already global-store-synced via the existing URL→store bridge).
 */
export const buildOrdersTabUrlWithGlobalFilter = ({
  baseSearchParams,
  globalFilterKey, // e.g. GLOBAL_FILTER_KEYS.CLIENT_ID
  value,
  highlight,
}) => {
  const params = cloneBaseParams(baseSearchParams);
  setOrDelete(params, globalFilterKey, value);
  setOrDelete(params, HIGHLIGHT_PARAM, highlight);
  const search = params.toString();
  return {
    pathname: `${PREDICTIVE_ANALYTICS_ANALYTICS_ROUTE}/${SUB_TABS.ORDERS}`,
    search: search ? `?${search}` : "",
  };
};

// Re-exported so callers can pass GLOBAL_FILTER_KEYS without an extra import.
export { GLOBAL_FILTER_KEYS };
