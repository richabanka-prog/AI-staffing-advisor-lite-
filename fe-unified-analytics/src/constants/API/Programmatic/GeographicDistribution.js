import GeographicDistributionWidget from "../../../widgets/Programmatic/GeographicDistributionWidget";
import { LOOKER_FILTER_KEYS } from "../../AppConstants";

const ADDITIONAL_FILTERS = [
  "useOldNewTable"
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

  return ["geographicDistribution", filterMap]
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

export const processWidgetData = (data, config) => {
  if (!data?.length || !config) return []
  return data
}

export const GEOGRAPHIC_DISTRIBUTION_CONFIG_MAP = {
  processWidgetData,
  buildPayload,
  buildQueryKey,
  identifierKey: WIDGET_IDENTIFIER,
  Component: GeographicDistributionWidget
}
