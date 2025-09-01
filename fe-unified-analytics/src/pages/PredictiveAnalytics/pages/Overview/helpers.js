import {
  OVERVIEW_CONFIG_MAP,
  TIME_PROBABILITY_CONFIG_MAP,
  TOP_HEALTH_CONFIG_MAP,
  INSIGHTS_RECOMMENDATIONS_CONFIG_MAP,
  JOB_HEALTH_DISTRIBUTION_CONFIG_MAP,
  REGION_HEALTH_DISTRIBUTION_CONFIG_MAP,
} from "./apiBuilders";

const WIDGET_LOCAL_FILTERS = {
  topEntityType: "client",
  jobHealthDimension: "client",
  jobHealthMetric: "time^_to^_fill",
  regionHealthDimension: "client",
  regionHealthMetric: "time^_to^_fill",
}

export const WIDGETS_CONFIG_MAP = {
  [OVERVIEW_CONFIG_MAP.identifierKey]: OVERVIEW_CONFIG_MAP,
  [TIME_PROBABILITY_CONFIG_MAP.identifierKey]: TIME_PROBABILITY_CONFIG_MAP,
  [TOP_HEALTH_CONFIG_MAP.identifierKey]: TOP_HEALTH_CONFIG_MAP,
  [INSIGHTS_RECOMMENDATIONS_CONFIG_MAP.identifierKey]: INSIGHTS_RECOMMENDATIONS_CONFIG_MAP,
  [JOB_HEALTH_DISTRIBUTION_CONFIG_MAP.identifierKey]: JOB_HEALTH_DISTRIBUTION_CONFIG_MAP,
  [REGION_HEALTH_DISTRIBUTION_CONFIG_MAP.identifierKey]: REGION_HEALTH_DISTRIBUTION_CONFIG_MAP,
}
export const getLocalFilters = () => {
  return {
    ...WIDGET_LOCAL_FILTERS,
  }
}

export const getOrderedWidgets = (widgets) => {
  if (!widgets?.length) return []
  const orderedWidgets = [
    ...new Set(widgets.map(widget => widget.widgetPosition.row))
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

          return {
            ...widget,
            ...WIDGETS_CONFIG_MAP[map],
            widgetId: widget.widgetId,
          }
        })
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
