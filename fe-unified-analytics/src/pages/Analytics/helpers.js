import { LOOKER_FILTER_KEYS } from "../../constants/AppConstants"

export const getAdvancedFiltersFromFilters = (filterId, views) => {
  if (!filterId || !views?.length) return []
  const currentView = views.find(item => item.filterId === filterId)
  if (!!currentView) {
    const filtersInView = currentView.value.split("&").reduce((acc, item) => {
      const [key, value] = item.split("=")
      return {
        ...acc,
        [key]: value
      }
    }, {})
    const globalFilters = Object.values(LOOKER_FILTER_KEYS)
    const advancedFilters = Object.keys(filtersInView).filter(item => !globalFilters.includes(item)).map(item => ({ [item]: filtersInView[item] }))
    return advancedFilters
  }
  return []
}
