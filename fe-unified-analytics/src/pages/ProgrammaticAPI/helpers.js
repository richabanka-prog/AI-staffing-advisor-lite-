import { LOOKER_FILTER_KEYS } from "../../constants/AppConstants"
import { addOneDayToDate } from "../../utils/dateHelpers"
import {
  OVERVIEW_CONFIG_MAP,
  SPEND_ANALYSIS_CONFIG_MAP,
  HIRING_FUNNEL_CONFIG_MAP,
  COMPARISON_CONFIG_MAP,
  TIME_DISTRIBUTION_CONFIG_MAP,
  GEOGRAPHIC_DISTRIBUTION_CONFIG_MAP,
  SOURCE_WISE_CONFIG_MAP,
  PUBLISHER_CONFIG_MAP,
  PERIOD_OVER_PERIOD_CONFIG_MAP,
  JOB_QUALITY_CONFIG_MAP,
  JOB_COMPENSATION_CONFIG_MAP,
  PERFORMANCE_METRICS_CONFIG_MAP
} from "./apiBuilders"

export const WIDGETS_CONFIG_MAP = {
  [OVERVIEW_CONFIG_MAP.identifierKey]: OVERVIEW_CONFIG_MAP,
  [SPEND_ANALYSIS_CONFIG_MAP.identifierKey]: SPEND_ANALYSIS_CONFIG_MAP,
  [HIRING_FUNNEL_CONFIG_MAP.identifierKey]: HIRING_FUNNEL_CONFIG_MAP,
  [COMPARISON_CONFIG_MAP.identifierKey]: COMPARISON_CONFIG_MAP,
  [TIME_DISTRIBUTION_CONFIG_MAP.identifierKey]: TIME_DISTRIBUTION_CONFIG_MAP,
  [GEOGRAPHIC_DISTRIBUTION_CONFIG_MAP.identifierKey]: GEOGRAPHIC_DISTRIBUTION_CONFIG_MAP,
  [SOURCE_WISE_CONFIG_MAP.identifierKey]: SOURCE_WISE_CONFIG_MAP,
  [PUBLISHER_CONFIG_MAP.identifierKey]: PUBLISHER_CONFIG_MAP,
  [PERIOD_OVER_PERIOD_CONFIG_MAP.identifierKey]: PERIOD_OVER_PERIOD_CONFIG_MAP,
  [JOB_QUALITY_CONFIG_MAP.identifierKey]: JOB_QUALITY_CONFIG_MAP,
  [JOB_COMPENSATION_CONFIG_MAP.identifierKey]: JOB_COMPENSATION_CONFIG_MAP,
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
            config: JSON.parse(widget.widgetConfig || "{}")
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
  loadAll = false
}) => {
  const { dashboardId, filterId, ...filtersWithoutDb } = filters
  
  const modifiedFilters = Object.keys(filtersWithoutDb).reduce((acc, key) => {
    if (filtersWithoutDb[key]) {
      if (key === LOOKER_FILTER_KEYS.DATE_PROJECTED_SPEND || 
          key === LOOKER_FILTER_KEYS.DATE.toLowerCase() ||
          key === "date") {
        acc[key] = addOneDayToDate(filtersWithoutDb[key]);
      } else {
        acc[key] = filtersWithoutDb[key];
      }
    }
    return acc;
  }, {});

  const payload = Object.values(widgets).map((widget, index) => {
    const payload = widget?.buildPayload({ filters: modifiedFilters, advancedFilterOptions })
    const queryKey = widget?.buildQueryKey({ filters: modifiedFilters, advancedFilterOptions })
    const enabled = loadAll || index <= 5

    return {
      queryKey,
      payload,
      apiIdentifier: widget?.widgetId,
      enabled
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
