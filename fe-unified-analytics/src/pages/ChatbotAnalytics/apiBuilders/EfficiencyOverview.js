import LineChartWidget from "../../../widgets/common/LineChartWidget";
import { LOOKER_FILTER_KEYS } from "../../../constants/AppConstants";

const ADDITIONAL_FILTERS = [
  { globalKey: "useOldNewTable", localKey: "useOldNewTable" },
  { globalKey: "performanceTrend", localKey: "periodParam" }
]

const WIDGET_IDENTIFIER = "chatbot_analytics_performance"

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

const efficiencyOverviewConfig = {
  "showTitle": true,
  "title": "Efficiency overview",
  xAxisKey: "Period Type",
  color: "#525DC2",
  filters: [
     {
        "key": "Time to complete (sec)",
        "label": "Time to complete application",
        "type": "time"
     },
     {
        "key": "Time saved (sec)",
        "label": "Time saved",
        "type": "time",
        "subMetricKey": "Time Saved Percent",
        "subMetricType": "percentage",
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
  "showFilters": true,
  "showDayFilters": true,
  "spacingTop": 20,
  "filterTargets": [
    {
      "globalKey": "performanceTrend",
      "localKey": "timeFilter"
    },
    {
      "globalKey": "weekStartDay",
      "localKey": "weekStartDay"
    }
  ],
  "chartHeight": 240,
}

export const EFFICIENCY_OVERVIEW_CONFIG_MAP = {
  buildFilterProps,
  buildPayload,
  buildQueryKey,
  identifierKey: WIDGET_IDENTIFIER,
  Component: LineChartWidget,
  downloadedFileName: "Efficiency overview",
  config: efficiencyOverviewConfig
}
