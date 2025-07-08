import PerformanceMetricsWidget from "../../../widgets/SocialAnalytics/PerformanceBreakdownWidget";
import { LOOKER_FILTER_KEYS } from "../../../constants/AppConstants";

const ADDITIONAL_FILTERS = [
  { globalKey: "performanceBreakdownBy", localKey: "performanceBreakdownParam" },
  { globalKey: "performanceBreakdownSegment", localKey: "performanceBreakdownSegmentParam" },
  { globalKey: "useOldNewTable", localKey: "useOldNewTable" }
]

const WIDGET_IDENTIFIER = "social_performance_breakdown_by"

export const buildQueryKey = ({ advancedFilterOptions, filters }) => {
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
  advancedFilterOptions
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
  "title": "Performance breakdown by",
  "optionSelection": true,
  "sorting": false,
  "columns": [
    {
      "title": "$$1",
      "key": "$$1"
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
    },
    {
      "title": "CPC",
      "key": "CPC",
      "type": "currency",
    },
    {
      "title": "CTR",
      "key": "CTR (%)",
      "type": "percentage"
    },
    {
      "title": "Conversions",
      "key": "Conversions",
      "type": "number",
    },
    {
      "title": "Cost per Conversion",
      "key": "Cost per Conversion",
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
      "localKey": "entity"
    },
    {
      "globalKey": "campaigns",
      "localKey": "campaigns"
    },
  ],
  "filters": [
    {
      "name": "entity",
      "type": "trigger",
      "updateKey": "performanceBreakdownBy",
      "segmentUpdateKey": "performanceBreakdownSegment",
      "optionIdKey": "key",
      "optionValueKey": "value",
      "getOptionsFromFilters": true,
      "optionsKey": "campaigns"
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