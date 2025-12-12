import { LOOKER_FILTER_KEYS } from "../../constants/AppConstants";
import {
  TALENT_POOL_CONFIG_MAP,
  BREAKDOWN_BY_CONFIG_MAP,
  GEOGRAPHIC_DISTRIBUTION_CONFIG_MAP,
  TALENT_POOL_QUALITY_CONFIG_MAP,
  TALENT_POOL_TREND_CONFIG_MAP,
  CONVERSION_SUMMARY_CONFIG_MAP,
  OUTREACH_TO_APPLY_CONFIG_MAP,
  APPLY_TO_HIRE_CONFIG_MAP,
  CAMPAIGN_BREAKDOWN_CONFIG_MAP,
} from "./apiBuilders"

const WIDGET_LOCAL_FILTERS = {
  campaigns: "",
  breakdownByMetric: "total^_candidates",
  talentPoolTrendMetric: "total^_candidates",
  campaignBreakdownSort: "All",
  location: "all",
  locations: ""
}

export const WIDGETS_CONFIG_MAP = {
  [TALENT_POOL_CONFIG_MAP.identifierKey]: TALENT_POOL_CONFIG_MAP,
  [BREAKDOWN_BY_CONFIG_MAP.identifierKey]: BREAKDOWN_BY_CONFIG_MAP,
  [GEOGRAPHIC_DISTRIBUTION_CONFIG_MAP.identifierKey]: GEOGRAPHIC_DISTRIBUTION_CONFIG_MAP,
  [TALENT_POOL_QUALITY_CONFIG_MAP.identifierKey]: TALENT_POOL_QUALITY_CONFIG_MAP,
  [TALENT_POOL_TREND_CONFIG_MAP.identifierKey]: TALENT_POOL_TREND_CONFIG_MAP,
  [CONVERSION_SUMMARY_CONFIG_MAP.identifierKey]: CONVERSION_SUMMARY_CONFIG_MAP,
  [OUTREACH_TO_APPLY_CONFIG_MAP.identifierKey]: OUTREACH_TO_APPLY_CONFIG_MAP,
  [APPLY_TO_HIRE_CONFIG_MAP.identifierKey]: APPLY_TO_HIRE_CONFIG_MAP,
  [CAMPAIGN_BREAKDOWN_CONFIG_MAP.identifierKey]: CAMPAIGN_BREAKDOWN_CONFIG_MAP,
}

export const getLocalFilters = ({ locations = [], campaigns = [] }) => {
  return {
    ...WIDGET_LOCAL_FILTERS,
    locations: JSON.stringify(locations),
    campaigns: JSON.stringify(campaigns),
  }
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
  const { dashboardId, filterId, ...filtersWithoutDb } = filters
  const payload = Object.values(widgets).map((widget, index) => {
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

export const parseDownloadedFile = ({ response, format: fileFormat, name }) => {
  const href = window.URL.createObjectURL(response.data);
  const link = document.createElement('a');
  link.href = href;
  link.setAttribute('download', `${name}.${fileFormat}`)
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
}

export const parsePayloadFilters = (params) => {
  const payload = {
    [LOOKER_FILTER_KEYS.DATE]: params[LOOKER_FILTER_KEYS.DATE],
  };
  return payload;
};
