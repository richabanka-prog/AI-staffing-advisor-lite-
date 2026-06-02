import TimeProbabilityWidget from "../../../../../widgets/PredictiveAnalytics/StatListWidgetPredAnalysis/TimeProbabilityWidget";
import { GLOBAL_FILTER_KEYS } from "../../../../../constants/AppConstants";

const ADDITIONAL_FILTERS = [
  { globalKey: "upToDateParam", localKey: "upToDateParam" },
  { globalKey: "useOldNewTable", localKey: "useOldNewTable" },
  // Persona-specific identifiers — conditionally included via combinedFilters.
  // Only the key actually present in combinedFilters lands in the payload.
  { globalKey: "managerId", localKey: "managerId" },
  { globalKey: "recruiterId", localKey: "recruiterId" },
];

// Widget-local Evergreen chip on TimeProbabilityV3: All / Sourcing / Hiring.
// Default is "Hiring": when `timeProbabilityOrderPurpose` is absent (first load, no chip
// clicked) we send "hiring". The "All" chip uses the sentinel value "all", which omits
// `orderPurpose` entirely (unfiltered).
const resolveOrderPurpose = (filters) => {
  const raw = filters?.timeProbabilityOrderPurpose;
  if (raw === "all") return undefined;
  return raw || "hiring";
};

// Keep old identifier for widget matching with dashboard config
const WIDGET_IDENTIFIER = "predictive_analytics_time_n_probability_trend";
// New API endpoint for trend data

export const buildQueryKey = ({ filters }) => {
  const keys = [...Object.values(GLOBAL_FILTER_KEYS)];

  const filterMap = keys.reduce((acc, key) => {
    if (filters[key]) {
      acc[key] = filters[key];
    }
    return acc;
  }, {});

  ADDITIONAL_FILTERS.forEach((item) => {
    if (filters[item.globalKey]) {
      filterMap[item.localKey] = filters[item.globalKey];
    }
  });

  const orderPurpose = resolveOrderPurpose(filters);
  if (orderPurpose) filterMap.orderPurpose = orderPurpose;

  // Use API_ENDPOINT for query key to ensure proper cache differentiation
  return [filterMap];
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
    if (filters[item.globalKey]) {
      filterMap[item.localKey] = filters[item.globalKey];
    }
  });

  const orderPurpose = resolveOrderPurpose(filters);
  if (orderPurpose) filterMap.orderPurpose = orderPurpose;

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

  return filterProps;
};

export const CONFIG = {
  showTitle: true,
  title: "Time & probability",
  iconHeight: 24,
  iconWidth: 24,
  // Enable trend data parsing for the new API
  useTrendData: true,
  parseFromPrevCurrent: true,
  prevCurrentKey: "Prev Current",
  dateKey: "Event Date",
  metrics: [
    {
      title: "Avg Time to Fill",
      icon: "calendar-filled",
      key: "Average Time to Fill(in days)",
      type: "days",
      diffType: "reverse", // decrease is good for time to fill
    },
    {
      title: "Fill Probability",
      icon: "target",
      key: "Fill Probability",
      type: "percentage",
      diffType: "normal", // increase is good for probability
    },
  ],
  orientation: "vertical",
};

export const TIME_PROBABILITY_CONFIG_MAP = {
  buildFilterProps,
  buildPayload,
  buildQueryKey,
  identifierKey: WIDGET_IDENTIFIER,
  Component: TimeProbabilityWidget,
  downloadedFileName: "Time & Probability",
  config: CONFIG,
};
