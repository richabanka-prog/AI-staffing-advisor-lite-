import { GLOBAL_FILTER_KEYS } from "../../../../../../constants/AppConstants";
import RecruiterHiringFunnelWrapper from "../../../../../../widgets/PredictiveAnalytics/overview/RecruiterHiringFunnelWrapper";

const WIDGET_IDENTIFIER = "predictive_analytics_recruiter_hiring_funnel";

// Additional filters specific to recruiter widgets
const ADDITIONAL_FILTERS = [
  { globalKey: "recruiterId", localKey: "recruiterId" },
  { globalKey: "useOldNewTable", localKey: "useOldNewTable" },
];

export const buildQueryKey = ({ filters, orderId }) => {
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

  // Add orderId when present (e.g. DetailedInsights single-order view)
  if (orderId != null && orderId !== undefined && orderId !== "") {
    filterMap.orderId = orderId;
  }

  // Add hiring funnel specific filters to query key (so React Query detects changes)
  const hiringFunnelFilters = [
    "client",
    "jobType",
    "sourceName",
    "region",
    "costCenter",
    "jobCategory",
    "branch",
  ];

  hiringFunnelFilters.forEach((filterKey) => {
    if (filters[filterKey] && filters[filterKey] !== null && filters[filterKey] !== undefined) {
      filterMap[filterKey] = filters[filterKey];
    }
  });

  return [WIDGET_IDENTIFIER, filterMap];
};

export const buildPayload = ({ filters, orderId }) => {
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

  // Add orderId when provided (e.g. DetailedInsights single-order view)
  if (orderId != null && orderId !== undefined && orderId !== "") {
    filterMap.orderId = orderId;
  }

  // Add hiring funnel specific filters (only if they have values)
  const hiringFunnelFilters = [
    "client",
    "jobType",
    "sourceName",
    "region",
    "costCenter",
    "jobCategory",
    "branch",
  ];

  hiringFunnelFilters.forEach((filterKey) => {
    if (filters[filterKey] && filters[filterKey] !== null && filters[filterKey] !== undefined) {
      filterMap[filterKey] = filters[filterKey];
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
  const hiringFunnelFilters = [
    "client",
    "jobType",
    "sourceName",
    "region",
    "costCenter",
    "jobCategory",
    "branch",
  ];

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
      display: "Sponsored"
    },
    {
      key: "Non sponsored",
      display: "Non sponsored"
    },
  ],
  filterTargets: [
    { globalKey: "sourceAndFunnelSourceType", localKey: "source" },
  ],
  sourceUpdateKey: "sourceAndFunnelSourceType"
};

export const RECRUITER_HIRING_FUNNEL_CONFIG_MAP = {
  buildFilterProps,
  buildPayload,
  buildQueryKey,
  identifierKey: WIDGET_IDENTIFIER,
  Component: RecruiterHiringFunnelWrapper,
  downloadedFileName: "RecruiterHiringFunnel",
  config: CONFIG,
};

