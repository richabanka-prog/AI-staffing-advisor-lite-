import JobCompensationWidget from "../../../widgets/Programmatic/JobCompensationWidget";
import { LOOKER_FILTER_KEYS } from "../../AppConstants";

const ADDITIONAL_FILTERS = [
  "useOldNewTable"
]

const WIDGET_IDENTIFIER = "job_compensation"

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

  return ["jobCompensation", filterMap]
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

export const JOB_COMPENSATION_CONFIG_MAP = {
  processWidgetData,
  buildPayload,
  buildQueryKey,
  identifierKey: WIDGET_IDENTIFIER,
  Component: JobCompensationWidget
}
