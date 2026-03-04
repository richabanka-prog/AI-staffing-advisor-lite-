import TrafficAndReachWidget from "../../../../widgets/CareerSite/TrafficReach";
import { GLOBAL_FILTER_KEYS } from "../../../../constants/AppConstants";

const ADDITIONAL_FILTERS = [
  { globalKey: "trafficAndReachMetric", localKey: "visitorsParam" },
  { globalKey: "useOldNewTable", localKey: "useOldNewTable" }
]

const WIDGET_IDENTIFIER = "cs_traffic_and_reach"

export const buildQueryKey = ({
  advancedFilterOptions = [],
  filters,
}) => {
  const keys = [
    ...Object.values(GLOBAL_FILTER_KEYS),
    ...advancedFilterOptions?.map((item) => item.filter),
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
    ...Object.values(GLOBAL_FILTER_KEYS),
    ...advancedFilterOptions?.map((item) => item.filter),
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
  "title": "Traffic and reach",
  "plotKey": "Visitors",
  "prevCurrentKey": "Prev Current",
  "xAxisKey": "Event Date",
  "lineChartColor": "#5C6BC0",
  filters: [
    {
      name: "metric",
      type: "trigger",
      updateKey: "trafficAndReachMetric",
      optionIdKey: "key",
      optionValueKey: "display",
      "options": [
        {
          "key": "unique^_visitors",
          "display": "Unique visitors"
        },
        {
          "key": "total^_visitors",
          "display": "Total visitors"
        },
        {
          "key": "new^_visitors",
          "display": "New visitors"
        },
        {
          "key": "returning^_visitors",
          "display": "Returning visitors"
        }
      ],
    }
  ],
  "filterTargets": [
    {
      "globalKey": "trafficAndReachMetric",
      "localKey": "metric"
    },
  ],
  "chartHeight": 200
}

export const TRAFFIC_AND_REACH_CONFIG_MAP = {
  buildFilterProps,
  buildPayload,
  buildQueryKey,
  identifierKey: WIDGET_IDENTIFIER,
  Component: TrafficAndReachWidget,
  downloadedFileName: "Traffic and Reach",
  config: CONFIG
}
