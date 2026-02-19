import QuickInsights from "../../../../../../widgets/PredictiveAnalytics/overview/QuickInsights";
import { LOOKER_FILTER_KEYS } from "../../../../../../constants/AppConstants";

const WIDGET_IDENTIFIER = "predictive_analytics_recruiter_quick_insights";

const ADDITIONAL_FILTERS = [
  { globalKey: "recruiterId", localKey: "recruiterId" },
  { globalKey: "entity", localKey: "entity" },
  { globalKey: "useOldNewTable", localKey: "useOldNewTable" },
];

export const buildQueryKey = ({ filters }) => {
  const keys = [...Object.values(LOOKER_FILTER_KEYS)];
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
  const keys = [...Object.values(LOOKER_FILTER_KEYS)];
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
  title: "Quick Insights",
};

export const RECRUITER_QUICK_INSIGHTS_CONFIG_MAP = {
  buildFilterProps,
  buildPayload,
  buildQueryKey,
  identifierKey: WIDGET_IDENTIFIER,
  Component: QuickInsights,
  downloadedFileName: "Recruiter Quick Insights",
  config: CONFIG,
};
