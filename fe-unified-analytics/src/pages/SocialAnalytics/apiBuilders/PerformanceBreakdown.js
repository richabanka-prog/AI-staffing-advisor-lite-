import PerformanceMetricsWidget from "../../../widgets/SocialAnalytics/PerformanceBreakdownWidget";
import { LOOKER_FILTER_KEYS } from "../../../constants/AppConstants";

const ADDITIONAL_FILTERS = [
  { globalKey: "performanceBreakdownBy", localKey: "performanceBreakdownParam" },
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

export const CONFIG = {
  "showTitle": true,
  "title": "Performance Breakdown by",
  "optionSelection": true,
  "columns": [
    {
      "title": "Campaign",
      "key": "Performance Breakdown Segments"
    },
    {
      "title": "Impressions",
      "key": "Impressions",
      "type": "number",
    },
    {
      "title": "Clicks",
      "key": "Clicks",
      "type": "number",
      "shouldShowDiff": true,
      "diffKey": "Clicks Diff"
    },
    {
      "title": "CTR",
      "key": "CTR",
      "type": "percentage"
    },
    {
      "title": "Applies",
      "key": "Applies",
      "type": "number",
      "shouldShowDiff": true,
      "diffKey": "Applies Diff"
    },
    {
      "title": "Hires",
      "key": "Hires",
      "type": "number",
      "shouldShowDiff": true,
      "diffKey": "Hires Diff"
    },
    {
      "title": "CPA",
      "key": "CPA",
      "type": "currency",
    },
    {
      "title": "CPH",
      "key": "CPH",
      "type": "currency",
    },
    {
      "title": "CPM",
      "key": "CPM",
      "type": "currency",
    },
    {
      "title": "Total Spend",
      "key": "Total Spend",
      "type": "currency",
    },
  ],
  "filterTargets": [
    {
      "globalKey": "performanceBreakdownBy",
      "localKey": "campaign"
    },
    {
      "globalKey": "campaigns",
      "localKey": "campaigns"
    },
  ],
  "triggerFilter": [
    {
      "display": "Campaign 1",
      "metricKey": "campaign1"
    }
  ]
}

export const PERFORMANCE_METRICS_CONFIG_MAP = {
  buildFilterProps,
  buildPayload,
  buildQueryKey,
  identifierKey: WIDGET_IDENTIFIER,
  Component: PerformanceMetricsWidget,
  downloadedFileName: "Performance Breakdown by",
  config: CONFIG
}