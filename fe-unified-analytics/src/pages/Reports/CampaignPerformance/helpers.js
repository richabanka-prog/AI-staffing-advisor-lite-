import {
  LOOKER_FILTER_KEYS,
  UNIFIED_ANALYTICS_ORIGIN,
  PERFORMANCE_REPORT_ADVANCED_FILTERS,
} from "../../../constants/AppConstants"
import {
  CAMPAIGN_PERFORMANCE_GLOBAL_FILTERS,
  UNIFIED_ANALYTICS_REPORT_MODEL,
  CAMPAIGN_PERFORMANCE_VIEW,
} from "../../../constants/ReportsConstants"

const ADDITIONAL_FIELDS = ["entity_performance.currency"]

export const getModel = () => {
  const model =
    UNIFIED_ANALYTICS_REPORT_MODEL[window.location.origin] ||
    UNIFIED_ANALYTICS_REPORT_MODEL[UNIFIED_ANALYTICS_ORIGIN.STAGING];
  return model;
};

const parseAdvancedFilters = (filters) => {
  const payload = {}
  PERFORMANCE_REPORT_ADVANCED_FILTERS.forEach(item => {
    if (!!filters?.[item.filter]) {
      payload[item.filter] = filters[item.filter]
    }
  })
  return payload
}

const parseColumnsForFields = (columns) => {
  const dimensions = [...columns.dimensions].flatMap(item => item.options.map(opt => opt.key))
  const metrics = [...columns.metrics].map(item => item.key)
  const combined = [...dimensions, ...metrics, ...ADDITIONAL_FIELDS]
  return combined
}

const parseColumnsForFilters = (columns) => {
  const dimensions = [...columns.dimensions].flatMap(item => item.options.map(opt => ({ key: opt.name, filterKey: opt.filterKey }))).filter(item => !!item.filterKey)
  const metrics = [...columns.metrics].filter(item => !!item.filterKey).reduce((acc, item) => ({ ...acc, [item.filterKey]: item.name }), {})
  const filters = {
    ...metrics,
    ...dimensions.reduce((acc, item) => ({ ...acc, [item.filterKey]: item.key }), {})
  }
  return filters
}

export const parseLookerFilters = (filters, columns) => {
  if (!filters) return filters
  if (Object.keys(filters)[0].startsWith("job_performance")) return null
  if (Object.keys(filters)[0].startsWith("job_count_at_entity_level")) return null
  if (!columns?.dimensions?.length || !columns?.metrics?.length) return null
  const payload = {
    [LOOKER_FILTER_KEYS.AGENCY_ID]: filters?.[CAMPAIGN_PERFORMANCE_GLOBAL_FILTERS.AGENCY_ID] || "",
    [LOOKER_FILTER_KEYS.CLIENT_ID]: filters?.[CAMPAIGN_PERFORMANCE_GLOBAL_FILTERS.CLIENT_ID] || "",
    [LOOKER_FILTER_KEYS.CAMPAIGN_ID]: filters?.[CAMPAIGN_PERFORMANCE_GLOBAL_FILTERS.CAMPAIGN_ID] || "",
    [LOOKER_FILTER_KEYS.JOB_GROUP_ID]: filters?.[CAMPAIGN_PERFORMANCE_GLOBAL_FILTERS.JOB_GROUP_ID] || "",
    [LOOKER_FILTER_KEYS.DATE]: filters?.[CAMPAIGN_PERFORMANCE_GLOBAL_FILTERS.DATE] || "this month",
    [LOOKER_FILTER_KEYS.CURRENCY_RATE]: filters?.[CAMPAIGN_PERFORMANCE_GLOBAL_FILTERS.CURRENCY_RATE] || "",
    // advanced filters
    ...parseAdvancedFilters(filters),
    ...parseColumnsForFields(columns),
    ...parseColumnsForFilters(columns)
  }
  return payload
}

export const buildPayload = (filters, columns) => {
  if (!filters) return filters
  if (Object.keys(filters)[0].startsWith("job_performance")) return null
  if (!columns?.dimensions?.length || !columns?.metrics?.length) return null
  const advancedFilters = parseAdvancedFilters(filters)
  const fields = parseColumnsForFields(columns)
  const customFilters = parseColumnsForFilters(columns)

  const payload = {
    "model": getModel(),
    "view": CAMPAIGN_PERFORMANCE_VIEW,
    "pivots": null,
    "filters": {
      [CAMPAIGN_PERFORMANCE_GLOBAL_FILTERS.AGENCY_ID]: filters?.[CAMPAIGN_PERFORMANCE_GLOBAL_FILTERS.AGENCY_ID] || "",
      [CAMPAIGN_PERFORMANCE_GLOBAL_FILTERS.CLIENT_ID]: filters?.[CAMPAIGN_PERFORMANCE_GLOBAL_FILTERS.CLIENT_ID] || "",
      [CAMPAIGN_PERFORMANCE_GLOBAL_FILTERS.CAMPAIGN_ID]: filters?.[CAMPAIGN_PERFORMANCE_GLOBAL_FILTERS.CAMPAIGN_ID] || "",
      [CAMPAIGN_PERFORMANCE_GLOBAL_FILTERS.JOB_GROUP_ID]: filters?.[CAMPAIGN_PERFORMANCE_GLOBAL_FILTERS.JOB_GROUP_ID] || "",
      [CAMPAIGN_PERFORMANCE_GLOBAL_FILTERS.CURRENCY_RATE]: filters?.[CAMPAIGN_PERFORMANCE_GLOBAL_FILTERS.CURRENCY_RATE] || "",
      [CAMPAIGN_PERFORMANCE_GLOBAL_FILTERS.DATE]: filters?.[CAMPAIGN_PERFORMANCE_GLOBAL_FILTERS.DATE] || "this month",
      ...advancedFilters,
      ...customFilters,
    },
    "fill_fields": null,
    "limit": "100",
    "sorts": ["entity_performance.clicks desc", "entity_performance.spend_converted desc"],
    "column_limit": "100",
    "total": false,
    "row_total": null,
    "subtotals": null,
    "fields": fields,
    "cache": true
  }
  return payload
}