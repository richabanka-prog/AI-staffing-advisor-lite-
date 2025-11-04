import StatWithLineChartWidget from "../../../widgets/common/StatWithLineChartWidget";
import { LOOKER_FILTER_KEYS } from "../../../constants/AppConstants";

const ADDITIONAL_FILTERS = [
  { globalKey: "useOldNewTable", localKey: "useOldNewTable" }
]

const WIDGET_IDENTIFIER = "job_site_click_through_rate_by"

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
  "title": "Click through rate by",
  "xAxisTargetKey": "job_listing_ctr.event_date",
  "xAxisValueKey": "value",
  "optionIdKey": "display",
  "optionValueKey": "display",
  "progressBarColorRequired": true,
  "optionSelection": true,
  "scoreType": "percentage",
  "scoreParseType": "averagePercentage",
  "multi": true,
  "legends": true,
  "scorePrefix": "Average",
  "seriesDataMap": [
    {
      "display": "Applies",
      "targetKey": "applies.total_applies",
      "valueKey": "value",
      "color": "#90CAF9",
      "axis": 0
    },
    {
      "display": "CTR",
      "targetKey": "search_ctr.search_ctr",
      "valueKey": "value",
      "color": "#546DFE",
      "type": "percentage",
      "axis": 1
    }
  ],
  "options": [
    {
      "targetKey": "search_ctr.search_ctr",
      "valueKey": "value",
      "display": "Search CTR"
    },
    {
      "targetKey": "job_listing_ctr",
      "valueKey": "value",
      "display": "Job listing CTR"
    }
  ]
}

export const CLICK_THROUGH_RATE_BY_CONFIG_MAP = {
  buildFilterProps,
  buildPayload,
  buildQueryKey,
  identifierKey: WIDGET_IDENTIFIER,
  Component: StatWithLineChartWidget,
  downloadedFileName: "Click Through Rate By",
  config: CONFIG
}
