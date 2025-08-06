import SourcePerformance from "../../../../../widgets/PredicticeAnalytics/analytics/SourcePerformance";
import { LOOKER_FILTER_KEYS } from "../../../../../constants/AppConstants";

const ADDITIONAL_FILTERS = [
  { globalKey: "sourcePerformanceType", localKey: "sourceType" },
  { globalKey: "useOldNewTable", localKey: "useOldNewTable" }
]

const WIDGET_IDENTIFIER = "predictive_analytics_source_performance"

export const buildQueryKey = ({ advancedFilterOptions, filters }) => {
  const keys = [
    ...Object.values(LOOKER_FILTER_KEYS),
    ...advancedFilterOptions?.map((item) => item.field),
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
  advancedFilterOptions
}) => {
  const keys = [
    ...Object.values(LOOKER_FILTER_KEYS),
    ...advancedFilterOptions?.map((item) => item.field),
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
  clicksKey: "Clicks",
  appliesKey: "Applies",
  spendKey: "Total Spend",
  sourceKey: "Publisher Family",
  "options": [
    { "key": "Average Time to Fill(in days)", "display": "Time to fill", type: "average", suffix: "days", label: "Avg time to fill" },
    { "key": "Fill Probability", "display": "Fill probability", type: "percentage", suffix: "%", label: "Avg fill probability" },
    { "key": "Risk Score", "display": "Risk score", type: "percentage", suffix: "%", label: "Avg risk score" },
    { "key": "Overall Health", "display": "Overall health", type: "percentage", suffix: "%", label: "Avg overall health" }
  ],
  filterTargets: [
    { globalKey: "sourcePerformanceType", localKey: "source" },
  ],
  sourceUpdateKey: "sourcePerformanceType",
  tableSourceUpdateKey: "tableSourceType"
}

export const SOURCE_PERFORMANCE_CONFIG_MAP = {
  buildFilterProps,
  buildPayload,
  buildQueryKey,
  identifierKey: WIDGET_IDENTIFIER,
  Component: SourcePerformance,
  downloadedFileName: "Source performance",
  config: CONFIG
}