import GeographicDistributionWidget from "../../../../widgets/common/GeographicDistributionWidget";
import { LOOKER_FILTER_KEYS } from "../../../../constants/AppConstants";

const ADDITIONAL_FILTERS = [
  { globalKey: "useOldNewTable", localKey: "useOldNewTable" }
]

const WIDGET_IDENTIFIER = "cs_geographic"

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
  "title": "Geographic",
  "optionSelection": true,
  "countrySelection": true,
  "countryKey": "Event Country",
  "stateKey": "Event State",
  "hcKey": "Hc Key",
  "viewMore": false,
  "showLegends": true,
  "parseFromPrevious": true,
  "prevCurrentKey": "Prev Current",
  "progressBarColor": "#3F51B5",
  "showBanner": true,
  legendsTableColumns: [
    {
      "display": "State",
      "filterType": "normal",
      "key": "Event State",
      "type": "string",
      "columnWidth": "20%",
      "textAlign": "left"
    },
    {
      "display": "dynamicTitle",
      "filterType": "metricFilter",
      key: "key",
      "type": "number",
      "isProgressValue": true,
      "columnWidth": "50%",
      "textAlign": "right"
    },
    {
      "display": "Trend",
      "filterType": "metricFilter",
      "key": "Diff",
      "type": "diff",
      "diffType": "percentage",
      "columnWidth": "30%",
      "textAlign": "right"
    }
  ],
  // "legendsTableColumns": [
  //   {
  //     "display": "State",
  //     "filterType": "normal",
  //     "key": "Event State",
  //     "type": "string",
  //     "columnWidth": "20%",
  //     "textAlign": "left",
  //   },
  //   {
  //     "display": "Trend",
  //     "filterType": "metricFilter",
  //     "key": "Diff",
  //     "type": "diff",
  //     "diffType": "percentage",
  //     "columnWidth": "30%",
  //     "textAlign": "right",
  //   }
  // ],
  "options": [
    {
      "key": "Unique Visitors",
      "display": "Unique visitors",
      "diffKey": "Unique Visitors Diff",
    },
    {
      "key": "Total Visitors",
      "display": "Total visitors",
      "diffKey": "Total Visitors Diff",
    },
    {
      "key": "New Visitors",
      "display": "New visitors",
      "diffKey": "New Visitors Diff",
    },
    {
      "key": "Returning Visitors",
      "display": "Returning visitors",
      "diffKey": "Returning Visitors Diff",
    },
    {
      "key": "Total Conversions",
      "display": "Total conversions",
      "diffKey": "Total Conversions Diff",
    }
  ],
  "filterTargets": [
    {
      "globalKey": "defaultCountry",
      "localKey": "defaultCountry",
    }
  ],
  "chartHeight": 280
}

export const GEOGRAPHIC_DISTRIBUTION_CONFIG_MAP = {
  buildFilterProps,
  buildPayload,
  buildQueryKey,
  identifierKey: WIDGET_IDENTIFIER,
  Component: GeographicDistributionWidget,
  downloadedFileName: "Talent Geographic distribution",
  config: CONFIG
}