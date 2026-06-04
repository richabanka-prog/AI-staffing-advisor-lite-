import { GLOBAL_FILTER_KEYS } from "../../../../../../constants/AppConstants";
import HiringFunnelWidget from "../../../../../../widgets/PredictiveAnalytics/overview/HiringFunnelWrapper";

const WIDGET_IDENTIFIER = "predictive_analytics_manager_hiring_funnel";

// Additional filters specific to manager widgets
const ADDITIONAL_FILTERS = [
  { globalKey: "managerId", localKey: "managerId" },
  { globalKey: "useOldNewTable", localKey: "useOldNewTable" },
];

const hiringFunnelFilters = [
  "client",
  "jobType",
  "sourceName",
  "region",
  "costCenter",
  "jobCategory",
  // Funnel-scoped recruiter key (mapped to the `recruiter` payload field below).
  // Deliberately NOT the shared `recruiterId` — that would make the shared Orders
  // Overview / Time & Probability widgets refetch when a recruiter is picked here.
  "hiringFunnelRecruiterId",
  "branch",
];

export const buildQueryKey = ({ filters }) => {
  const keys = [...Object.values(GLOBAL_FILTER_KEYS)];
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

  // Add hiring funnel specific filters to query key (so React Query detects changes)

  hiringFunnelFilters.forEach((filterKey) => {
    if (filters[filterKey] && filters[filterKey] !== null && filters[filterKey] !== undefined) {
      filterMap[filterKey] = filters[filterKey];
    }
  });

  return [WIDGET_IDENTIFIER, filterMap];
};

export const buildPayload = ({ filters }) => {
  const keys = [...Object.values(GLOBAL_FILTER_KEYS)];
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

  // Add hiring funnel specific filters (only if they have values)
  // const hiringFunnelFilters = [
  //   "client",
  //   "jobType",
  //   "sourceName",
  //   "region",
  //   "costCenter",
  //   "jobCategory",
  //   "recruiterId", // For manager view when recruiter is selected
  //   "branch",
  // ];

  hiringFunnelFilters.forEach((filterKey) => {
    if (filters[filterKey] && filters[filterKey] !== null && filters[filterKey] !== undefined) {
      if (filterKey === "hiringFunnelRecruiterId") {
        // BE payload expects the recruiter (email) under `recruiter`.
        filterMap["recruiter"] = filters[filterKey];
      } else {
        filterMap[filterKey] = filters[filterKey];
      }
    }
  });

  return { filters: filterMap };
};

export const buildFilterProps = ({ filters, config }) => {
  if (!filters) return {};
  const filterTargets = config?.filterTargets || [];

  const filterProps = filterTargets.reduce((acc, item) => {
    if (filters[item.globalKey]) {
      acc[item.localKey] = filters[item.globalKey];
    }
    return acc;
  }, {});

  // Include groupBy selection so component can preserve it
  if (filters.hiringFunnelGroupBy !== undefined) {
    filterProps.groupBy = filters.hiringFunnelGroupBy;
  }

  // Include hiring funnel specific filters so the component can sync its state
  // Include null values too so component knows when filter is cleared
  // const hiringFunnelFilters = [
  //   "clientId",
  //   "jobType",
  //   "sourceName",
  //   "region",
  //   "costCenter",
  //   "jobCategory",
  //   "recruiterId", // For manager view when recruiter is selected
  //   "branch",
  // ];

  hiringFunnelFilters.forEach((filterKey) => {
    if (filters[filterKey] !== undefined) {
      filterProps[filterKey] = filters[filterKey]; // Include null values too
    }
  });

  return filterProps;
};

export const CONFIG = {
  showTitle: true,
  title: "Hiring funnel",
  titleKey: "Funnel Stage",
  statKey: "Original Values",
  dropKey: "Original Drop From Prev State",
  backfillStatKey: "Total Values",
  backfillDropKey: "Total Drop From Prev State",
  withdrawsKey: "Withdrawn",
  options: [
    {
      key: "Sponsored",
      display: "Sponsored",
    },
    {
      key: "Non sponsored",
      display: "Non sponsored",
    },
  ],
  filterTargets: [{ globalKey: "sourceAndFunnelSourceType", localKey: "source" }],
  sourceUpdateKey: "sourceAndFunnelSourceType",
};

export const MANAGER_HIRING_FUNNEL_CONFIG_MAP = {
  buildFilterProps,
  buildPayload,
  buildQueryKey,
  identifierKey: WIDGET_IDENTIFIER,
  Component: HiringFunnelWidget,
  downloadedFileName: "ManagerHiringFunnel",
  config: CONFIG,
};
