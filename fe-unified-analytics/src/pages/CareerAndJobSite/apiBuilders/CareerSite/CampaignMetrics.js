import ColumnChartWidget from "../../../../widgets/common/ColumnChartWidget";
import { LOOKER_FILTER_KEYS } from "../../../../constants/AppConstants";

const ADDITIONAL_FILTERS = [
  { globalKey: "useOldNewTable", localKey: "useOldNewTable" }
]

const WIDGET_IDENTIFIER = "cs_campaign_metrics"

export const buildQueryKey = ({
  advancedFilterOptions = [],
  filters,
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

  return [WIDGET_IDENTIFIER, filterMap]
}

export const buildPayload = ({
  filters,
  advancedFilterOptions = []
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
  "title": "Campaign metrics",
  "optionSelection": true,
  "spendTargetKey": "employer_branding_budget.total_spend",
  "spendValueKey": "value",
  "applicationsTargetKey": "spend_and_impact.apply_completed",
  "applicationsValueKey": "value",
  "hiresTargetKey": "spend_and_impact.hired",
  "hiresValueKey": "value",
  "campaignTargetKey": "spend_and_impact.utm_campaign",
  "campaignValueKey": "value",
  "filterTargets": [
    {
      "name": "campaigns",
      "target": "spend_and_impact.campaigns",
      "value": "value"
    }
  ],
  "defaultOption": {
    "display": "All campaigns",
    "key": "-NULL"
  },
  "optionsListKey": "campaigns",
  "optionIdKey": "key",
  "optionValueKey": "display",
  "infoText": "Lifetime metrics - Requires custom setup for campaign ROI tracking."
}

export const CAMPAIGN_METRICS_CONFIG_MAP = {
  buildFilterProps,
  buildPayload,
  buildQueryKey,
  identifierKey: WIDGET_IDENTIFIER,
  Component: ColumnChartWidget,
  downloadedFileName: "Campaign Metrics",
  config: CONFIG
}