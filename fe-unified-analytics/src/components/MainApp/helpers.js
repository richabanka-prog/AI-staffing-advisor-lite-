import { LOOKER_FILTER_KEYS, UNIFIED_ANALYTICS_ORIGIN } from "../../constants/AppConstants"
import {
  ALL_CAMPAIGN_FIELDS,
  ALL_JOB_FIELDS,
  CAMPAIGN_PERFORMANCE_GLOBAL_FILTERS,
  CAMPAIGN_PERFORMANCE_VIEW,
  INIT_JOB_FIELDS,
  JOB_PERFORMANCE_GLOBAL_FILTERS,
  JOB_PERFORMANCE_VIEW,
  UNIFIED_ANALYTICS_REPORT_MODEL
} from "../../constants/ReportsConstants";

const PAGE_TYPE = {
  AGENCY_SUMMARY: "AGENCY_SUMMARY",
  CLIENT_SUMMARY: "CLIENT_SUMMARY",
  CAMPAIGN_SUMMARY: "CAMPAIGN_SUMMARY",
  JOB_GROUP_SUMMARY: "JOB_GROUP_SUMMARY",
};

export const getEntityCountPayload = (entityDataObj) => {
  const nonEmptyEntities = Object.keys(entityDataObj).filter(
    (entityKey) => entityDataObj[entityKey] !== ""
  );

  const entityPayload = {
    filters: nonEmptyEntities.map((entityKey) => ({
      operator: "IN",
      field: entityKey,
      values: entityDataObj[entityKey].split(","),
    })),
    projectionFields: [],
  };
  return entityPayload;
};

export const getPageType = ({ clientId, campaignId, jobGroupId }) => {
  if (!!jobGroupId) {
    return PAGE_TYPE.JOB_GROUP_SUMMARY;
  }
  if (!!campaignId) {
    return PAGE_TYPE.CAMPAIGN_SUMMARY;
  }
  if (!!clientId) {
    return PAGE_TYPE.CLIENT_SUMMARY;
  }
  return PAGE_TYPE.AGENCY_SUMMARY;
};

export const getModel = () => {
  const model =
    UNIFIED_ANALYTICS_REPORT_MODEL[window.location.origin] ||
    UNIFIED_ANALYTICS_REPORT_MODEL[UNIFIED_ANALYTICS_ORIGIN.STAGING];
  return model;
};

export const parseLookerFilters = (filters) => {
  if (!filters) return null
  const payload = {
    [LOOKER_FILTER_KEYS.AGENCY_ID]: filters?.[LOOKER_FILTER_KEYS.AGENCY_ID] || "",
    [LOOKER_FILTER_KEYS.CLIENT_ID]: filters?.[LOOKER_FILTER_KEYS.CLIENT_ID] || "",
    [LOOKER_FILTER_KEYS.CAMPAIGN_ID]: filters?.[LOOKER_FILTER_KEYS.CAMPAIGN_ID] || "",
    [LOOKER_FILTER_KEYS.JOB_GROUP_ID]: filters?.[LOOKER_FILTER_KEYS.JOB_GROUP_ID] || "",
    [LOOKER_FILTER_KEYS.DATE]: filters?.[LOOKER_FILTER_KEYS.DATE] || "this month",
    [LOOKER_FILTER_KEYS.CURRENCY_RATE]: filters?.[LOOKER_FILTER_KEYS.CURRENCY_RATE] || "",
  }
  return payload
}

export const buildCampaignPerformancePayload = (filters) => ({
  "model": getModel(),
  "view": CAMPAIGN_PERFORMANCE_VIEW,
  "pivots": null,
  "filters": {
    [CAMPAIGN_PERFORMANCE_GLOBAL_FILTERS.AGENCY_ID]: filters?.[LOOKER_FILTER_KEYS.AGENCY_ID] || "",
    [CAMPAIGN_PERFORMANCE_GLOBAL_FILTERS.CLIENT_ID]: filters?.[LOOKER_FILTER_KEYS.CLIENT_ID] || "",
    [CAMPAIGN_PERFORMANCE_GLOBAL_FILTERS.CAMPAIGN_ID]: filters?.[LOOKER_FILTER_KEYS.CAMPAIGN_ID] || "",
    [CAMPAIGN_PERFORMANCE_GLOBAL_FILTERS.JOB_GROUP_ID]: filters?.[LOOKER_FILTER_KEYS.JOB_GROUP_ID] || "",
    [CAMPAIGN_PERFORMANCE_GLOBAL_FILTERS.CURRENCY_RATE]: filters?.[LOOKER_FILTER_KEYS.CURRENCY_RATE] || "",
    [CAMPAIGN_PERFORMANCE_GLOBAL_FILTERS.DATE]: filters?.[LOOKER_FILTER_KEYS.DATE] || "this month",
  },
  "fill_fields": null,
  "limit": "100",
  "column_limit": "100",
  "total": false,
  "row_total": null,
  "subtotals": null,
  "fields": [...ALL_CAMPAIGN_FIELDS],
  "cache": true
})

export const buildJobPerformancePayload = (filters) => ({
  "model": getModel(),
  "view": JOB_PERFORMANCE_VIEW,
  "pivots": null,
  "filters": {
    [JOB_PERFORMANCE_GLOBAL_FILTERS.AGENCY_ID]: filters?.[LOOKER_FILTER_KEYS.AGENCY_ID] || "",
    [JOB_PERFORMANCE_GLOBAL_FILTERS.CLIENT_ID]: filters?.[LOOKER_FILTER_KEYS.CLIENT_ID] || "",
    [JOB_PERFORMANCE_GLOBAL_FILTERS.CAMPAIGN_ID]: filters?.[LOOKER_FILTER_KEYS.CAMPAIGN_ID] || "",
    [JOB_PERFORMANCE_GLOBAL_FILTERS.JOB_GROUP_ID]: filters?.[LOOKER_FILTER_KEYS.JOB_GROUP_ID] || "",
    [JOB_PERFORMANCE_GLOBAL_FILTERS.CURRENCY_RATE]: filters?.[LOOKER_FILTER_KEYS.CURRENCY_RATE] || "",
    [JOB_PERFORMANCE_GLOBAL_FILTERS.DATE]: filters?.[LOOKER_FILTER_KEYS.DATE] || "this month",
  },
  "fill_fields": null,
  "limit": "50",
  "column_limit": "100",
  "total": false,
  "row_total": null,
  "subtotals": null,
  "fields": [...INIT_JOB_FIELDS],
  "cache": true
})

export const buildCampaignMetricsPayload = (filters) => ({
  "model": getModel(),
  "view": CAMPAIGN_PERFORMANCE_VIEW,
  "fields": [
    "entity_performance.conversion_type"
  ],
  "pivots": null,
  "fill_fields": null,
  "filters": {
    [LOOKER_FILTER_KEYS.AGENCY_ID]: filters?.[LOOKER_FILTER_KEYS.AGENCY_ID] || "",
    [LOOKER_FILTER_KEYS.CLIENT_ID]: filters?.[LOOKER_FILTER_KEYS.CLIENT_ID] || "",
    [LOOKER_FILTER_KEYS.CAMPAIGN_ID]: filters?.[LOOKER_FILTER_KEYS.CAMPAIGN_ID] || "",
    [LOOKER_FILTER_KEYS.JOB_GROUP_ID]: filters?.[LOOKER_FILTER_KEYS.JOB_GROUP_ID] || "",
    [LOOKER_FILTER_KEYS.DATE]: filters?.[LOOKER_FILTER_KEYS.DATE] || "this month",
    [LOOKER_FILTER_KEYS.CURRENCY_RATE]: filters?.[LOOKER_FILTER_KEYS.CURRENCY_RATE] || "",
    // "entity_performance.conversion_type": "{{ _user_attributes['\''conversion_type_filter'\''] }}"
  },
  "sorts": [],
  "limit": "100",
  "column_limit": "100",
  "total": false,
  "row_total": null,
  "subtotals": null,
  "cache": true
})

export const buildJobMetricsPayload = (filters) => ({
  "model": getModel(),
  "view": JOB_PERFORMANCE_VIEW,
  "fields": [
    "job_performance.conversion_type"
  ],
  "pivots": null,
  "fill_fields": null,
  "filters": {
    [LOOKER_FILTER_KEYS.AGENCY_ID]: filters?.[LOOKER_FILTER_KEYS.AGENCY_ID] || "",
    [LOOKER_FILTER_KEYS.CLIENT_ID]: filters?.[LOOKER_FILTER_KEYS.CLIENT_ID] || "",
    [LOOKER_FILTER_KEYS.CAMPAIGN_ID]: filters?.[LOOKER_FILTER_KEYS.CAMPAIGN_ID] || "",
    [LOOKER_FILTER_KEYS.JOB_GROUP_ID]: filters?.[LOOKER_FILTER_KEYS.JOB_GROUP_ID] || "",
    [LOOKER_FILTER_KEYS.DATE]: filters?.[LOOKER_FILTER_KEYS.DATE] || "this month",
    [LOOKER_FILTER_KEYS.CURRENCY_RATE]: filters?.[LOOKER_FILTER_KEYS.CURRENCY_RATE] || "",
    // "entity_performance.conversion_type": "{{ _user_attributes['\''conversion_type_filter'\''] }}"
  },
  "sorts": [],
  "limit": "100",
  "column_limit": "100",
  "total": false,
  "row_total": null,
  "subtotals": null,
  "cache": true
})