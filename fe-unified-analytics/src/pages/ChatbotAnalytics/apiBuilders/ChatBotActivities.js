import BarChartWidget from "../../../widgets/common/BarChartWidget";
import { GLOBAL_FILTER_KEYS } from "../../../constants/AppConstants";

const ADDITIONAL_FILTERS = [
  { globalKey: "useOldNewTable", localKey: "useOldNewTable" }
]

const WIDGET_IDENTIFIER = "chatbot_analytics_popular_chatbot_activities"

export const buildQueryKey = ({ advancedFilterOptions, filters }) => {
  const keys = [
    ...Object.values(GLOBAL_FILTER_KEYS),
    ...(advancedFilterOptions?.map((item) => item.filter) || []),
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

const chatbotActivitiesConfig = {
  "showTitle": true,
  "title": "Popular chatbot activities",
  "optionSelection": true,
  "xAxisKey": "Event",
  "yAxisKey": "Event Count",
  "yAxisPercentageKey": "Event Count Percent",
  "colors": [
    "#525DC2"
  ],
  "chartHeight": 250,
  "showDataLabels": true,
  dataLabelKey: "Event Count Percent",
  dataLabelType: "percentage",
}

export const CHATBOT_ACTIVITIES_CONFIG_MAP = {
  buildFilterProps,
  buildPayload,
  buildQueryKey,
  identifierKey: WIDGET_IDENTIFIER,
  Component: BarChartWidget,
  downloadedFileName: "Popular chatbot activities",
  config: chatbotActivitiesConfig
}