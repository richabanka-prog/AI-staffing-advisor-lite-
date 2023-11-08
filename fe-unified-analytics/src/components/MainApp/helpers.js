import { LOOKER_FILTER_KEYS, UNIFIED_ANALYTICS_ORIGIN } from "../../constants/AppConstants"
import {
  CAMPAIGN_PERFORMANCE_COLUMN_DEFAULTS,
  CAMPAIGN_PERFORMANCE_GLOBAL_FILTERS,
  CAMPAIGN_PERFORMANCE_VIEW,
  CAMPAIGN_REPORT_TITLE,
  CAMPAIGN_REPORT_TYPE,
  INIT_CAMPAIGN_FIELDS,
  INIT_JOB_PERFORMANCE_FIELDS,
  JOB_PERFORMANCE_COLUMN_DEFAULTS,
  JOB_PERFORMANCE_GLOBAL_FILTERS,
  JOB_PERFORMANCE_VIEW,
  JOB_SPONSORSHIP_REPORT_TITLE,
  UNIFIED_ANALYTICS_REPORT_MODEL
} from "../../constants/ReportsConstants";

const PAGE_TYPE = {
  AGENCY_SUMMARY: "AGENCY_SUMMARY",
  CLIENT_SUMMARY: "CLIENT_SUMMARY",
  CAMPAIGN_SUMMARY: "CAMPAIGN_SUMMARY",
  JOB_GROUP_SUMMARY: "JOB_GROUP_SUMMARY",
};

export const JOB_OPTIONS = [
  { id: 1, title: "View jobs", icon: "link" },
  { id: 2, title: "View job group insights", icon: "link" }
]

const CAMPAIGN_ADDITIONAL_FIELDS = ["entity_performance.currency"]
const JOB_ADDITIONAL_FIELDS = ["job_performance.currency", "job_performance.job_id"]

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
    UNIFIED_ANALYTICS_REPORT_MODEL[UNIFIED_ANALYTICS_ORIGIN.PRE_PROD];
  return model;
};

const parseColumnsForFields = (columns, type = CAMPAIGN_REPORT_TITLE) => {
  const dimensions = [...columns.dimensions].flatMap(item => item.options.map(opt => opt.key))
  const metrics = [...columns.metrics].map(item => item.key)
  const combined = [
    ...dimensions,
    ...metrics,
    ...((type === CAMPAIGN_REPORT_TITLE) ? CAMPAIGN_ADDITIONAL_FIELDS : JOB_ADDITIONAL_FIELDS)
  ]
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

export const parseLookerFiltersJob = (filters) => {
  const columns = {
    metrics: [...JOB_PERFORMANCE_COLUMN_DEFAULTS.metrics],
    dimensions: [...JOB_PERFORMANCE_COLUMN_DEFAULTS.dimensions]
  }
  if (!filters) return filters
  if (Object.keys(filters)[0].startsWith("entity_performance")) return null
  if (!columns?.dimensions?.length || !columns?.metrics?.length) return null
  const payload = {
    [LOOKER_FILTER_KEYS.AGENCY_ID]: filters?.[LOOKER_FILTER_KEYS.AGENCY_ID] || "",
    [LOOKER_FILTER_KEYS.CLIENT_ID]: filters?.[LOOKER_FILTER_KEYS.CLIENT_ID] || "",
    [LOOKER_FILTER_KEYS.CAMPAIGN_ID]: filters?.[LOOKER_FILTER_KEYS.CAMPAIGN_ID] || "",
    [LOOKER_FILTER_KEYS.JOB_GROUP_ID]: filters?.[LOOKER_FILTER_KEYS.JOB_GROUP_ID] || "",
    [LOOKER_FILTER_KEYS.DATE]: filters?.[LOOKER_FILTER_KEYS.DATE] || "this month",
    [LOOKER_FILTER_KEYS.CURRENCY_RATE]: filters?.[LOOKER_FILTER_KEYS.CURRENCY_RATE] || "",
    ...parseColumnsForFields(columns, JOB_SPONSORSHIP_REPORT_TITLE),
    ...parseColumnsForFilters(columns)
  }
  return payload
}

export const parseLookerFiltersCampaign = (filters) => {
  const columns = {
    metrics: [...CAMPAIGN_PERFORMANCE_COLUMN_DEFAULTS.metrics],
    dimensions: [...CAMPAIGN_PERFORMANCE_COLUMN_DEFAULTS.dimensions]
  }
  if (!filters) return filters
  if (Object.keys(filters)[0].startsWith("job_performance")) return null
  if (!columns?.dimensions?.length || !columns?.metrics?.length) return null
  const payload = {
    [LOOKER_FILTER_KEYS.AGENCY_ID]: filters?.[LOOKER_FILTER_KEYS.AGENCY_ID] || "",
    [LOOKER_FILTER_KEYS.CLIENT_ID]: filters?.[LOOKER_FILTER_KEYS.CLIENT_ID] || "",
    [LOOKER_FILTER_KEYS.CAMPAIGN_ID]: filters?.[LOOKER_FILTER_KEYS.CAMPAIGN_ID] || "",
    [LOOKER_FILTER_KEYS.JOB_GROUP_ID]: filters?.[LOOKER_FILTER_KEYS.JOB_GROUP_ID] || "",
    [LOOKER_FILTER_KEYS.DATE]: filters?.[LOOKER_FILTER_KEYS.DATE] || "this month",
    [LOOKER_FILTER_KEYS.CURRENCY_RATE]: filters?.[LOOKER_FILTER_KEYS.CURRENCY_RATE] || "",
    ...parseColumnsForFields(columns),
    ...parseColumnsForFilters(columns)
  }
  return payload
}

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
  "sorts": ["entity_performance.clicks desc", "entity_performance.spend_converted desc"],
  "column_limit": "100",
  "total": false,
  "row_total": null,
  "subtotals": null,
  "fields": [...INIT_CAMPAIGN_FIELDS],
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
  "limit": "100",
  "sorts": ["job_performance.clicks desc", "job_performance.spend_converted desc"],
  "column_limit": "100",
  "total": false,
  "row_total": null,
  "subtotals": null,
  "fields": [...INIT_JOB_PERFORMANCE_FIELDS],
  "cache": true
})

export const buildCampaignMetricsPayload = (filters) => ({
  "model": getModel(),
  "view": CAMPAIGN_PERFORMANCE_VIEW,
  "fields": [
    "entity_performance.conversion_type",
    "entity_performance.conversion"
  ],
  "pivots": null,
  "fill_fields": null,
  "filters": {
    [CAMPAIGN_PERFORMANCE_GLOBAL_FILTERS.AGENCY_ID]: filters?.[LOOKER_FILTER_KEYS.AGENCY_ID] || "",
    [CAMPAIGN_PERFORMANCE_GLOBAL_FILTERS.CLIENT_ID]: filters?.[LOOKER_FILTER_KEYS.CLIENT_ID] || "",
    [CAMPAIGN_PERFORMANCE_GLOBAL_FILTERS.CAMPAIGN_ID]: filters?.[LOOKER_FILTER_KEYS.CAMPAIGN_ID] || "",
    [CAMPAIGN_PERFORMANCE_GLOBAL_FILTERS.JOB_GROUP_ID]: filters?.[LOOKER_FILTER_KEYS.JOB_GROUP_ID] || "",
    [CAMPAIGN_PERFORMANCE_GLOBAL_FILTERS.DATE]: filters?.[LOOKER_FILTER_KEYS.DATE] || "this month",
    [CAMPAIGN_PERFORMANCE_GLOBAL_FILTERS.CURRENCY_RATE]: filters?.[LOOKER_FILTER_KEYS.CURRENCY_RATE] || "",
    "entity_performance.conversion_type": "{{ _user_attributes['conversion_type_filter'] }}"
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
    "job_performance.conversion_type",
    "job_performance.conversion"
  ],
  "pivots": null,
  "fill_fields": null,
  "filters": {
    [JOB_PERFORMANCE_GLOBAL_FILTERS.AGENCY_ID]: filters?.[LOOKER_FILTER_KEYS.AGENCY_ID] || "",
    [JOB_PERFORMANCE_GLOBAL_FILTERS.CLIENT_ID]: filters?.[LOOKER_FILTER_KEYS.CLIENT_ID] || "",
    [JOB_PERFORMANCE_GLOBAL_FILTERS.CAMPAIGN_ID]: filters?.[LOOKER_FILTER_KEYS.CAMPAIGN_ID] || "",
    [JOB_PERFORMANCE_GLOBAL_FILTERS.JOB_GROUP_ID]: filters?.[LOOKER_FILTER_KEYS.JOB_GROUP_ID] || "",
    [JOB_PERFORMANCE_GLOBAL_FILTERS.DATE]: filters?.[LOOKER_FILTER_KEYS.DATE] || "this month",
    [JOB_PERFORMANCE_GLOBAL_FILTERS.CURRENCY_RATE]: filters?.[LOOKER_FILTER_KEYS.CURRENCY_RATE] || "",
    "job_performance.conversion_type": "{{ _user_attributes['conversion_type_filter'] }}"
  },
  "sorts": [],
  "limit": "100",
  "column_limit": "100",
  "total": false,
  "row_total": null,
  "subtotals": null,
  "cache": true
})

export const getTokenExpirationTime = (token) => {
  if (!token) {
    return null;
  }

  const tokenParts = token.split(".");
  if (tokenParts.length !== 3) {
    return null;
  }

  const payload = JSON.parse(atob(tokenParts[1]));
  if (!payload.exp) {
    return null;
  }

  // Convert the expiration time from seconds to milliseconds
  const expirationTime = payload.exp * 1000;

  return new Date(expirationTime);
};
