import { LOOKER_FILTER_KEYS } from "../../../../../../constants/AppConstants";
import ClientCategoryWidget from "../../views/RecruiterView/components/ClientCategoryWidget";



const WIDGET_IDENTIFIER = "predictive_analytics_recruiter_primary_overview";

// Additional filters specific to recruiter widgets
const ADDITIONAL_FILTERS = [
  { globalKey: "recruiterId", localKey: "recruiterId" },
  { globalKey: "useOldNewTable", localKey: "useOldNewTable" },
];

export const buildQueryKey = ({ filters }) => {
  const keys = [...Object.values(LOOKER_FILTER_KEYS)];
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

  return [WIDGET_IDENTIFIER, filterMap];
};

export const buildPayload = ({ filters }) => {
  const keys = [...Object.values(LOOKER_FILTER_KEYS)];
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
  showTitle: true,
  title: "Client & Category",
};

export const RECRUITER_CLIENT_CATEGORY_CONFIG_MAP = {
  buildFilterProps,
  buildPayload,
  buildQueryKey,
  identifierKey: WIDGET_IDENTIFIER,
  Component: ClientCategoryWidget,
  downloadedFileName: "RecruiterClientCategory",
  config: CONFIG,
};