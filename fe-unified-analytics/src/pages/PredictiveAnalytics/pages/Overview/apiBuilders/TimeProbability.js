import TimeProbabilityWidget from "../../../../../widgets/common/StatListWidget/TimeProbabilityWidget";
import { LOOKER_FILTER_KEYS } from "../../../../../constants/AppConstants";
import { Graph1Icon, Graph2Icon } from "../../../../../components/common/icons";

const ADDITIONAL_FILTERS = [
  { globalKey: "useOldNewTable", localKey: "useOldNewTable" }
]

const WIDGET_IDENTIFIER = "predictive_analytics_time_n_probability" 

export const buildQueryKey = ({ filters }) => {
  const keys = [
    ...Object.values(LOOKER_FILTER_KEYS),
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
}) => {
  const keys = [
    ...Object.values(LOOKER_FILTER_KEYS),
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
  "title": "Time & Probability",
  "iconHeight": 24,
  "iconWidth": 24,
  "metrics": [
    {
      "title": "Avg time to fill",
      "icon": "calendar-filled",
      "key": "Average Time to Fill(in days)",
      "type": "days",
      // "graphComponent": Graph1Icon
    },
    {
      "title": "Fill probability",
      "icon": "target",
      "key": "Fill Probability",
      "type": "number",
      // "graphComponent": Graph2Icon
    }
  ],
  "orientation": "vertical"
}

export const TIME_PROBABILITY_CONFIG_MAP = {
  buildFilterProps,
  buildPayload,
  buildQueryKey,
  identifierKey: WIDGET_IDENTIFIER,
  Component: TimeProbabilityWidget,
  downloadedFileName: "Time & Probability",
  config: CONFIG
}