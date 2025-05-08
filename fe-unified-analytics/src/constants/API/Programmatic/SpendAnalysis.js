import { LOOKER_FILTER_KEYS } from "../../AppConstants";
import SpendPredictionWidget from "../../../widgets/Programmatic/SpendPredictionWidget";

const ADDITIONAL_FILTERS = [
  "useOldNewTable"
]

const WIDGET_IDENTIFIER = "spend_analysis"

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

  return ["spendAnalysis", filterMap]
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
    filters: filterMap,
  }
}

export const processWidgetData = (data, config) => {
  if (!data?.length || !config) return []
  return data
}

export const SPEND_ANALYSIS_CONFIG_MAP = {
  processWidgetData,
  buildPayload,
  buildQueryKey,
  identifierKey: WIDGET_IDENTIFIER,
  Component: SpendPredictionWidget
}
