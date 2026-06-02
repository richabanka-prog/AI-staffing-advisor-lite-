import { GLOBAL_FILTER_KEYS } from "../../../../../../constants/AppConstants";
import RecruiterBandwidthV3 from "../../views/ManagerView/components/v3/RecruiterBandwidthV3";

const WIDGET_IDENTIFIER = "predictive_analytics_manager_recruiters_performance_table";

const ADDITIONAL_FILTERS = [
  { globalKey: "managerId", localKey: "managerId" },
  { globalKey: "entity", localKey: "entity" },
  { globalKey: "useOldNewTable", localKey: "useOldNewTable" },
  { globalKey: "recruiterTablePage", localKey: "pageNumber", default: "1" },
  { globalKey: "recruiterTablePageSize", localKey: "pageSize", default: "10" },
];

const buildFilterMap = (filters) => {
  const keys = [...Object.values(GLOBAL_FILTER_KEYS)];
  const filterMap = keys.reduce((acc, key) => {
    if (filters[key]) acc[key] = filters[key];
    return acc;
  }, {});

  ADDITIONAL_FILTERS.forEach((item) => {
    const value = filters[item.globalKey];
    if (value !== undefined && value !== null && value !== "") {
      filterMap[item.localKey] = String(value);
    } else if (item.default !== undefined) {
      filterMap[item.localKey] = item.default;
    }
  });

  return filterMap;
};

export const buildQueryKey = ({ filters }) => [WIDGET_IDENTIFIER, buildFilterMap(filters)];

export const buildPayload = ({ filters }) => ({ filters: buildFilterMap(filters) });

// Expose current page state to the widget so it can render the active page indicator.
export const buildFilterProps = ({ filters }) => ({
  pageNumber: Number(filters?.recruiterTablePage) || 1,
  pageSize: Number(filters?.recruiterTablePageSize) || 10,
});

export const CONFIG = {
  showTitle: true,
  title: "Recruiter Bandwidth & Performance",
};

export const MANAGER_RECRUITERS_PERFORMANCE_CONFIG_MAP = {
  buildFilterProps,
  buildPayload,
  buildQueryKey,
  identifierKey: WIDGET_IDENTIFIER,
  Component: RecruiterBandwidthV3,
  downloadedFileName: "ManagerRecruitersPerformance",
  config: CONFIG,
};
