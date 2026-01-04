import ResponseConfidenceAnalysisWidget from "../../../widgets/ChatbotAnalytics/ResponseConfidenceAnalysisWidget";
import { LOOKER_FILTER_KEYS } from "../../../constants/AppConstants";

const ADDITIONAL_FILTERS = [
  { globalKey: "useOldNewTable", localKey: "useOldNewTable" }
]

const WIDGET_IDENTIFIER = "chatbot_analytics_response_confidence_analysis"

export const buildQueryKey = ({ advancedFilterOptions, filters }) => {
  const keys = [
    ...Object.values(LOOKER_FILTER_KEYS),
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
    ...Object.values(LOOKER_FILTER_KEYS),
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

const responseConfidenceAnalysisConfig = {
  showTitle: true,
  title: "Response confidence analysis",
  viewMore: true,
  widgetId: WIDGET_IDENTIFIER,
  pieChartConfig: {
    colors: ["#F4A582", "#92C47D"],
    showTitle: false,
    totalLabel: "Total questions",
    innerSize: "70%",
    value1Key: "Qna Answer Low Confidence",
    value2Key: "Qna Answer High Confidence",
  },
  
  lineChartConfig: {
    showTitle: true,
    title: "Low confidence responses over time",
    xAxisKey: "Event Date",
    yAxisKey: "Qna Answer Low Confidence",
    color: "#6E78D9",
    strokeWidth: 2,
    showTotalStat: false,
    showBottomStats: false,
    yAxisSuffix: "%",
    chartHeight: 150,
  }
}

export const RESPONSE_CONFIDENCE_ANALYSIS_CONFIG_MAP = {
  buildFilterProps,
  buildPayload,
  buildQueryKey,
  identifierKey: WIDGET_IDENTIFIER,
  Component: ResponseConfidenceAnalysisWidget,
  downloadedFileName: "Response Confidence Analysis",
  config: responseConfidenceAnalysisConfig
}
