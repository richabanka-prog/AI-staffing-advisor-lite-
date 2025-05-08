import PeriodOverPeriodWidget from "../../../widgets/Programmatic/PeriodOverPeriodWidget";
import { LOOKER_FILTER_KEYS } from "../../AppConstants";

const ADDITIONAL_FILTERS = [
  "periodSelection",
  "datePeriod",
  "useOldNewTable"
]

const WIDGET_IDENTIFIER = "period_over_period_comparison"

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

  return ["periodOverPeriod", filterMap]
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

export const PERIOD_OVER_PERIOD_CONFIG_MAP = {
  processWidgetData,
  buildPayload,
  buildQueryKey,
  identifierKey: WIDGET_IDENTIFIER,
  Component: PeriodOverPeriodWidget
}
