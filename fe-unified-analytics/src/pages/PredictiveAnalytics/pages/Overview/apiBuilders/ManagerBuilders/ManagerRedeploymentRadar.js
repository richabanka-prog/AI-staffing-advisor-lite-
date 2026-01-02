import { LOOKER_FILTER_KEYS } from "../../../../../../constants/AppConstants";
import RedeploymentRadarWidget from "../../../../../../widgets/PredicticeAnalytics/overview/RedeploymentRadar";

const WIDGET_IDENTIFIER = "predictive_analytics_manager_redeployment_radar";

// Additional filters specific to manager widgets
const ADDITIONAL_FILTERS = [
  { globalKey: "managerId", localKey: "managerId" },
  { globalKey: "useOldNewTable", localKey: "useOldNewTable" },
];

export const buildQueryKey = ({ filters }) => {
  const keys = [...Object.values(LOOKER_FILTER_KEYS)];
  const filterMap = keys.reduce((acc, key) => {
    if (filters[key]) acc[key] = filters[key];
    return acc;
  }, {});

  // Add manager-specific filters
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

  // Add manager-specific filters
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
  title: "Redeployment Radar & Assignment End",
};

export const MANAGER_REDEPLOYMENT_RADAR_CONFIG_MAP = {
  buildFilterProps,
  buildPayload,
  buildQueryKey,
  identifierKey: WIDGET_IDENTIFIER,
  Component: RedeploymentRadarWidget,
  downloadedFileName: "ManagerRedeploymentRadar",
  config: CONFIG,
};

