import PerformanceWidget from "../../../widgets/SocialAnalytics/PerformanceWidget";
import { LOOKER_FILTER_KEYS } from "../../../constants/AppConstants";

const ADDITIONAL_FILTERS = [
  { globalKey: "performanceBy", localKey: "performanceParam" },
  { globalKey: "performancePeriod", localKey: "periodParam" },
  { globalKey: "useOldNewTable", localKey: "useOldNewTable" }
]

const WIDGET_IDENTIFIER = "social_performance_by"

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
  "filterTargets": [
    {
      "globalKey": "performanceBy",
      "localKey": "campaign"
    },
    {
      "globalKey": "performancePeriod",
      "localKey": "period"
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
    },
    {
      "display": "Campaign 2",
      "metricKey": "campaign2"
    },
    {
      "display": "Campaign 3",
      "metricKey": "campaign3"
    }
  ],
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
      "metricKey": "CTR"
    },
    {
      "display": "Conversions",
      "metricKey": "Conversions"
    },
    {
      "display": "Conversion Rate",
      "metricKey": "Conversion Rate"
    },
    {
      "display": "Spend",
      "metricKey": "Spend"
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
  "legends": true,
  "viewMore": true,
  "viewMoreDbKey": "comparisonAnalysis",
  "xAxisKey": "Period Type",
  "xAxisKeyType": "date",
  "multiColor": false,
  "timeFilter": true,
  "timeFilterUpdateKey": "compareDatePeriod",
  "campaignOptionsKey": "Campaign",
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