import StatListWithChartWidget from "../../../widgets/common/StatListWithChartWidget";
import { LOOKER_FILTER_KEYS } from "../../../constants/AppConstants";

const ADDITIONAL_FILTERS = [
  { globalKey: "useOldNewTable", localKey: "useOldNewTable" }
]

const WIDGET_IDENTIFIER = "chatbot_analytics_performance_overview"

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

const performanceOverviewConfig = {
  "showTitle": true,
  "title": "Performance overview",
  "descriptionSuffix": " from previous period",
  "iconHeight": 24,
  "iconWidth": 24,
  "isDiffIconRequired": true,
  "descriptionDefaultText": "No change from previous period",
  "parseDiffFromPrevious": true,
  "prevCurrentKey": "Prev Current",
  "xAxisKey": "Event Date",
  "dataConfig": [
    {
      "title": "Time to complete application",
      "key": "Time to complete (sec)",
      "type": "time",
      "diffType": "reverse",
      "parseType": "weightedAverage",
      "weightedKey": "Event Count"
    },
    {
      "title": "Time saved",
      "key": "Time saved (sec)",
      "type": "time",
      "diffType": "reverse",
      "parseType": "weightedAverage",
      "weightedKey": "Event Count",
      "infoText": "Total hours of manual effort replaced by the chatbot up to the interview scheduling stage.",
      "subMetricKey": "Time Saved Percent",
      "subMetricType": "percentage",
      "subMetricParseType": "weightedAverage",
    }
  ],
  "orientation": "vertical",
  "tooltipStyle": {
    color: "#718096",
    arrowColor: "transparent",
    backgroundColor: "#FFF",
    position: "bottom",
    left: "40px"
  }
}

export const PERFORMANCE_OVERVIEW_CONFIG_MAP = {
  buildFilterProps,
  buildPayload,
  buildQueryKey,
  identifierKey: WIDGET_IDENTIFIER,
  Component: StatListWithChartWidget,
  downloadedFileName: "Performance overview",
  config: performanceOverviewConfig
}
