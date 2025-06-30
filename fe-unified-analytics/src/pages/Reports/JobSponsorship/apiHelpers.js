import { LOOKER_FILTER_KEYS } from "../../../constants/AppConstants"
import { JOB_SPONSORSHIP_REPORT_TITLE, REPORTS_CONFIG_MAP } from "../../../constants/ReportsConstants"
import { parseColumnsForFields } from "../apiHelpers"

const REPORT_API_IDENTIFIER = "job_sponsorship_pre_prod"

const ADDITIONAL_FILTERS = [
  { globalKey: "useOldNewTable", localKey: "useOldNewTable" }
]

const buildQueryKey = ({
  advancedFilters,
  filters,
  columns
}) => {
  const keys = [
    ...Object.values(LOOKER_FILTER_KEYS),
    ...advancedFilters.map((item) => item.filter),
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

  return [REPORT_API_IDENTIFIER, filterMap, columns]
}

const buildPayload = ({
  filters,
  advancedFilters,
  columns
}) => {
  const keys = [
    ...Object.values(LOOKER_FILTER_KEYS),
    ...advancedFilters.map((item) => item.filter),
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

  const fields = parseColumnsForFields(columns, REPORTS_CONFIG_MAP[JOB_SPONSORSHIP_REPORT_TITLE].ADDITIONAL_FIELDS_IN_API)

  return {
    filters: filterMap,
    fields
  }
}

export const buildApi = ({
  filters,
  columns,
  advancedFilters,
}) => {
  const doesFiltersExist = Object.entries(filters || {})?.length
  const doesColumnsExist = columns?.dimensions?.length && columns?.metrics?.length
  if (!doesFiltersExist || !doesColumnsExist) {
    return {
      queryKey: null,
      payload: null,
    }
  }
  const { dashboardId, filterId, ...filtersWithoutDb } = filters

  const payload = buildPayload({ filters: filtersWithoutDb, advancedFilters, columns })
  const queryKey = buildQueryKey({ filters: filtersWithoutDb, advancedFilters, columns })

  return {
    queryKey,
    apiIdentifier: REPORT_API_IDENTIFIER,
    enabled: true,
    payload
  }
}

export const JOB_SPONSORSHIP_API_CONFIG = {
  buildApi,
  buildPayload,
  REPORT_API_IDENTIFIER,
}



