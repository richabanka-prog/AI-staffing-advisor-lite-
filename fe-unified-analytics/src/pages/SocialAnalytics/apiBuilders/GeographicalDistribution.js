import GeographicalDistributionWidget from "../../../widgets/commonWidgets/GeographicDistributionWidget";
import { LOOKER_FILTER_KEYS } from "../../../constants/AppConstants";

const ADDITIONAL_FILTERS = [
  { globalKey: "useOldNewTable", localKey: "useOldNewTable" }
]

const WIDGET_IDENTIFIER = "social_geographical_distribution"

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

export const geographicDistributionConfig = {
  "chartHeight": 120,
  "showTitle": true,
  "title": "Geographic Distribution",
  "optionSelection": true,
  "countrySelection": true,
  "countryKey": "Country",
  "stateKey": "State",
  "hcKey": "Hc Key",
  "viewMore": false,
  "showLegends": true,
  "isPrevCurrent": true,
  "prevCurrentKey": "Prev Current",
  "progressBarColor": "#3F51B5",
  "showBanner": true,
  "legendsTableColumns": [
    {
      "display": "State",
      "metricKey": "State",
      "filterType": "normal",
      "type": "string",
      "columnWidth": "40%",
      "textAlign": "left"
    },
    {
      "display": "dynamicTitle",
      "filterType": "metricFilter",
      "metricKey": "metricKey",
      "isProgressValue": true,
      "type": "number",
      "columnWidth": "30%",
      "textAlign": "right"
    },
    {
      "display": "Trend",
      "filterType": "metricFilter",
      "metricKey": "diffKey",
      "diffType": "percentage",
      "type": "number",
      "isProgressValue": true,
      "columnWidth": "30%",
      "textAlign": "right"
    }
  ],
  "options": [
    {
      "metricKey": "Impressions",
      "display": "Impressions",
      "diffKey": "Impressions Diff"
    },
    {
      "metricKey": "Clicks",
      "display": "Clicks",
      "diffKey": "Clicks Diff"
    },
    {
      "metricKey": "Conversions",
      "display": "Conversions",
      "diffKey": "Conversions Diff"
    },
    {
      "metricKey": "CTR (%)",
      "display": "CTR",
      "diffKey": "CTR Diff",
      "type": "percentage"
    },
    {
      "metricKey": "Total Spend",
      "display": "Spend",
      "diffKey": "Spend Diff"
    },
    {
      "metricKey": "CPC",
      "display": "CPC",
      "diffKey": "CPC Diff"
    },
    {
      "metricKey": "CPM",
      "display": "CPM",
      "diffKey": "CPM Diff"
    },
  ],
  "lookerFilters": [
    {
      "key": "defaultCountry",
      "filterKey": "Country"
    }
  ],
  "chartHeight": 280
}

export const GEOGRAPHICAL_DISTRIBUTION_CONFIG_MAP = {
  buildFilterProps,
  buildPayload,
  buildQueryKey,
  identifierKey: WIDGET_IDENTIFIER,
  Component: GeographicalDistributionWidget,
  downloadedFileName: "Geographical Distribution",
  config: geographicDistributionConfig
}