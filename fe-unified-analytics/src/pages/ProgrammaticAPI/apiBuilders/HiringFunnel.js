import HiringFunnelWidget from "../../../widgets/Programmatic/HiringFunnelWidget";
import { LOOKER_FILTER_KEYS } from "../../../constants/AppConstants";

const ADDITIONAL_FILTERS = [
  "useOldNewTable",
  "date"
]

const WIDGET_IDENTIFIER = "hiring_funnel"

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

  const isViewMoreDisabled = (() => {
    const clientId = filters[LOOKER_FILTER_KEYS.CLIENT_ID];
    if (!clientId) {
      return true
    }
    return false
  })()

  return { ...filterProps, isViewMoreDisabled }
}

export const HIRING_FUNNEL_CONFIG_MAP = {
  buildPayload,
  buildQueryKey,
  buildFilterProps,
  identifierKey: WIDGET_IDENTIFIER,
  Component: HiringFunnelWidget,
  downloadedFileName: "Hiring funnel"
}
