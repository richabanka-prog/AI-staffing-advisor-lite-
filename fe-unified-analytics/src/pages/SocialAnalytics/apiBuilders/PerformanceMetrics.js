import PerformanceMetricsWidget from "../../../widgets/Programmatic/PerformanceMetricsWidget";
import { LOOKER_FILTER_KEYS } from "../../../constants/AppConstants";

const ADDITIONAL_FILTERS = [
  { globalKey: "useOldNewTable", localKey: "useOldNewTable" }
]

const WIDGET_IDENTIFIER = "social_performance_breakdown_by"

export const buildQueryKey = ({ advancedFilterOptions, filters }) => {
  const keys = [
    ...Object.values(LOOKER_FILTER_KEYS),
   //  ...advancedFilterOptions.map((item) => item.filter),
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
   //  ...advancedFilterOptions.map((item) => item.filter),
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

export const performanceWidgetConfig = {
   "options": [
     {
       "keys": [
         "Spend",
         "Sponsored Jobs Count"
       ],
       "display": "Spend vs Sponsored Job count"
     },
     {
       "keys": [
         "Applies",
         "Sponsored Jobs Count"
       ],
       "display": "Applies vs Sponsored Job count"
     },
     {
       "keys": [
         "Clicks",
         "Sponsored Jobs Count"
       ],
       "display": "Clicks vs Sponsored Job count"
     },
     {
       "keys": [
         "Spend",
         "CTA (%)"
       ],
       "display": "Spend vs CTA"
     },
     {
       "keys": [
         "Applies",
         "CTA (%)"
       ],
       "display": "Applies vs CTA"
     },
     {
       "keys": [
         "Sponsored Jobs Count",
         "Total Jobs Count"
       ],
       "display": "Sponsored Job count vs Total Job count"
     },
     {
       "keys": [
         "CPA",
         "Target CPA"
       ],
       "display": "CPA vs Target CPA"
     }
   ],
   "filterTargets": [
     {
       "name": "timeFilter",
       "target": "Date",
       "value": "value"
     },
     {
       "name": "weekStartDay",
       "target": "Week Start Day",
       "value": "value"
     }
   ],
   "showTitle": true,
   "title": "Performance by",
   "optionSelection": true,
   "plotRatio": true,
   "legends": false,
   "viewMore": true,
   "viewMoreDbKey": "comparisonAnalysis",
   "xAxisKey": "Date",
   "xAxisKeyType": "date",
   "multiColor": false,
   "timeFilter": true,
   "timeFilterUpdateKey": "compareDatePeriod"
 }

export const PERFORMANCE_METRICS_CONFIG_MAP = {
  buildFilterProps,
  buildPayload,
  buildQueryKey,
  identifierKey: WIDGET_IDENTIFIER,
  Component: PerformanceMetricsWidget,
  downloadedFileName: "Performance Breakdown by",
  config: performanceWidgetConfig
}