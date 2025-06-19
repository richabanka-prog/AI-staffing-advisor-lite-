import DonutChartWidget from "../../../widgets/SocialAnalytics/DonutChartWidget";
import { LOOKER_FILTER_KEYS } from "../../../constants/AppConstants";

const ADDITIONAL_FILTERS = [
  { globalKey: "useOldNewTable", localKey: "useOldNewTable" }
]

const WIDGET_IDENTIFIER = "social_campaign_overview_by"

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

export const campaignOverviewConfig = {
   "showTitle": true,
   "title": "Campaign overview by",
   "label": "Spend",
   "labelKey": "Campaign Segments",
   "metricKey": "dynamic",
   "metricValueFilter" : "filter2",
   "optionSelection": true,
   "colors": [
       "#649EF5",
       "#59CEE0",
       "#303F9F",
       "#ED8C8C",
       "#A7A7A7"
   ],
   "filters": [
     {
         "name": "filter1",
         "isTrigger": true,
         "updateKey": "breakdown_by_cs.medium_param",
         "optionIdKey": "key",
         "optionValueKey": "display",
         "options": [
             {
                 "display": "Channel",
                 "key": "channel"
             }
         ]
     },
     {
         "name": "filter2",
         "optionIdKey": "key",
         "optionValueKey": "metricKey",
         "optionPercentageKey": "percentageKey",
         "options": [
             {
                 "display": "Impressions",
                 "percentageKey": "Impressions Percent",
                 "metricKey": "Impressions"
             },
             {
                 "display": "Clicks",
                 "percentageKey": "Clicks Percent",
                 "metricKey": "Clicks"
             },
             {
                 "display": "Conversions",
                 "percentageKey": "Conversions Percent",
                 "metricKey": "Conversions"
             },
             {
                 "display": "CTR",
                 "percentageKey": "CTR Percent",
                 "metricKey": "CTR"
             },
             {
                 "display": "Spend",
                 "percentageKey": "Spend Percent",
                 "metricKey": "Spend"
             },
             {
                 "display": "CPC",
                 "percentageKey": "CPC Percent",
                 "metricKey": "CPC"
             },
             {
                 "display": "CPM",
                 "percentageKey": "CPM Percent",
                 "metricKey": "CPM"
             },
             {
                 "display": "Total Campaigns",
                 "percentageKey": "Total Campaigns Percent",
                 "metricKey": "Total Campaigns"
             },
         ]
     }
   ],
   "orientation": "horizontal"
}

export const CAMPAIGN_OVERVIEW_CONFIG_MAP = {
  buildFilterProps,
  buildPayload,
  buildQueryKey,
  identifierKey: WIDGET_IDENTIFIER,
  Component: DonutChartWidget,
  downloadedFileName: "Campaign Overview",
  config: campaignOverviewConfig
}