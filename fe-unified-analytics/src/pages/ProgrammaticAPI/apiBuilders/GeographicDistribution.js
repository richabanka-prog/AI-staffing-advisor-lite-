import GeographicDistributionWidget from "../../../widgets/Programmatic/GeographicDistributionWidget";
import { LOOKER_FILTER_KEYS } from "../../../constants/AppConstants";

const ADDITIONAL_FILTERS = [
  "useOldNewTable",
]

const WIDGET_IDENTIFIER = "geographical_distribution"

export const buildQueryKey = ({ advancedFilterOptions, filters }) => {
  const keys = [
    ...Object.values(LOOKER_FILTER_KEYS),
    ...advancedFilterOptions.map((item) => item.filter),
    ...ADDITIONAL_FILTERS
  ]

  const filterMap = keys.reduce((acc, key) => {
    if (filters[key]) {
      acc[key] = filters[key]
    }
    return acc
  }, {})

  return [WIDGET_IDENTIFIER, filterMap]
}

export const buildPayload = ({
  filters,
  advancedFilterOptions
}) => {
  const keys = [
    ...Object.values(LOOKER_FILTER_KEYS),
    ...advancedFilterOptions.map((item) => item.filter),
    ...ADDITIONAL_FILTERS
  ]

  const filterMap = keys.reduce((acc, key) => {
    if (filters[key]) {
      acc[key] = filters[key]
    }
    return acc
  }, {})

  return {
    filters: filterMap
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

const geographicDistributionConfig = {
  "showTitle": true,
  "showLegends": false,
  "title": "Geographic distribution on",
  "optionSelection": true,
  "countrySelection": true,
  "countryKey": "Joveo Country",
  "stateKey": "Joveo State",
  "hcKey": "Hc Key",
  "viewMore": true,
  "showLegends": true,
  "width": 350,
  "height": 280,
  "options": [
      {
          "key": "Spend",
          "display": "Spend"
      },
      {
          "key": "Clicks",
          "display": "Clicks"
      },
      {
          "key": "Applies",
          "display": "Applies"
      },
      {
          "key": "Hires",
          "display": "Hires"
      }
  ]
}

export const GEOGRAPHIC_DISTRIBUTION_CONFIG_MAP = {
  buildFilterProps,
  buildPayload,
  buildQueryKey,
  identifierKey: WIDGET_IDENTIFIER,
  Component: GeographicDistributionWidget,
  downloadedFileName: "Geographic distribution",
  widgetConfig: geographicDistributionConfig
}
