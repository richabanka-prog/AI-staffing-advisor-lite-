import JobCategoryPerformanceTable from "../../../widgets/ChatbotAnalytics/JobCategoryPerformanceTable";
import { GLOBAL_FILTER_KEYS } from "../../../constants/AppConstants";

const ADDITIONAL_FILTERS = [
  { globalKey: "useOldNewTable", localKey: "useOldNewTable" }
]

const WIDGET_IDENTIFIER = "chatbot_analytics_performance_by_job_category"

export const buildQueryKey = ({ advancedFilterOptions, filters }) => {
  const keys = [
    ...Object.values(GLOBAL_FILTER_KEYS),
    ...(advancedFilterOptions?.map((item) => item.filter) || []),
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
    ...Object.values(GLOBAL_FILTER_KEYS),
    ...(advancedFilterOptions?.map((item) => item.filter) || []),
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

const performanceJobCategoryConfig = {
  "showTitle": true,
  "title": "Performance by job category",
  "subtitle": "Detailed breakdown of chatbot effectiveness across different categories",
  "searchKey": "Job Category",
  filterTargets: [],
  "infoText": "Metrics are shown only for job categories with completed applications.",
  "tooltipStyle": {
    color: "#718096",
    arrowColor: "#FFF",
    backgroundColor: "#FFF",
    position: "bottom",
  },
  columns: [
    { title: "Job category", key: "Job Category", type: "text", size: 250 },
    { title: "Conversations", key: "Conversations", type: "number", size: 150 },
    { title: "Apply start", key: "Apply Start", type: "number", size: 150 },
    { title: "Apply finish", key: "Apply Finish", type: "number", size: 150 },
  ]
}

export const PERFORMANCE_JOB_CATEGORY_CONFIG_MAP = {
  buildFilterProps,
  buildPayload,
  buildQueryKey,
  identifierKey: WIDGET_IDENTIFIER,
  Component: JobCategoryPerformanceTable,
  downloadedFileName: "Performance by job category",
  config: performanceJobCategoryConfig
}
