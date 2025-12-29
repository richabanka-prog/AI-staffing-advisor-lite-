import { COMMON_GLOBAL_FILTERS, CRM_IDENTIFIERS } from "../../constants/AppConstants";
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

const CRM_CAMPAIGNS_KEY = "Campaign"
const CRM_LOCATIONS_KEY = "Country"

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
    locations: JSON.stringify(processCampaignsAndLocations({ entityList: locations, key: CRM_LOCATIONS_KEY })),
    campaigns: JSON.stringify(processCampaignsAndLocations({ entityList: campaigns, key: CRM_CAMPAIGNS_KEY })),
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
  const productId = CRM_IDENTIFIERS.apiIdentifierKey
  const payload = Object.values(widgets).map((widget, index) => {
    const payload = widget?.buildPayload({ filters: filtersWithoutDb })
    const queryKey = widget?.buildQueryKey({ filters: filtersWithoutDb, suffix })

    return {
      queryKey,
      payload,
      apiIdentifier: widget?.widgetId,
      enabled,
      suffix,
      productId,
    }
  })

  return payload;
}

export const buildPayloadForDashboard = ({ filters }) => {
  if (!filters) return null
  let keys = [...COMMON_GLOBAL_FILTERS, ...CRM_IDENTIFIERS.globalFilters]
  const payload = keys.filter(item => !!filters?.[item]).reduce((acc, item) => ({ ...acc, [item]: filters[item] }), {})
  return { filters: payload }
}

export const processCampaignsAndLocations = ({ entityList, key }) => {
  if (!entityList?.length) return null
  const list = entityList.map(item => item?.[key] || "").filter(Boolean)
  return list;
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
