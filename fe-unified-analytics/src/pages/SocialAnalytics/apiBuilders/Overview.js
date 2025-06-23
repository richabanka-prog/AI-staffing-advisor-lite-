import OverviewWidget from "../../../widgets/Programmatic/OverviewWidget";
import { LOOKER_FILTER_KEYS } from "../../../constants/AppConstants";

const ADDITIONAL_FILTERS = [
  { globalKey: "useOldNewTable", localKey: "useOldNewTable" }
]

const WIDGET_IDENTIFIER = "social_overview"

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

export const overviewConfig = {
   "showTitle": true,
   "title": "Overview",
   "prevCurrentKey": "Prev Current",
   "parseDiffFromPrevious": true,
   "diffType": "normal",
   "metrics": [
       {
           "title": "Impressions",
           "metricKey": "Impressions",
           "icon": "eye-outlined",
           "diffKey": "Impressions Diff",
           "showDecimal": false
       },
       {
           "title": "Clicks",
           "metricKey": "Clicks",
           "icon": "clicks-outlined",
           "diffKey": "Clicks Diff",
           "showDecimal": false
       },
       {
           "title": "Conversions",
           "metricKey": "Conversions",
           "icon": "cpc-orange",
           "diffKey": "Conversions Diff",
           "showDecimal": false
       },
       {
           "title": "CTR",
           "metricKey": "CTR",
           "icon": "hires-blue",
           "diffKey": "CTR Diff",
           "showDecimal": false,
           "type": "percentage"
       },
   ]
}

export const OVERVIEW_CONFIG_MAP = {
  buildFilterProps,
  buildPayload,
  buildQueryKey,
  identifierKey: WIDGET_IDENTIFIER,
  Component: OverviewWidget,
  downloadedFileName: "Overview",
  config: overviewConfig
}