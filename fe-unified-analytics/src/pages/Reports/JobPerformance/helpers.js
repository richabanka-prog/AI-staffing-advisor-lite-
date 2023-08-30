
import { LOOKER_FILTER_KEYS, UNIFIED_ANALYTICS_ORIGIN } from '../../../constants/AppConstants';
import {
  ALL_JOB_FIELDS,
  JOB_PERFORMANCE_REPORT_ADVANCED_FILTERS,
  JOB_PERFORMANCE_GLOBAL_FILTERS,
  UNIFIED_ANALYTICS_REPORT_MODEL,
  JOB_PERFORMANCE_VIEW
} from "../../../constants/ReportsConstants"

const CUSTOM_CONV_FILTER_PREFIX = "job_performance.custom_conv"
const CUSTOM_CONV_FIELD_PREFIX = "job_performance.custom_conversion"
const TTH_FILTER_PREFIX = "job_performance.tth"
const TTH_FIELD_PREFIX = "job_performance.tth_"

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
  JOB_PERFORMANCE_REPORT_ADVANCED_FILTERS.forEach(item => {
    if (!!filters[item.filter]) {
      payload[item.filter] = filters[item.filter]
    }
  })
  return payload
}

export const parseLookerFilters = (filters, metrics) => ({
  [LOOKER_FILTER_KEYS.AGENCY_ID]: filters?.[JOB_PERFORMANCE_GLOBAL_FILTERS.AGENCY_ID] || "",
  [LOOKER_FILTER_KEYS.CLIENT_ID]: filters?.[JOB_PERFORMANCE_GLOBAL_FILTERS.CLIENT_ID] || "",
  [LOOKER_FILTER_KEYS.CAMPAIGN_ID]: filters?.[JOB_PERFORMANCE_GLOBAL_FILTERS.CAMPAIGN_ID] || "",
  [LOOKER_FILTER_KEYS.JOB_GROUP_ID]: filters?.[JOB_PERFORMANCE_GLOBAL_FILTERS.JOB_GROUP_ID] || "",
  [LOOKER_FILTER_KEYS.CURRENCY_RATE]: filters?.[JOB_PERFORMANCE_GLOBAL_FILTERS.CURRENCY_RATE] || "",
  [LOOKER_FILTER_KEYS.DATE]: filters?.[JOB_PERFORMANCE_GLOBAL_FILTERS.DATE] || "this month",
  // advanced filters
  ...parseAdvancedFilters(filters),
  ...parseMetrics(metrics)
})

export const buildPayload = (filters, metrics) => {
  const customFilters = parseMetrics(metrics)
  const advancedFilters = parseAdvancedFilters(filters)
  console.log("metrics in campaign", metrics)

  console.log("metrics in campaign custom", customFilters)
  const payload = {
    "model": getModel(),
    "view": JOB_PERFORMANCE_VIEW,
    "pivots": null,
    "filters": {
      [JOB_PERFORMANCE_GLOBAL_FILTERS.AGENCY_ID]: filters?.[JOB_PERFORMANCE_GLOBAL_FILTERS.AGENCY_ID] || "",
      [JOB_PERFORMANCE_GLOBAL_FILTERS.CLIENT_ID]: filters?.[JOB_PERFORMANCE_GLOBAL_FILTERS.CLIENT_ID] || "",
      [JOB_PERFORMANCE_GLOBAL_FILTERS.CAMPAIGN_ID]: filters?.[JOB_PERFORMANCE_GLOBAL_FILTERS.CAMPAIGN_ID] || "",
      [JOB_PERFORMANCE_GLOBAL_FILTERS.JOB_GROUP_ID]: filters?.[JOB_PERFORMANCE_GLOBAL_FILTERS.JOB_GROUP_ID] || "",
      [JOB_PERFORMANCE_GLOBAL_FILTERS.CURRENCY_RATE]: filters?.[JOB_PERFORMANCE_GLOBAL_FILTERS.CURRENCY_RATE] || "",
      [JOB_PERFORMANCE_GLOBAL_FILTERS.DATE]: filters?.[JOB_PERFORMANCE_GLOBAL_FILTERS.DATE] || "this month",
      ...(!!Object.entries(advancedFilters).length && { ...advancedFilters }),
      ...(!!Object.entries(customFilters).length && { ...customFilters }),
    },
    "fill_fields": null,
    "limit": "100",
    "column_limit": "100",
    "total": false,
    "row_total": null,
    "subtotals": null,
    "fields": [...ALL_JOB_FIELDS],
    "cache": true
  }
  return payload
}