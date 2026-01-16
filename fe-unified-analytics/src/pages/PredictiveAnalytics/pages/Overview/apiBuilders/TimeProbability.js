import TimeProbabilityWidget from "../../../../../widgets/common/StatListWidget/TimeProbabilityWidget";
import { LOOKER_FILTER_KEYS } from "../../../../../constants/AppConstants";

const ADDITIONAL_FILTERS = [
  { globalKey: "upToDateParam", localKey: "upToDateParam" },
  { globalKey: "useOldNewTable", localKey: "useOldNewTable" }
]

// Keep old identifier for widget matching with dashboard config
const WIDGET_IDENTIFIER = "predictive_analytics_time_n_probability"
// New API endpoint for trend data
const API_ENDPOINT = "predictive_analytics_time_n_probability_trend_pre_prod" 

export const buildQueryKey = ({ filters }) => {
  const keys = [
    ...Object.values(LOOKER_FILTER_KEYS),
  ]

  const filterMap = keys.reduce((acc, key) => {
    if (filters[key]) {
      acc[key] = filters[key]
    }
    return acc
  }, {})

  ADDITIONAL_FILTERS.forEach((item) => {
    if (filters[item.globalKey]) {
      filterMap[item.localKey] = filters[item.globalKey]
    }
  })

  // Use API_ENDPOINT for query key to ensure proper cache differentiation
  return [API_ENDPOINT, filterMap]
}

export const buildPayload = ({
  filters,
}) => {
  const keys = [
    ...Object.values(LOOKER_FILTER_KEYS),
  ]

  const filterMap = keys.reduce((acc, key) => {
    if (filters[key]) {
      acc[key] = filters[key]
    }
    return acc
  }, {})

  ADDITIONAL_FILTERS.forEach((item) => {
    if (filters[item.globalKey]) {
      filterMap[item.localKey] = filters[item.globalKey]
    }
  })

  return {
    filters: filterMap,
  }
}

export const buildFilterProps = ({ filters, config }) => {
  const filterTargets = config?.filterTargets || []

  const filterProps = filterTargets.reduce((acc, item) => {
    if (filters[item.globalKey]) {
      acc[item.localKey] = filters[item.globalKey]
    }
    return acc
  }, {})

  return filterProps
}

export const CONFIG = {
  "showTitle": true,
  "title": "Time & probability",
  "iconHeight": 24,
  "iconWidth": 24,
  // Enable trend data parsing for the new API
  "useTrendData": true,
  "parseFromPrevCurrent": true,
  "prevCurrentKey": "Prev Current",
  "dateKey": "Event Date",
  "metrics": [
    {
      "title": "Avg Time to Fill",
      "icon": "calendar-filled",
      "key": "Average Time to Fill(in days)",
      "type": "days",
      "diffType": "reverse" // decrease is good for time to fill
    },
    {
      "title": "Fill Probability",
      "icon": "target",
      "key": "Fill Probability",
      "type": "percentage",
      "diffType": "normal" // increase is good for probability
    }
  ],
  "orientation": "vertical"
}

export const TIME_PROBABILITY_CONFIG_MAP = {
  buildFilterProps,
  buildPayload,
  buildQueryKey,
  identifierKey: WIDGET_IDENTIFIER,
  apiIdentifier: API_ENDPOINT, // Override to use new API endpoint
  Component: TimeProbabilityWidget,
  downloadedFileName: "Time & Probability",
  config: CONFIG
}