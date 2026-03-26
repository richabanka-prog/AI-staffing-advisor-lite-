import RecruiterCapacityWidget from "../../../../../widgets/PredictiveAnalytics/overview/RecruiterCapacity";
import { GLOBAL_FILTER_KEYS } from "../../../../../constants/AppConstants";

const ADDITIONAL_FILTERS = [
  { globalKey: "useOldNewTable", localKey: "useOldNewTable" },
  { globalKey: "recruiterCapacityParam", localKey: "recruiterCapacityParam" },
  { globalKey: "entity", localKey: "entity" },
];

const WIDGET_IDENTIFIER = "predictive_analytics_region_recruiter_capacity";

export const buildQueryKey = ({ filters }) => {
  const keys = [...Object.values(GLOBAL_FILTER_KEYS)];

  const filterMap = keys.reduce((acc, key) => {
    if (filters[key]) {
      acc[key] = filters[key];
    }
    return acc;
  }, {});

  ADDITIONAL_FILTERS.forEach((item) => {
    // Include entity if it exists and has a value (not empty string), for other filters check if truthy
    if (item.globalKey === "entity") {
      if (filters[item.globalKey] && filters[item.globalKey] !== "") {
        filterMap[item.localKey] = filters[item.globalKey];
      }
    } else if (filters[item.globalKey]) {
      filterMap[item.localKey] = filters[item.globalKey];
    }
  });

  // Set default recruiterCapacityParam to "client" if not provided
  if (!filterMap.recruiterCapacityParam) {
    filterMap.recruiterCapacityParam = "client";
  }

  return [WIDGET_IDENTIFIER, filterMap];
};

export const buildPayload = ({ filters }) => {
  const keys = [...Object.values(GLOBAL_FILTER_KEYS)];

  const filterMap = keys.reduce((acc, key) => {
    if (filters[key]) {
      acc[key] = filters[key];
    }
    return acc;
  }, {});

  ADDITIONAL_FILTERS.forEach((item) => {
    // Include entity if it exists and has a value (not empty string), for other filters check if truthy
    if (item.globalKey === "entity") {
      if (filters[item.globalKey] && filters[item.globalKey] !== "") {
        filterMap[item.localKey] = filters[item.globalKey];
      }
    } else if (filters[item.globalKey]) {
      filterMap[item.localKey] = filters[item.globalKey];
    }
  });

  // Set default recruiterCapacityParam to "client" if not provided
  if (!filterMap.recruiterCapacityParam) {
    filterMap.recruiterCapacityParam = "client";
  }

  return {
    filters: filterMap,
  };
};

export const buildFilterProps = ({ filters, config }) => {
  const filterTargets = config?.filterTargets || [];

  const filterProps = filterTargets.reduce((acc, item) => {
    if (filters[item.globalKey]) {
      acc[item.localKey] = filters[item.globalKey];
    }
    return acc;
  }, {});

  // Include recruiterCapacityParam in filter props
  if (filters?.recruiterCapacityParam) {
    filterProps.recruiterCapacityParam = filters.recruiterCapacityParam;
  }

  return filterProps;
};

export const CONFIG = {
  showTitle: true,
  title: "Recruiter Capacity By",
};

export const RECRUITER_CAPACITY_CONFIG_MAP = {
  buildFilterProps,
  buildPayload,
  buildQueryKey,
  identifierKey: WIDGET_IDENTIFIER,
  Component: RecruiterCapacityWidget,
  downloadedFileName: "Recruiter Capacity",
  config: CONFIG,
};
