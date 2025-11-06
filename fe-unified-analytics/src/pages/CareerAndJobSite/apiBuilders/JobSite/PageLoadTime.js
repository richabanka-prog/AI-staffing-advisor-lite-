import StatWithLineChartWidget from "../../../../widgets/common/StatWithLineChartWidget";
import { LOOKER_FILTER_KEYS } from "../../../../constants/AppConstants";

const ADDITIONAL_FILTERS = [
  { globalKey: "useOldNewTable", localKey: "useOldNewTable" }
]

const WIDGET_IDENTIFIER = "job_site_page_load_time"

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
  "scoreParseType": "sum",
  "xAxisTargetKey": "traffic.event_date",
  "xAxisValueKey": "value",
  "scorePrefix": "Total",
  "optionIdKey": "display",
  "optionValueKey": "display",
  "progressBarColorRequired": true,
  "optionSelection": true,
  "showStat": true,
  "applyChartBorder": true,
  "options": [
    {
      "targetKey": "traffic.unique_visitors",
      "valueKey": "value",
      "display": "Unique visitors"
    },
    {
      "targetKey": "traffic.total_visitors",
      "valueKey": "value",
      "display": "Total visitors"
    },
    {
      "targetKey": "traffic.new_visitors",
      "valueKey": "value",
      "display": "New visitors"
    },
    {
      "targetKey": "traffic.returning_visitors",
      "valueKey": "value",
      "display": "Returning visitors"
    }
  ],
  "chartHeight": 220
}

export const PAGE_LOAD_TIME_CONFIG_MAP = {
  buildFilterProps,
  buildPayload,
  buildQueryKey,
  identifierKey: WIDGET_IDENTIFIER,
  Component: StatWithLineChartWidget,
  downloadedFileName: "Page Load Time",
  config: CONFIG
}