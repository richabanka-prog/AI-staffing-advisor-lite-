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

// Local-filter URL params. Use distinct, namespaced names so they don't collide
// with global filter keys; the OrdersView/RecruitersView code reads these on
// mount and seeds them into localFilters state.
export const LOCAL_FILTER_PARAMS = {
  riskGroupLabel: "localRiskGroupLabel",
  recruiterIdFilter: "localRecruiterIdFilter",
  managerIdFilter: "localManagerIdFilter",
  client: "localClient",
  costCenter: "localCostCenter",
  region: "localRegion",
};

export const SUB_TABS = {
  ORDERS: "orders",
  RECRUITERS: "recruiters",
  WORKFORCE_PLANNING: "workforce-planning",
};

// Map dimensions used in Overview-tab segment widgets to Analytics-tab filter keys.
// `client`/`jobCategory`/`costCenter` → global filter keys (clientId/jobgroupId/...?)
// Re-using the Analytics advanced-filter `field` names since OrdersView already
// reads those via combinedFilters (see Analytics/helpers.jsx advancedFilters).
export const ADVANCED_FILTER_KEYS = {
  client: "client",
  jobCategory: "jobCategory",
  costCenter: "costCenter",
  region: "region",
};

const cloneBaseParams = (baseSearchParams) => {
  if (!baseSearchParams) return new URLSearchParams();
  if (typeof baseSearchParams === "string") return new URLSearchParams(baseSearchParams);
  // URLSearchParams or any iterable of entries
  return new URLSearchParams(baseSearchParams);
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
  recruiterIdFilter,
  highlight,
} = {}) => {
  const resolvedRiskLabel = riskLabel || (riskEnum ? RISK_ENUM_TO_LABEL[riskEnum] : null);
  return buildAnalyticsUrl({
    subTab: SUB_TABS.ORDERS,
    baseSearchParams,
    paramsToSet: {
      [LOCAL_FILTER_PARAMS.riskGroupLabel]: resolvedRiskLabel,
      [LOCAL_FILTER_PARAMS.recruiterIdFilter]: recruiterIdFilter,
      [LOCAL_FILTER_PARAMS.client]: client,
      [LOCAL_FILTER_PARAMS.costCenter]: costCenter,
      // jobCategory uses its own param so the Orders view's seeder can route it
      // through the existing advancedFilters reducer (analytics tab consumes it).
      localJobCategory: jobCategory,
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
  highlight,
} = {}) => {
  return buildAnalyticsUrl({
    subTab: SUB_TABS.RECRUITERS,
    baseSearchParams,
    paramsToSet: {
      [LOCAL_FILTER_PARAMS.managerIdFilter]: managerIdFilter,
      [LOCAL_FILTER_PARAMS.recruiterIdFilter]: recruiterIdFilter,
      [LOCAL_FILTER_PARAMS.client]: client,
      [LOCAL_FILTER_PARAMS.costCenter]: costCenter,
      [LOCAL_FILTER_PARAMS.region]: region,
      [HIGHLIGHT_PARAM]: highlight,
    },
  });
};

export const buildWorkforcePlanningUrl = ({ baseSearchParams } = {}) =>
  buildAnalyticsUrl({ subTab: SUB_TABS.WORKFORCE_PLANNING, baseSearchParams });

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
