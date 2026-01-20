import LineChartWidget from "../../../widgets/common/LineChartWidget";
import { GLOBAL_FILTER_KEYS } from "../../../constants/AppConstants";

const ADDITIONAL_FILTERS = [
  { globalKey: "useOldNewTable", localKey: "useOldNewTable" },
  { globalKey: "engagementComparisonPeriod", localKey: "periodParam" }
]

const WIDGET_IDENTIFIER = "chatbot_analytics_compare_engagement_by"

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

const engagementComparisonConfig = {
  "showTitle": true,
  "title": "Compare engagement by",
  "xAxisKey": "Period Type",
  "color": "#525DC2",
  "filters": [
    {
      name: "metric",
      options: [
        {
          "key": "Applies",
          "display": "Applications",
          "type": "number",
          "parseType": "sum"
        },
        {
          "key": "Total Conversations",
          "display": "Total conversations",
          "type": "number",
          "parseType": "sum"
        },
        {
          "key": "Average Interaction Time (sec)",
          "display": "Average interaction time",
          "type": "time",
          "parseType": "weightedAverage",
          "weightKey": "Total Conversations"
        },
        {
          "key": "Time to complete (sec)",
          "display": "Time to complete application",
          "type": "time",
          "parseType": "weightedAverage",
          "weightKey": "Total Conversations"
        }
      ]
    },
    {
      name: "period",
      type: "trigger",
      updateKey: "engagementComparisonPeriod",
      optionIdKey: "key",
      optionValueKey: "display",
      options: [
        {
          "key": "day",
          "display": "Daily"
        },
        {
          "key": "week",
          "display": "Weekly"
        },
        {
          "key": "month",
          "display": "Monthly"
        }
      ]
    }
  ],
  "filterTargets": [
    {
      "globalKey": "engagementComparisonPeriod",
      "localKey": "period"
    },
    {
      "globalKey": "weekStartDay",
      "localKey": "weekStartDay"
    }
  ],
  "chartHeight": 240,
}

export const ENGAGEMENT_COMPARISION_CONFIG_MAP = {
  buildFilterProps,
  buildPayload,
  buildQueryKey,
  identifierKey: WIDGET_IDENTIFIER,
  Component: LineChartWidget,
  downloadedFileName: "Compare engagement",
  config: engagementComparisonConfig
}
