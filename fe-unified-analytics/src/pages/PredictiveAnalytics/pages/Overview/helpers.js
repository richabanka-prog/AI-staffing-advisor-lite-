import {
  OVERVIEW_CONFIG_MAP,
  TIME_PROBABILITY_CONFIG_MAP,
  TOP_HEALTH_CONFIG_MAP,
  INSIGHTS_RECOMMENDATIONS_CONFIG_MAP,
  JOB_HEALTH_DISTRIBUTION_CONFIG_MAP,
  REGION_HEALTH_DISTRIBUTION_CONFIG_MAP,
  RECRUITER_CAPACITY_CONFIG_MAP,
  MANAGER_OVERVIEW_CONFIG_MAP,
  MANAGER_PERFORMANCE_OVERVIEW_CONFIG_MAP,
  MANAGER_ORDERS_OVERVIEW_CONFIG_MAP,
  MANAGER_RECRUITERS_PERFORMANCE_CONFIG_MAP,
  MANAGER_INSIGHTS_CONFIG_MAP,
  MANAGER_ORDER_BREAKDOWNS_CONFIG_MAP,
  MANAGER_REALLOCATION_RECOMMENDATIONS_CONFIG_MAP,
  MANAGER_HIRING_FUNNEL_CONFIG_MAP,
  MANAGER_REDEPLOYMENT_RADAR_CONFIG_MAP,
  MANAGER_ASSIGNMENT_END_TRACKER_CONFIG_MAP,
  RECRUITER_ORDERS_OVERVIEW_CONFIG_MAP,
  RECRUITER_PERFORMANCE_OVERVIEW_CONFIG_MAP,
  RECRUITER_OVERVIEW_CONFIG_MAP,
  RECRUITER_CLIENT_CATEGORY_CONFIG_MAP,
  RECRUITER_INSIGHTS_CONFIG_MAP,
  RECRUITER_HIRING_FUNNEL_CONFIG_MAP,
  RECRUITER_PRIORITY_ACTIONS_CONFIG_MAP,
} from "./apiBuilders";
import { MANAGER_DATA_CONFIG_MAP } from "./apiBuilders/ManagerBuilders/ManagerData";
import { RECRUITER_DATA_CONFIG_MAP } from "./apiBuilders/RecruiterBuilder/RecruiterData";

const WIDGET_LOCAL_FILTERS = {
  topEntityType: "client",
  jobHealthDimension: "client",
  jobHealthMetric: "risk",
  regionHealthDimension: "client",
  regionHealthMetric: "risk",
}

export const WIDGETS_CONFIG_MAP = {
  [OVERVIEW_CONFIG_MAP.identifierKey]: OVERVIEW_CONFIG_MAP,
  [TIME_PROBABILITY_CONFIG_MAP.identifierKey]: TIME_PROBABILITY_CONFIG_MAP,
  [TOP_HEALTH_CONFIG_MAP.identifierKey]: TOP_HEALTH_CONFIG_MAP,
  [INSIGHTS_RECOMMENDATIONS_CONFIG_MAP.identifierKey]: INSIGHTS_RECOMMENDATIONS_CONFIG_MAP,
  [JOB_HEALTH_DISTRIBUTION_CONFIG_MAP.identifierKey]: JOB_HEALTH_DISTRIBUTION_CONFIG_MAP,
  [REGION_HEALTH_DISTRIBUTION_CONFIG_MAP.identifierKey]: REGION_HEALTH_DISTRIBUTION_CONFIG_MAP,
  [RECRUITER_CAPACITY_CONFIG_MAP.identifierKey]: RECRUITER_CAPACITY_CONFIG_MAP,
  
  // Manager View widgets
  [MANAGER_OVERVIEW_CONFIG_MAP.identifierKey]: MANAGER_OVERVIEW_CONFIG_MAP,
  [MANAGER_ORDERS_OVERVIEW_CONFIG_MAP.identifierKey]: MANAGER_ORDERS_OVERVIEW_CONFIG_MAP,
  [MANAGER_PERFORMANCE_OVERVIEW_CONFIG_MAP.identifierKey]: MANAGER_PERFORMANCE_OVERVIEW_CONFIG_MAP,
  [MANAGER_RECRUITERS_PERFORMANCE_CONFIG_MAP.identifierKey]: MANAGER_RECRUITERS_PERFORMANCE_CONFIG_MAP,
  [MANAGER_INSIGHTS_CONFIG_MAP.identifierKey]: MANAGER_INSIGHTS_CONFIG_MAP,
  [MANAGER_ORDER_BREAKDOWNS_CONFIG_MAP.identifierKey]: MANAGER_ORDER_BREAKDOWNS_CONFIG_MAP,
  [MANAGER_REALLOCATION_RECOMMENDATIONS_CONFIG_MAP.identifierKey]: MANAGER_REALLOCATION_RECOMMENDATIONS_CONFIG_MAP,
  [MANAGER_HIRING_FUNNEL_CONFIG_MAP.identifierKey]: MANAGER_HIRING_FUNNEL_CONFIG_MAP,
  [MANAGER_REDEPLOYMENT_RADAR_CONFIG_MAP.identifierKey]: MANAGER_REDEPLOYMENT_RADAR_CONFIG_MAP,
  [MANAGER_ASSIGNMENT_END_TRACKER_CONFIG_MAP.identifierKey]: MANAGER_ASSIGNMENT_END_TRACKER_CONFIG_MAP,

  // Recruiter View widgets
  [RECRUITER_ORDERS_OVERVIEW_CONFIG_MAP.identifierKey]: RECRUITER_ORDERS_OVERVIEW_CONFIG_MAP,
  [RECRUITER_PERFORMANCE_OVERVIEW_CONFIG_MAP.identifierKey]: RECRUITER_PERFORMANCE_OVERVIEW_CONFIG_MAP,
  [RECRUITER_OVERVIEW_CONFIG_MAP.identifierKey]: RECRUITER_OVERVIEW_CONFIG_MAP,
  [RECRUITER_CLIENT_CATEGORY_CONFIG_MAP.identifierKey]: RECRUITER_CLIENT_CATEGORY_CONFIG_MAP,
  [RECRUITER_INSIGHTS_CONFIG_MAP.identifierKey]: RECRUITER_INSIGHTS_CONFIG_MAP,
  [RECRUITER_HIRING_FUNNEL_CONFIG_MAP.identifierKey]: RECRUITER_HIRING_FUNNEL_CONFIG_MAP,
  [RECRUITER_PRIORITY_ACTIONS_CONFIG_MAP.identifierKey]: RECRUITER_PRIORITY_ACTIONS_CONFIG_MAP,


  // Manager and Recruiter Data
  [MANAGER_DATA_CONFIG_MAP.identifierKey]: MANAGER_DATA_CONFIG_MAP,
  [RECRUITER_DATA_CONFIG_MAP.identifierKey]: RECRUITER_DATA_CONFIG_MAP,
}
export const getLocalFilters = () => {
  return {
    ...WIDGET_LOCAL_FILTERS,
  }
}

export const getOrderedWidgets = (widgets) => {
  if (!widgets?.length) return []
  const filtered = widgets
    .filter(widget => {
      const map = Object.keys(WIDGETS_CONFIG_MAP).find(key => widget.widgetId.startsWith(key))
      return !!map
    })
  const orderedWidgets = [
    ...new Set(filtered.map(widget => widget.widgetPosition.row))
  ]
    .sort((a, b) => a - b)
    .map(row => {
      const columns = widgets
        .filter(widget => widget.widgetPosition.row === row)
        // .filter(widget => {
        //   if (widget.widgetId.startsWith(JOB_HEALTH_DISTRIBUTION_CONFIG_MAP.identifierKey)) return type === "job"
        //   if (widget.widgetId.startsWith(REGION_HEALTH_DISTRIBUTION_CONFIG_MAP.identifierKey)) return type === "region"
        //   return true
        // })
        .map(widget => {
          const map = Object.keys(WIDGETS_CONFIG_MAP).find(key => widget.widgetId.startsWith(key))
          
          // Only include widgets that have a matching config
          if (!map || !WIDGETS_CONFIG_MAP[map]) {
            return null
          }

          return {
            ...widget,
            ...WIDGETS_CONFIG_MAP[map],
            widgetId: widget.widgetId,
          }
        })
        .filter(widget => widget !== null)
      return columns.sort((a, b) => a.widgetPosition.column - b.widgetPosition.column)
    })
  return orderedWidgets
}

export const buildPayload = ({
  filters,
  widgets = [],
  enabled = true,
  suffix = ""
}) => {
  if (!widgets?.length) return []
  const { dashboardId, filterId, ...filtersWithoutDb } = filters
  const payload = Object.values(widgets).map((widget) => {
    const payload = widget?.buildPayload({ filters: filtersWithoutDb })
    const queryKey = widget?.buildQueryKey({ filters: filtersWithoutDb, suffix })

    return {
      queryKey,
      payload,
      apiIdentifier: widget?.widgetId,
      enabled,
      suffix
    }
  })

  return payload;
}
