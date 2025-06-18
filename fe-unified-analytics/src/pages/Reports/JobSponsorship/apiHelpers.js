import { LOOKER_FILTER_KEYS } from "../../../constants/AppConstants"

const REPORT_API_IDENTIFIER = "job_sponsorship_stage"

const ADDITIONAL_FILTERS = [
  { globalKey: "useOldNewTable", localKey: "useOldNewTable" }
]

const buildQueryKey = ({ advancedFilters, filters }) => {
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

  return [REPORT_API_IDENTIFIER, filterMap]
}

const buildPayload = ({
  filters,
  advancedFilters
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

  return {
    filters: filterMap,
    "fields": [
      "clientName",
      "clicks",
      "applies"
    ],
    "sorts": ["applies desc"]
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

  const payload = buildPayload({ filters: filtersWithoutDb, advancedFilters })
  const queryKey = buildQueryKey({ filters: filtersWithoutDb, advancedFilters })

  return {
    queryKey,
    apiIdentifier: REPORT_API_IDENTIFIER,
    enabled: true,
    payload
  }
}


