import CompareWidget from "../../../widgets/SocialAnalytics/CompareWidget";
import { LOOKER_FILTER_KEYS } from "../../../constants/AppConstants";

const ADDITIONAL_FILTERS = [
  { globalKey: "compareBy", localKey: "compareParam" },
  { globalKey: "useOldNewTable", localKey: "useOldNewTable" }
]

const WIDGET_IDENTIFIER = "social_compare_by"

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

export const compareWidgetConfig = {
  "filterTargets": [
    {
      "globalKey": "compareBy",
      "localKey": "campaign"
    },
    {
      "globalKey": "campaigns",
      "localKey": "campaigns"
    },
  ],
  "triggerFilters": [
    {
      "display": "Campaign",
      "metricKey": "campaign",
      "xAxisKey": "Compare Segments"
    },
    {
      "display": "Platform",
      "metricKey": "platform",
      "xAxisKey": "Platform"
    },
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
  "showTitle": true,
  "title": "Compare by",
  "optionSelection": true,
  "plotRatio": true,
  "legends": true,
  "viewMore": true,
  "viewMoreDbKey": "comparisonAnalysis",
  "xAxisKey": "metricKey",
  "xAxisKeyType": "triggerFilter",
  "multiColor": false,
  "timeFilter": true,
  "timeFilterUpdateKey": "compareDatePeriod"
}

export const COMPARISON_CONFIG_MAP = {
  buildFilterProps,
  buildPayload,
  buildQueryKey,
  identifierKey: WIDGET_IDENTIFIER,
  Component: CompareWidget,
  downloadedFileName: "Compare by",
  config: compareWidgetConfig
}