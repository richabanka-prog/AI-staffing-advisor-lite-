import { LOOKER_FILTER_KEYS } from "../../constants/AppConstants"
import { JOB_PERFORMANCE_REPORT_TITLE, REPORTS_CONFIG_MAP } from "../../constants/ReportsConstants"
import { parseColumnsForFields, parseColumnsForFilters } from '../../pages/Reports/apiHelpers';

export const REPORT_API_IDENTIFIER = "job_performance"

const ADDITIONAL_FILTERS = [
  { globalKey: "useOldNewTable", localKey: "useOldNewTable" }
]

const CONVERSION_METRICS_API_IDENTIFIER = "conversion-type"

const buildQueryKey = ({
  advancedFilterOptions,
  filters,
  columns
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

  return [REPORT_API_IDENTIFIER, filterMap, columns]
}

const buildPayload = ({
  filters,
  advancedFilterOptions,
  columns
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

  const fields = parseColumnsForFields(columns, REPORTS_CONFIG_MAP[JOB_PERFORMANCE_REPORT_TITLE].ADDITIONAL_FIELDS_IN_API)
  const columnFilters = parseColumnsForFilters(columns)

  return {
    filters: { ...filterMap, ...columnFilters },
    fields
  }
}

export const buildApi = ({
  filters,
  columns,
  advancedFilterOptions,
  reportId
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

  const payload = buildPayload({ filters: filtersWithoutDb, advancedFilterOptions, columns })
  const queryKey = buildQueryKey({ filters: filtersWithoutDb, advancedFilterOptions, columns })

  return {
    queryKey,
    apiIdentifier: reportId,
    enabled: true,
    payload
  }
}

export const buildConversionMetricsPayload = ({ filters }) => {
  const doesFiltersExist = Object.keys(filters || {})?.length
  if (!doesFiltersExist || !filters?.[LOOKER_FILTER_KEYS.SUB_ACCOUNT_ID]) {
    return {
      queryKey: null,
      payload: null,
    }
  }
  const keys = [
    ...Object.values(LOOKER_FILTER_KEYS),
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

  const queryKey = [CONVERSION_METRICS_API_IDENTIFIER, { ...filterMap }]
  const payload = {
    filters: filterMap,
  }

  return {
    queryKey,
    apiIdentifier: CONVERSION_METRICS_API_IDENTIFIER,
    enabled: true,
    payload
  }
}
