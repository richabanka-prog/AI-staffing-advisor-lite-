import BarChartWidget from "../../../../widgets/common/BarChartWidget";
import { LOOKER_FILTER_KEYS } from "../../../../constants/AppConstants";

const ADDITIONAL_FILTERS = [
  { globalKey: "trafficBreakdownByMedium", localKey: "medium" },
  { globalKey: "useOldNewTable", localKey: "useOldNewTable" }
]

const WIDGET_IDENTIFIER = "cs_traffic_breakdown"

export const buildQueryKey = ({
  advancedFilterOptions = [],
  filters,
}) => {
  const keys = [
    ...Object.values(LOOKER_FILTER_KEYS),
    ...advancedFilterOptions?.map((item) => item.filter),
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
  advancedFilterOptions = []
}) => {
  const keys = [
    ...Object.values(LOOKER_FILTER_KEYS),
    ...advancedFilterOptions?.map((item) => item.filter),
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
  "showTitle": true,
  "title": "Traffic breakdown by",
  "optionSelection": true,
  "xAxisKey": "Medium",
  "filters": [
    {
      "name": "medium",
      "type": "trigger",
      "updateKey": "breakdown_by_cs.medium_param",
      "optionIdKey": "key",
      "optionValueKey": "display",
      "options": [
        {
          "display": "Device",
          "key": "device"
        },
        {
          "display": "Browser",
          "key": "browser"
        }
      ]
    },
    {
      "name": "metric",
      "options": [
        {
          "key": "Unique Visitors",
          "display": "Unique visitors",
        },
        {
          "key": "Average Session Duration (in sec)",
          "display": "Session duration",
          "type": "time",
        },
        {
          "key": "Bounce Rate",
          "display": "Bounce rate",
        },
        {
          "key": "Total Conversions",
          "display": "Total conversions",
        }
      ]
    }
  ],
  "filterTargets": [
    {
      globalKey: "trafficBreakdownByMedium",
      localKey: "medium",
    }
  ],
  "colors": [
    "#525DC2"
  ],
  "chartHeight": 250
}

export const TRAFFIC_BREAKDOWN_CONFIG_MAP = {
  buildFilterProps,
  buildPayload,
  buildQueryKey,
  identifierKey: WIDGET_IDENTIFIER,
  Component: BarChartWidget,
  downloadedFileName: "Traffic Breakdown",
  config: CONFIG
}
