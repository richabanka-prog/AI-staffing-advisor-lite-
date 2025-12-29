import StatListWidget from "../../../../widgets/common/StatListWidget";
import { LOOKER_FILTER_KEYS } from "../../../../constants/AppConstants";

const ADDITIONAL_FILTERS = [
  { globalKey: "useOldNewTable", localKey: "useOldNewTable" }
]

const WIDGET_IDENTIFIER = "cs_traffic_pre"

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
  "title": "Traffic",
  "singleRecord": true,
  "recordPosition": "last",
  "iconHeight": 24,
  "iconWidth": 24,
  "isDiffIconRequired": false,
  "metrics": [
    {
      "title": "Unique visitors",
      "icon": "demand",
      "key": "Unique Visitors",
      "type": "number"
    },
    {
      "title": "Session duration",
      "icon": "postingDuration",
      "key": "Average Session Duration (in sec)",
      "type": "time"
    },
    {
      "title": "Bounce rate",
      "icon": "bounce",
      "key": "Bounce Rate",
      "type": "percentage"
    },
    {
      "title": "Total conversions",
      "icon": "touch",
      "key": "Total Conversions",
      "type": "number"
    }
  ],
  "orientation": "vertical"
}

export const TRAFFIC_CONFIG_MAP = {
  buildFilterProps,
  buildPayload,
  buildQueryKey,
  identifierKey: WIDGET_IDENTIFIER,
  Component: StatListWidget,
  downloadedFileName: "Traffic",
  config: CONFIG
}
