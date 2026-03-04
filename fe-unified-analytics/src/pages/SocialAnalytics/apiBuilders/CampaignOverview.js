import CampaignOverviewWidget from "../../../widgets/SocialAnalytics/CampaignOverview";
import { GLOBAL_FILTER_KEYS } from "../../../constants/AppConstants";

const ADDITIONAL_FILTERS = [
  { globalKey: "campaignOverviewBy", localKey: "campaignParam" },
  { globalKey: "campaignOverviewSegment", localKey: "campaignSegmentParam" },
  { globalKey: "useOldNewTable", localKey: "useOldNewTable" }
]

const WIDGET_IDENTIFIER = "social_campaign_overview_by"

export const buildQueryKey = ({ advancedFilterOptions, filters }) => {
  const keys = [
    ...Object.values(GLOBAL_FILTER_KEYS),
    ...advancedFilterOptions?.map((item) => item.filter),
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
    ...Object.values(GLOBAL_FILTER_KEYS),
    ...advancedFilterOptions?.map((item) => item.filter),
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
  "optionSelection": true,
  "colors": [
    "#649EF5",
    "#59CEE0",
    "#303F9F",
    "#ED8C8C",
    "#A7A7A7"
  ],
  "filterTargets": [
    {
      "globalKey": "campaignOverviewBy",
      "localKey": "campaign"
    },
    {
      "globalKey": "campaigns",
      "localKey": "campaigns"
    },
  ],
  "filters": [
    {
      "name": "campaign",
      "type": "trigger",
      "updateKey": "campaignOverviewBy",
      "segmentUpdateKey": "campaignOverviewSegment",
      "optionIdKey": "key",
      "optionValueKey": "value",
      "getOptionsFromFilters": true,
      "optionsKey": "campaigns"
    },
    {
      "name": "metric",
      "optionIdKey": "key",
      "optionValueKey": "key",
      "optionPercentageKey": "percentageKey",
      "options": [
        {
          "display": "Impressions",
          "percentageKey": "Impressions Percent",
          "key": "Impressions",
          "type": "number",
          "label": "impressions"
        },
        {
          "display": "Clicks",
          "percentageKey": "Clicks Percent",
          "key": "Clicks",
          "type": "number",
          "label": "clicks"
        },
        {
          "display": "Conversions",
          "percentageKey": "Conversions Percent",
          "key": "Conversions",
          "type": "number",
          "label": "conversions"
        },
        {
          "display": "Spend",
          "percentageKey": "Spend Percent",
          "key": "Total Spend",
          "type": "currency",
          "label": "spend"
        },
        {
          "display": "Total Campaigns",
          "percentageKey": "Total Campaigns Percent",
          "key": "Total Campaigns",
          "type": "number",
          "label": "campaigns"
        },
      ]
    }
  ],
  "orientation": "horizontal",
  chartHeight: 250,
  chartWidth: 250,
}

export const CAMPAIGN_OVERVIEW_CONFIG_MAP = {
  buildFilterProps,
  buildPayload,
  buildQueryKey,
  identifierKey: WIDGET_IDENTIFIER,
  Component: CampaignOverviewWidget,
  downloadedFileName: "Campaign Overview",
  config: campaignOverviewConfig
}
