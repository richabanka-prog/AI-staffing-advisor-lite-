import HealthDistribution from "../../../../../widgets/PredicticeAnalytics/overview/HealthDistribution";
import { LOOKER_FILTER_KEYS } from "../../../../../constants/AppConstants";

const ADDITIONAL_FILTERS = [
  { globalKey: "healthType", localKey: "type" },
  { globalKey: "jobHealthDimension", localKey: "jobHealthParam" },
  { globalKey: "jobHealthMetric", localKey: "jobValueParam" },
  { globalKey: "useOldNewTable", localKey: "useOldNewTable" }
]

const WIDGET_IDENTIFIER = "predictive_analytics_job_health_distribution_by"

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
  titleKey: "Job Health Metrics",
  labelKey: "Job Labels",
  scoreKey: "Job Scores",
  countKey: "Total Jobs",
  dimensionOptions: [
    { key: "client", display: "Client", column: "Client" },
    { key: "cost^_center", display: "Cost center", column: "Cost center" },
    { key: "job^_category", display: "Job Category", column: "Job category" },
    { key: "job^_type", display: "Job type", column: "Job type" },
    { key: "region", display: "Region", column: "Region" },
    { key: "branch", display: "Branch", column: "Branch" },
  ],
  metricOptions: [
    { key: "time^_to^_fill", display: "Time to fill", column: "Time to fill", order: ["1 Week", "2 Weeks", "1 Month", "2 Months", "More then 2 Months"] },
    { key: "fill^_probability", display: "Fill probability", column: "Fill probability", order: ["EXTERMLY POSSIBLE", "HIGLY POSSIBLE", "SLIGHTLY POSSIBLE", "POSSIBLE", "DOUBTFUL"] },
    { key: "risk", display: "Risk score", column: "Risk", order: ["VERY_LOW_RISK", "LOW_RISK", "MEDIUM_RISK", "HIGH_RISK", "VERY_HIGH_RISK"] },
    // { key: "overall^_health", display: "Overall health", column: "Overall health" },
  ],
  filterTargets: [
    { globalKey: "jobHealthDimension", localKey: "dimension" },
    { globalKey: "jobHealthMetric", localKey: "metric" },
    { globalKey: "healthType", localKey: "type" },
  ],
  dimensionUpdateKey: "jobHealthDimension",
  metricUpdateKey: "jobHealthMetric",
  typeUpdateKey: "healthType"
}

export const JOB_HEALTH_DISTRIBUTION_CONFIG_MAP = {
  buildFilterProps,
  buildPayload,
  buildQueryKey,
  identifierKey: WIDGET_IDENTIFIER,
  Component: HealthDistribution,
  downloadedFileName: "Job health distribution",
  config: CONFIG
}