import { LOOKER_FILTER_KEYS } from "../../constants/AppConstants";
import {
  CAMPAIGN_OVERVIEW_CONFIG_MAP,
  COMPARISON_CONFIG_MAP,
  COST_OVERVIEW_CONFIG_MAP,
  OVERVIEW_CONFIG_MAP,
  PERFORMANCE_CONFIG_MAP,
  GEOGRAPHICAL_DISTRIBUTION_CONFIG_MAP,
  PERFORMANCE_METRICS_CONFIG_MAP
} from "./apiBuilders"

export const WIDGET_LOCAL_FILTERS = {
  campaignOverviewBy: "Channel",
  compareBy: "Channel",
  performanceBy: "Channel",
  performancePeriod: "Daily",
  performanceBreakdownBy: "Channel"
}

export const parsePayloadFilters = (params) => {
  const payload = {
    [LOOKER_FILTER_KEYS.DATE]: params[LOOKER_FILTER_KEYS.DATE],
  };
  return payload;
};


export const WIDGETS_CONFIG_MAP = {
  [OVERVIEW_CONFIG_MAP.identifierKey]: OVERVIEW_CONFIG_MAP,
  [COST_OVERVIEW_CONFIG_MAP.identifierKey]: COST_OVERVIEW_CONFIG_MAP,
  [CAMPAIGN_OVERVIEW_CONFIG_MAP.identifierKey]: CAMPAIGN_OVERVIEW_CONFIG_MAP,
  [COMPARISON_CONFIG_MAP.identifierKey]: COMPARISON_CONFIG_MAP,
  [PERFORMANCE_CONFIG_MAP.identifierKey]: PERFORMANCE_CONFIG_MAP,
  [GEOGRAPHICAL_DISTRIBUTION_CONFIG_MAP.identifierKey]: GEOGRAPHICAL_DISTRIBUTION_CONFIG_MAP,
  [PERFORMANCE_METRICS_CONFIG_MAP.identifierKey]: PERFORMANCE_METRICS_CONFIG_MAP
}

export const getOrderedWidgets = (widgets) => {
  const orderedWidgets = [
    ...new Set(widgets.map(widget => widget.widgetPosition.row))
  ]
    .sort((a, b) => a - b)
    .map(row => {
      const columns = widgets
        .filter(widget => widget.widgetPosition.row === row)
        .map(widget => {
          const map = Object.keys(WIDGETS_CONFIG_MAP).find(key => widget.widgetId.startsWith(key))
          return {
            ...widget,
            ...WIDGETS_CONFIG_MAP[map],
            widgetId: widget.widgetId,
            // config: JSON.parse(widget.widgetConfig || "{}")
            // config: map?.config || {}
          }
        })
      return columns.sort((a, b) => a.widgetPosition.column - b.widgetPosition.column)
    })
  return orderedWidgets
}

export const buildPayload = ({
  filters,
  advancedFilterOptions,
  widgets = [],
  enabled = true,
  loadAll = false
}) => {
  const { dashboardId, filterId, ...filtersWithoutDb } = filters
  const payload = Object.values(widgets).map((widget, index) => {
    const payload = widget?.buildPayload({ filters: filtersWithoutDb, advancedFilterOptions })
    const queryKey = widget?.buildQueryKey({ filters: filtersWithoutDb, advancedFilterOptions })
    const enableApiCall = enabled && (loadAll || index <= 5)

    return {
      queryKey,
      payload,
      apiIdentifier: widget?.widgetId,
      enabled: enableApiCall
    }
  })

  return payload;
}

export const parseDownloadedFile = ({ response, format: fileFormat, name }) => {
  const href = window.URL.createObjectURL(response.data);
  const link = document.createElement('a');
  link.href = href;
  link.setAttribute('download', `${name}.${fileFormat}`)
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
}
