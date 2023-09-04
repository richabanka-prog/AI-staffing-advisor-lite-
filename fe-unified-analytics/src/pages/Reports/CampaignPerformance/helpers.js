import { LOOKER_FILTER_KEYS, UNIFIED_ANALYTICS_ORIGIN } from "../../../constants/AppConstants"
import {
  CAMPAIGN_PERFORMANCE_GLOBAL_FILTERS,
  PERFORMANCE_REPORT_ADVANCED_FILTERS,
  ALL_CAMPAIGN_FIELDS,
  UNIFIED_ANALYTICS_REPORT_MODEL,
  CAMPAIGN_PERFORMANCE_VIEW
} from "../../../constants/ReportsConstants"

const CUSTOM_CONV_FILTER_PREFIX = "entity_performance.custom_conv"
const CUSTOM_CONV_FIELD_PREFIX = "entity_performance.custom_conversion"
const TTH_FILTER_PREFIX = "entity_performance.tth"
const TTH_FIELD_PREFIX = "entity_performance.tth_"

export const getModel = () => {
  const model =
    UNIFIED_ANALYTICS_REPORT_MODEL[window.location.origin] ||
    UNIFIED_ANALYTICS_REPORT_MODEL[UNIFIED_ANALYTICS_ORIGIN.STAGING];
  return model;
};

const parseMetrics = (metrics) => {
  const customFilters = {}
  metrics.forEach(metric => {
    if (metric.title === "Applies" || metric.title === "Hires") {
      const options = [...metric.options]
      if (metric.title === "Applies") {
        const customKeys = options.filter(opt => opt.key.startsWith(CUSTOM_CONV_FIELD_PREFIX))
        customKeys.forEach(key => {
          const count = key.key.split(CUSTOM_CONV_FIELD_PREFIX)[1]
          customFilters[`${CUSTOM_CONV_FILTER_PREFIX}${count}`] = key.name
        })
      }
      if (metric.title === "Hires") {
        const customKeys = options.filter(opt => opt.key.startsWith(TTH_FIELD_PREFIX))
        customKeys.forEach(key => {
          const count = key.key.split(TTH_FIELD_PREFIX)[1]
          customFilters[`${TTH_FILTER_PREFIX}${count}`] = key.name
        })
      }
    }
  })
  return customFilters
}

const parseAdvancedFilters = (filters) => {
  const payload = {}
  PERFORMANCE_REPORT_ADVANCED_FILTERS.forEach(item => {
    if (!!filters?.[item.filter]) {
      payload[item.filter] = filters[item.filter]
    }
  })
  return payload
}

export const parseLookerFilters = (filters, metrics) => {
  if (Object.keys(filters || {})[0]?.startsWith("job_performance")) return null
  if (!filters) return filters
  const payload = {
    [LOOKER_FILTER_KEYS.AGENCY_ID]: filters?.[CAMPAIGN_PERFORMANCE_GLOBAL_FILTERS.AGENCY_ID] || "",
    [LOOKER_FILTER_KEYS.CLIENT_ID]: filters?.[CAMPAIGN_PERFORMANCE_GLOBAL_FILTERS.CLIENT_ID] || "",
    [LOOKER_FILTER_KEYS.CAMPAIGN_ID]: filters?.[CAMPAIGN_PERFORMANCE_GLOBAL_FILTERS.CAMPAIGN_ID] || "",
    [LOOKER_FILTER_KEYS.JOB_GROUP_ID]: filters?.[CAMPAIGN_PERFORMANCE_GLOBAL_FILTERS.JOB_GROUP_ID] || "",
    [LOOKER_FILTER_KEYS.DATE]: filters?.[CAMPAIGN_PERFORMANCE_GLOBAL_FILTERS.DATE] || "this month",
    [LOOKER_FILTER_KEYS.CURRENCY_RATE]: filters?.[CAMPAIGN_PERFORMANCE_GLOBAL_FILTERS.CURRENCY_RATE] || "",
    // advanced filters
    ...parseAdvancedFilters(filters),
    ...parseMetrics(metrics)
  }
  return payload
}

export const buildPayload = (filters, metrics) => {
  const customFilters = parseMetrics(metrics)
  const advancedFilters = parseAdvancedFilters(filters)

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
      ...(!!Object.entries(advancedFilters).length && { ...advancedFilters }),
      ...(!!Object.entries(customFilters).length && { ...customFilters }),
    },
    "fill_fields": null,
    "limit": "100",
    "column_limit": "100",
    "total": false,
    "row_total": null,
    "subtotals": null,
    "fields": [...ALL_CAMPAIGN_FIELDS],
    "cache": true
  }
  return payload
}