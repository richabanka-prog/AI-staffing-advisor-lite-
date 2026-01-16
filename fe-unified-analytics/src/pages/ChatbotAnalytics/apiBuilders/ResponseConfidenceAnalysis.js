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
  title: "Knowledge base coverage analysis",
  infoText: "Analysis of how many user questions could and could not be answered by the chatbot based on current knowledge base.",
  tooltipStyle: {
    backgroundColor: "#FFF",
    arrowColor: "#FFF",
    color: "#718096",
    position: "bottom"
  },
  viewMore: true,
  widgetId: WIDGET_IDENTIFIER,
  pieChartConfig: {
    colors: ["#F4A582", "#92C47D"],
    showTitle: false,
    totalLabel: "Total questions",
    innerSize: "70%",
    value1Key: "Questions covered",
    value1PercentageKey: "Questions covered percent",
    value2Key: "Questions uncovered",
    value2PercentageKey: "Questions uncovered percent",
  },
  
  lineChartConfig: {
    showTitle: true,
    title: "Uncovered questions over time",
    xAxisKey: "Event Date",
    yAxisKey: "Questions uncovered percent",
    yAxisType: "percentage",
    color: "#6E78D9",
    strokeWidth: 2,
    showTotalStat: false,
    showBottomStats: false,
    yAxisSuffix: "%",
    chartHeight: 120,
  }
}

export const RESPONSE_CONFIDENCE_ANALYSIS_CONFIG_MAP = {
  buildFilterProps,
  buildPayload,
  buildQueryKey,
  identifierKey: WIDGET_IDENTIFIER,
  Component: ResponseConfidenceAnalysisWidget,
  downloadedFileName: "Knowledge base coverage analysis",
  config: responseConfidenceAnalysisConfig
}
