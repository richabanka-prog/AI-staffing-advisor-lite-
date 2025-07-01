import PerformanceWidget from "../../../widgets/SocialAnalytics/PerformanceWidget";
import { LOOKER_FILTER_KEYS } from "../../../constants/AppConstants";

const ADDITIONAL_FILTERS = [
  { globalKey: "performanceBy", localKey: "performanceParam" },
  { globalKey: "performancePeriod", localKey: "periodParam" },
  { globalKey: "useOldNewTable", localKey: "useOldNewTable" }
]

export const WIDGET_IDENTIFIER = "social_performance_by"

export const buildQueryKey = ({ advancedFilterOptions, filters, suffix }) => {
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

  return [WIDGET_IDENTIFIER, filterMap, suffix]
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

export const processTotalData = ({ data, totalData }) => {
  if (!data?.length || !totalData?.length) return []
  return [
    ...data,
    ...totalData
  ]
}

export const performanceWidgetConfig = {
  "compareFilters": [
    {
      "display": "Impressions",
      "metricKey": "Impressions"
    },
    {
      "display": "Clicks",
      "metricKey": "Clicks"
    },
    {
      "display": "CTR",
      "metricKey": "CTR (%)",
      "type": "percentage"
    },
    {
      "display": "Conversions",
      "metricKey": "Conversions"
    },
    {
      "display": "Conversion Rate",
      "metricKey": "Conversion Rate (%)",
      "type": "percentage"
    },
    {
      "display": "Spend",
      "metricKey": "Total Spend"
    },
    {
      "display": "CPC",
      "metricKey": "CPC"
    },
    {
      "display": "Cost Per Conversion",
      "metricKey": "Cost per Conversion"
    },
    {
      "display": "CPM",
      "metricKey": "CPM"
    },
    {
      "display": "Total Campaigns",
      "metricKey": "Total Campaigns"
    }
  ],
  "filterTargets": [
    {
      "globalKey": "performanceBy",
      "localKey": "entity"
    },
    {
      "globalKey": "performancePeriod",
      "localKey": "period"
    },
    {
      "globalKey": "weekStartDay",
      "localKey": "weekStartDay"
    },
  ],
  "showTitle": true,
  "title": "Performance by",
  "optionSelection": true,
  "legends": true,
  "xAxisKeyType": "date",
  "multiColor": false,
  "timeFilter": true,
  "timeFilterUpdateKey": "performancePeriod",
  "tabUpdateKey": "performanceBy",
}

export const PERFORMANCE_CONFIG_MAP = {
  buildFilterProps,
  buildPayload,
  buildQueryKey,
  identifierKey: WIDGET_IDENTIFIER,
  Component: PerformanceWidget,
  downloadedFileName: "Performance by",
  config: performanceWidgetConfig
}