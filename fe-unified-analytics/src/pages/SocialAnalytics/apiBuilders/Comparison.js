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
  "showTitle": true,
  "title": "Compare by",
  "optionSelection": true,
  "plotRatio": true,
  "legends": true,
  "multiColor": false,
  "filterTargets": [
    {
      "globalKey": "compareBy",
      "localKey": "compareBy"
    }
  ],
  "filters": [
    {
      "name": "compareBy",
      "type": "trigger",
      "updateKey": "compareBy",
      "selectionType": "single",
      "options": [
        {
          "display": "Campaign",
          "value": "campaign",
          "xAxisKey": "Campaign"
        },
        {
          "display": "Platform",
          "value": "platform",
          "xAxisKey": "Platform"
        },
      ]
    },
    {
      "name": "metrics",
      "selectionType": "multi",
      "options": [
        {
          "display": "Impressions",
          "key": "Impressions",
          "scale": "logarithmic"
        },
        {
          "display": "Clicks",
          "key": "Clicks",
          "scale": "logarithmic"
        },
        {
          "display": "CTR",
          "key": "CTR (%)",
          "type": "percentage"
        },
        {
          "display": "Conversions",
          "key": "Conversions"
        },
        {
          "display": "Conversion Rate",
          "key": "Conversion Rate",
          "type": "percentage"
        },
        {
          "display": "Spend",
          "key": "Total Spend"
        },
        {
          "display": "CPC",
          "key": "CPC"
        },
        {
          "display": "Cost Per Conversion",
          "key": "Cost per Conversion"
        },
        {
          "display": "CPM",
          "key": "CPM"
        },
        {
          "display": "Total Campaigns",
          "key": "Total Campaigns"
        }
      ]
    }
  ],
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