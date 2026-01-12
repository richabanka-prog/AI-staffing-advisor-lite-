import { GLOBAL_FILTER_KEYS } from "../../../constants/AppConstants"

const EXCLUDED_FILTERS = [
  GLOBAL_FILTER_KEYS.DASHBOARD_ID,
  GLOBAL_FILTER_KEYS.FILTER_ID,
  GLOBAL_FILTER_KEYS.DATE
]

export const buildSchedulePayloadForFilters = ({ filters, advancedFilterOptions = [], date }) => {
  const keys = [
    ...Object.values(GLOBAL_FILTER_KEYS),
    ...advancedFilterOptions?.map((item) => item.filter),
  ]
    .filter(item => !EXCLUDED_FILTERS.includes(item))

  const filterMap = keys.reduce((acc, key) => {
    if (filters[key]) {
      acc[key] = filters[key]
    }
    return acc
  }, {})
  filterMap[GLOBAL_FILTER_KEYS.DATE] = date
  filterMap[GLOBAL_FILTER_KEYS.DATE_PROJECTED_SPEND] = date

  return filterMap
}