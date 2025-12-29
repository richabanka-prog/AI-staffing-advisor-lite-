import { LOOKER_FILTER_KEYS } from "../../../constants/AppConstants"

const EXCLUDED_FILTERS = [
  LOOKER_FILTER_KEYS.DASHBOARD_ID,
  LOOKER_FILTER_KEYS.FILTER_ID,
  LOOKER_FILTER_KEYS.CUSTOM_DASHBOARD,
  LOOKER_FILTER_KEYS.DATE
]

export const buildSchedulePayloadForFilters = ({ filters, advancedFilterOptions = [], date }) => {
  const keys = [
    ...Object.values(LOOKER_FILTER_KEYS),
    ...advancedFilterOptions?.map((item) => item.filter),
  ]
    .filter(item => !EXCLUDED_FILTERS.includes(item))

  const filterMap = keys.reduce((acc, key) => {
    if (filters[key]) {
      acc[key] = filters[key]
    }
    return acc
  }, {})
  filterMap["date"] = date
  filterMap[LOOKER_FILTER_KEYS.DATE_PROJECTED_SPEND] = date

  return filterMap
}