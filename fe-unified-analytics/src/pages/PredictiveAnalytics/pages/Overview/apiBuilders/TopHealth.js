import TopHealth from "../../../../../widgets/PredicticeAnalytics/overview/TopHealth";
import { LOOKER_FILTER_KEYS } from "../../../../../constants/AppConstants";

const ADDITIONAL_FILTERS = [
  { globalKey: "topEntityType", localKey: "entityType" },
  { globalKey: "useOldNewTable", localKey: "useOldNewTable" }
]

const WIDGET_IDENTIFIER = "predictive_analytics_top_clients_health"

export const buildQueryKey = ({ filters }) => {
  const keys = [
    ...Object.values(LOOKER_FILTER_KEYS),
    "date"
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

  return [WIDGET_IDENTIFIER, filterMap]
}

export const buildPayload = ({
  filters,
}) => {
  const keys = [
    ...Object.values(LOOKER_FILTER_KEYS),
    "date"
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
  "title": "Top 10 clients health",
  titleKey: "Top Entity",
  timeToFillKey: "Average Time to Fill(in days)",
  fillProbabilityKey: "Fill Probability",
  riskyJobsKey: "Risky Positions",
  healthStatusKey: "Health Status",
  totalJobsKey: "Total Jobs",
  healthExplanationKey: "Health Explanation",
  filterTargets: [
    { globalKey: "topEntityType", localKey: "type" },
  ],
  typeUpdateKey: "topEntityType",
  clientFilterKey: "client",
  costCenterFilterKey: "costCenter"
}

export const TOP_HEALTH_CONFIG_MAP = {
  buildFilterProps,
  buildPayload,
  buildQueryKey,
  identifierKey: WIDGET_IDENTIFIER,
  Component: TopHealth,
  downloadedFileName: "Top health",
  config: CONFIG
}