import EstimatedSalaryWidget from "../../../../widgets/MarketInsights/EstimatedSalaryDetails";
import { LOOKER_FILTER_KEYS } from "../../../../constants/AppConstants";

const ADDITIONAL_FILTERS = [
  { globalKey: "category", localKey: "category" },
  { globalKey: "location", localKey: "location" },
  { globalKey: "useOldNewTable", localKey: "useOldNewTable" }
]

const WIDGET_IDENTIFIER = "market_insights_estimated_salary_details"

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
  "title": "Estimated salary details",
  "currencyKey": "Currency",
  "lowSalaryKey": "Low (25% below median)",
  "medianSalaryKey": "Median Salary",
  "highSalaryKey": "High (25% above median)",
  "locationKey": "Talent Profile Label",
  "legends": [
    {
      "label": "Low (25% below median)",
      "color": "#CACDF0"
    },
    {
      "label": "Median",
      "color": "#929AE3"
    },
    {
      "label": "High (25% above median)",
      "color": "#717BDD"
    }
  ],
  "chartHeight": 250
}

export const ESTIMATED_SALARY_DETAILS_CONFIG_MAP = {
  buildFilterProps,
  buildPayload,
  buildQueryKey,
  identifierKey: WIDGET_IDENTIFIER,
  Component: EstimatedSalaryWidget,
  downloadedFileName: "Estimated Salary Details",
  config: CONFIG
}
