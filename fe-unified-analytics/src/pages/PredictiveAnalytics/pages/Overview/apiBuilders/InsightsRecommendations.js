import InsightsRecommendations from "../../../../../widgets/PredicticeAnalytics/overview/InsightsRecommendations";
import { LOOKER_FILTER_KEYS } from "../../../../../constants/AppConstants";

const ADDITIONAL_FILTERS = [
  { globalKey: "useOldNewTable", localKey: "useOldNewTable" }
]

const WIDGET_IDENTIFIER = "predictive_analytics_insights_and_recommendations"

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
  "title": "Insights & Recommendations",

}

export const INSIGHTS_RECOMMENDATIONS_CONFIG_MAP = {
  buildFilterProps,
  buildPayload,
  buildQueryKey,
  identifierKey: WIDGET_IDENTIFIER,
  Component: InsightsRecommendations,
  downloadedFileName: "Insights recommendations",
  config: CONFIG
}