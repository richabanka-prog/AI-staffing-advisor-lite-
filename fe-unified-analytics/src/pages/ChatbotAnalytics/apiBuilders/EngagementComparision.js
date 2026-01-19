import EngagementComparisionWidget from "../../../widgets/ChatbotAnalytics/EngagementComparisionWidget";
import { LOOKER_FILTER_KEYS } from "../../../constants/AppConstants";
import LineChartWidget from "../../../widgets/common/LineChartWidget";

const ADDITIONAL_FILTERS = [
  { globalKey: "useOldNewTable", localKey: "useOldNewTable" },
  { globalKey: "engagementTrend", localKey: "periodParam" }
]

const WIDGET_IDENTIFIER = "chatbot_analytics_compare_engagement_by"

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

const engagementComparisonConfig = {
  "showTitle": true,
  "title": "Compare engagement by",
  "xAxisKey": "Period Type",
  "color": "#525DC2",
  "secondsDecimalPlaces": 0,
  "filters": [
    {
      "key": "Applies",
      "label": "Applications",
      "type": "number",
      "parseType": "sum"
    },
    {
      "key": "Total Conversations",
      "label": "Total conversations",
      "type": "number",
      "parseType": "sum"
    },
    {
      "key": "Average Interaction Time (sec)",
      "label": "Average interaction time",
      "type": "time",
      "parseType": "weightedAverage",
      "weightKey": "Total Conversations"
    },
    {
      "key": "Time to complete (sec)",
      "label": "Time to complete application",
      "type": "time",
      "parseType": "weightedAverage",
      "weightKey": "Total Conversations"
    }
  ],
  dayFilters: [
     {
        "key": "day",
        "label": "Daily"
     },
     {
        "key": "week",
        "label": "Weekly"
     },
     {
        "key": "month",
        "label": "Monthly"
     }
  ],
  "filterTargets": [
    {
      "globalKey": "engagementTrend",
      "localKey": "timeFilter"
    },
    {
      "globalKey": "weekStartDay",
      "localKey": "weekStartDay"
    }
  ],
  "showFilters": true,
  "showDayFilters": true,
  "chartHeight": 240,
  "spacingTop": 20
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
