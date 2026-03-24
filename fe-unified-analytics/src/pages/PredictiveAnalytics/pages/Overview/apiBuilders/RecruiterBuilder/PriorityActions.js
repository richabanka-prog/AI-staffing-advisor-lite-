import { GLOBAL_FILTER_KEYS } from "../../../../../../constants/AppConstants";
import PriorityActionsWidget from "../../../../../../widgets/PredictiveAnalytics/overview/PriorityActions";

const WIDGET_IDENTIFIER = "predictive_analytics_recruiter_priority_actions";

// Additional filters specific to recruiter widgets
const ADDITIONAL_FILTERS = [
  { globalKey: "recruiterId", localKey: "recruiterId" },
  { globalKey: "useOldNewTable", localKey: "useOldNewTable" },
];

export const buildQueryKey = ({ filters }) => {
  const keys = [...Object.values(GLOBAL_FILTER_KEYS)];
  const filterMap = keys.reduce((acc, key) => {
    if (filters[key]) acc[key] = filters[key];
    return acc;
  }, {});

  // Add recruiter-specific filters
  ADDITIONAL_FILTERS.forEach((item) => {
    if (filters[item.globalKey]) {
      filterMap[item.localKey] = filters[item.globalKey];
    }
  });

  // Exclude hiring funnel specific filters to prevent unnecessary reloads
  // These filters should only affect the hiring funnel widget
  const hiringFunnelFilters = [
    "clientId",
    "costCenter",
    "jobCategory",
    "jobType",
    "region",
    "branch",
    "hiringFunnelGroupBy",
  ];
  hiringFunnelFilters.forEach((key) => {
    delete filterMap[key];
  });

  return [WIDGET_IDENTIFIER, filterMap];
};

export const buildPayload = ({ filters }) => {
  const keys = [...Object.values(GLOBAL_FILTER_KEYS)];
  const filterMap = keys.reduce((acc, key) => {
    if (filters[key]) acc[key] = filters[key];
    return acc;
  }, {});

  // Add recruiter-specific filters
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
  showTitle: false,
  title: "Priority Actions",
};

export const RECRUITER_PRIORITY_ACTIONS_CONFIG_MAP = {
  buildFilterProps,
  buildPayload,
  buildQueryKey,
  identifierKey: WIDGET_IDENTIFIER,
  Component: null,
  downloadedFileName: "RecruiterPriorityActions",
  config: CONFIG,
};
