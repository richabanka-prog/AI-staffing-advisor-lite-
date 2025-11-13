import { COMMON_GLOBAL_FILTERS, LOOKER_FILTER_KEYS, PROGRAMMATIC_IDENTIFIERS } from "../../constants/AppConstants";

export const buildEmbedUrlParams = ({ filters, dashboardId }) => {
  if (!filters || !dashboardId) return null
  const keys = [
    ...PROGRAMMATIC_IDENTIFIERS.globalFilters,
    ...COMMON_GLOBAL_FILTERS.filter(item => item !== LOOKER_FILTER_KEYS.DASHBOARD_ID)
  ]
  const paramsToPass = keys.filter(item => !!filters[item]).reduce((acc, item) => ({ ...acc, [item]: filters[item] }), {})
  return {
    ...(!!Object.entries(paramsToPass || {}).length && { filters: new URLSearchParams(paramsToPass).toString() }),
    dashboardId,
    isCustomDashboard: true
  }
}