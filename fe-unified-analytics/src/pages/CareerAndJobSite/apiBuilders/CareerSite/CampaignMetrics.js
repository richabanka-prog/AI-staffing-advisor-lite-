import CampaignMetricsWidget from "../../../../widgets/CareerSite/CampaignMetrics";
import { GLOBAL_FILTER_KEYS } from "../../../../constants/AppConstants";

const ADDITIONAL_FILTERS = [
  { globalKey: "useOldNewTable", localKey: "useOldNewTable" }
]

const WIDGET_IDENTIFIER = "cs_campaign_metrics"

export const buildQueryKey = ({
  advancedFilterOptions = [],
  filters,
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

  return [WIDGET_IDENTIFIER, filterMap]
}

export const buildPayload = ({
  filters,
  advancedFilterOptions = []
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

export const CONFIG = {
  "showTitle": true,
  "title": "Campaign metrics",
  "optionSelection": true,
  "spendKey": "Total Spend",
  "applicationsKey": "Apply Completed",
  "hiresKey": "Hired",
  "campaignKey": "Utm Campaign",
  infoText: "Lifetime metrics - Requires custom setup for campaign ROI tracking",
  "filters": [
    {
      "name": "campaign",
      "type": "trigger",
      "getOptionsFromFilters": true,
      "optionsListKey": "campaigns",
      "updateKey": "campaignMetricCampaign",
      "optionIdKey": "key",
      "optionValueKey": "display",
      "defaultOption": {
        "display": "All campaigns",
        "key": "-NULL"
      }
    },
  ],
  "filterTargets": [
    {
      "globalKey": "campaigns",
      "localKey": "campaigns"
    },
    {
      "globalKey": "campaignMetricCampaign",
      "localKey": "campaign"
    },
  ]
}

export const CAMPAIGN_METRICS_CONFIG_MAP = {
  buildFilterProps,
  buildPayload,
  buildQueryKey,
  identifierKey: WIDGET_IDENTIFIER,
  Component: CampaignMetricsWidget,
  downloadedFileName: "Campaign Metrics",
  config: CONFIG
}