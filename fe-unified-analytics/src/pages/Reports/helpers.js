import { LOOKER_FILTER_KEYS, UNIFIED_ANALYTICS_ORIGIN } from "../../constants/AppConstants";
import {
  CAMPAIGN_PERFORMANCE_METRIC_GROUPS,
  JOB_PERFORMANCE_METRIC_GROUPS,
  UNIFIED_ANALYTICS_REPORT_MODEL,
  CAMPAIGN_PERFORMANCE_GLOBAL_FILTERS,
  JOB_PERFORMANCE_GLOBAL_FILTERS,
  CAMPAIGN_PERFORMANCE_VIEW,
  JOB_PERFORMANCE_VIEW
} from "../../constants/ReportsConstants"
import { buildPayload as buildCampaignPayload } from "./CampaignPerformance/helpers";
import { buildPayload as buildJobPayload } from "./JobPerformance/helpers";

const FIELDS_TO_REMOVE = ["Apply", "Apply Start", "Click", "Hire", "CUSTOM_CONVERSION_1", "CUSTOM_CONVERSION_2", "APPLY_START", "APPLY"]
const TTH_FIELD_PREFIX_CAMPAIGN = "entity_performance.tth_"
const TTH_FIELD_PREFIX_JOB = "job_performance.tth_"

const TTH_FILTER_PREFIX_CAMPAIGN = "entity_performance.tth"
const TTH_FILTER_PREFIX_JOB = "job_performance.tth"

const CUSTON_CONV_FIELD_PREFIX_CAMPAIGN = "entity_performance.custom_conversion"
const CUSTON_CONV_FIELD_PREFIX_JOB = "job_performance.custom_conversion"

const CUSTON_CONV_FILTER_PREFIX_CAMPAIGN = "entity_performance.custom_conv"
const CUSTON_CONV_FILTER_PREFIX_JOB = "job_performance.custom_conv"

export const getModel = () => {
  const model =
    UNIFIED_ANALYTICS_REPORT_MODEL[window.location.origin] ||
    UNIFIED_ANALYTICS_REPORT_MODEL[UNIFIED_ANALYTICS_ORIGIN.STAGING];
  return model;
};

export const parseMetrics = (metrics, key, type = "campaign") => {
  const METRIC_GROUP = type === "campaign" ? CAMPAIGN_PERFORMANCE_METRIC_GROUPS : JOB_PERFORMANCE_METRIC_GROUPS
  const init = [...METRIC_GROUP].map(item => ({ ...item, options: item.options.map(opt => ({ ...opt, id: JSON.stringify(opt) })) }))
  if (!metrics?.length) return init
  const keys = metrics
    .filter(item => Boolean(item[key]))
    .filter(item => !FIELDS_TO_REMOVE.includes(item[key]))
    .map((item, i) => ({ id: JSON.stringify(item), name: item[key] }))
  const finalMetrics = keys.reduce((acc, item) => {
    const group = METRIC_GROUP.find(mg => !!mg.options.find(opt => opt.name === item.name))
    const isAppliesCustom = METRIC_GROUP.find(item => item.title === "Applies").customFields.includes(item.name)
    if (!!group) {
      const doesExist = acc.find(a => a.title === group.title)
      if (!!doesExist) {
        if (!doesExist.options.find(o => o.name === item.name)) {
          doesExist.options.push(item)
          return [...acc.filter(a => a.title !== group.title), doesExist]
        } else {
          return acc
        }
      }
      return [...acc, { title: group.title, options: [item] }]
    } else if (isAppliesCustom) {
      const applies = METRIC_GROUP.find(mg => mg.title === "Applies")
      const doesExist = acc.find(a => a.title === applies.title)
      if (!!doesExist) {
        doesExist.options.push(item)
        return [...acc.filter(a => a.title !== applies.title), doesExist]
      }
      return [...acc, { title: "Applies", options: [item] }]
    } else {
      const hires = METRIC_GROUP.find(mg => mg.title === "Hires")
      const doesExist = acc.find(a => a.title === hires.title)
      if (!!doesExist) {
        doesExist.options.push(item)
        return [...acc.filter(a => a.title !== hires.title), doesExist]
      }
      return [...acc, { title: "Hires", options: [item] }]
    }
  }, init)
    .map(metric => {
      if (metric.title === "Applies") {
        const options = [...metric.options]
        const legitKeys = options.filter(opt => !!opt?.key).length
        const newOpts = options.slice(0, 5 + legitKeys).map((opt, index) => !!opt?.key ? opt : { ...opt, key: `${type === "campaign" ? CUSTON_CONV_FIELD_PREFIX_CAMPAIGN : CUSTON_CONV_FIELD_PREFIX_JOB}${index - legitKeys + 1}`, filterKey: `${type === "campaign" ? CUSTON_CONV_FILTER_PREFIX_CAMPAIGN : CUSTON_CONV_FILTER_PREFIX_JOB}${index - legitKeys + 1}` })
        return { ...metric, options: newOpts }
      }
      if (metric.title === "Hires") {
        const options = [...metric.options]
        const legitKeys = options.filter(opt => !!opt?.key).length
        const newOpts = options.slice(0, 10 + legitKeys).map((opt, index) => !!opt?.key ? opt : { ...opt, key: `${type === "campaign" ? TTH_FIELD_PREFIX_CAMPAIGN : TTH_FIELD_PREFIX_JOB}${index - legitKeys + 1}`, filterKey: `${type === "campaign" ? TTH_FILTER_PREFIX_CAMPAIGN : TTH_FILTER_PREFIX_JOB}${index - legitKeys + 1}` })
        return { ...metric, options: newOpts }
      }
      return metric
    })
  console.log({ finalMetrics })
  return finalMetrics
}

export const buildMetricPayload = (filters, type = "campaign", parseType = "campaign") => {
  let agencyId, clientId, campaignId, jobGroupId, date, currency
  if (parseType === "campaign") {
    agencyId = filters?.[CAMPAIGN_PERFORMANCE_GLOBAL_FILTERS.AGENCY_ID] || ""
    clientId = filters?.[CAMPAIGN_PERFORMANCE_GLOBAL_FILTERS.CLIENT_ID] || ""
    campaignId = filters?.[CAMPAIGN_PERFORMANCE_GLOBAL_FILTERS.CAMPAIGN_ID] || ""
    jobGroupId = filters?.[CAMPAIGN_PERFORMANCE_GLOBAL_FILTERS.JOB_GROUP_ID] || ""
    date = filters?.[CAMPAIGN_PERFORMANCE_GLOBAL_FILTERS.DATE] || "this month"
    currency = filters?.[CAMPAIGN_PERFORMANCE_GLOBAL_FILTERS.CURRENCY_RATE] || ""
  } else {
    agencyId = filters?.[JOB_PERFORMANCE_GLOBAL_FILTERS.AGENCY_ID] || ""
    clientId = filters?.[JOB_PERFORMANCE_GLOBAL_FILTERS.CLIENT_ID] || ""
    campaignId = filters?.[JOB_PERFORMANCE_GLOBAL_FILTERS.CAMPAIGN_ID] || ""
    jobGroupId = filters?.[JOB_PERFORMANCE_GLOBAL_FILTERS.JOB_GROUP_ID] || ""
    date = filters?.[JOB_PERFORMANCE_GLOBAL_FILTERS.DATE] || "this month"
    currency = filters?.[JOB_PERFORMANCE_GLOBAL_FILTERS.CURRENCY_RATE] || ""
  }
  if (type === "campaign") {
    return {
      "model": getModel(),
      "view": CAMPAIGN_PERFORMANCE_VIEW,
      "fields": [
        "entity_performance.conversion_type"
      ],
      "pivots": null,
      "fill_fields": null,
      "filters": {
        [CAMPAIGN_PERFORMANCE_GLOBAL_FILTERS.AGENCY_ID]: agencyId,
        [CAMPAIGN_PERFORMANCE_GLOBAL_FILTERS.CLIENT_ID]: clientId,
        [CAMPAIGN_PERFORMANCE_GLOBAL_FILTERS.CAMPAIGN_ID]: campaignId,
        [CAMPAIGN_PERFORMANCE_GLOBAL_FILTERS.JOB_GROUP_ID]: jobGroupId,
        [CAMPAIGN_PERFORMANCE_GLOBAL_FILTERS.DATE]: date,
        [CAMPAIGN_PERFORMANCE_GLOBAL_FILTERS.CURRENCY_RATE]: currency,
        "entity_performance.conversion_type": "{{ _user_attributes['conversion_type_filter'] }}"
      },
      "sorts": [],
      "limit": "100",
      "column_limit": "100",
      "total": false,
      "row_total": null,
      "subtotals": null,
      "cache": true
    }
  }
  return {
    "model": getModel(),
    "view": JOB_PERFORMANCE_VIEW,
    "fields": [
      "job_performance.conversion_type"
    ],
    "pivots": null,
    "fill_fields": null,
    "filters": {
      [JOB_PERFORMANCE_GLOBAL_FILTERS.AGENCY_ID]: agencyId,
      [JOB_PERFORMANCE_GLOBAL_FILTERS.CLIENT_ID]: clientId,
      [JOB_PERFORMANCE_GLOBAL_FILTERS.CAMPAIGN_ID]: campaignId,
      [JOB_PERFORMANCE_GLOBAL_FILTERS.JOB_GROUP_ID]: jobGroupId,
      [JOB_PERFORMANCE_GLOBAL_FILTERS.DATE]: date,
      [JOB_PERFORMANCE_GLOBAL_FILTERS.CURRENCY_RATE]: currency,
      "job_performance.conversion_type": "{{ _user_attributes['conversion_type_filter'] }}"
    },
    "sorts": [],
    "limit": "100",
    "column_limit": "100",
    "total": false,
    "row_total": null,
    "subtotals": null,
    "cache": true
  }
}

export const parseLookerFilters = (filters, type = "campaign") => {
  if (!filters) return null
  if (type === "campaign" && Object.keys(filters)[0].startsWith("job_performance")) return null
  if (type === "job" && Object.keys(filters)[0].startsWith("entity_performance")) return null
  let agencyId, clientId, campaignId, jobGroupId, date, currency
  if (type === "campaign") {
    agencyId = filters?.[CAMPAIGN_PERFORMANCE_GLOBAL_FILTERS.AGENCY_ID] || ""
    clientId = filters?.[CAMPAIGN_PERFORMANCE_GLOBAL_FILTERS.CLIENT_ID] || ""
    campaignId = filters?.[CAMPAIGN_PERFORMANCE_GLOBAL_FILTERS.CAMPAIGN_ID] || ""
    jobGroupId = filters?.[CAMPAIGN_PERFORMANCE_GLOBAL_FILTERS.JOB_GROUP_ID] || ""
    date = filters?.[CAMPAIGN_PERFORMANCE_GLOBAL_FILTERS.DATE] || "this month"
    currency = filters?.[CAMPAIGN_PERFORMANCE_GLOBAL_FILTERS.CURRENCY_RATE] || ""
  } else {
    agencyId = filters?.[JOB_PERFORMANCE_GLOBAL_FILTERS.AGENCY_ID] || ""
    clientId = filters?.[JOB_PERFORMANCE_GLOBAL_FILTERS.CLIENT_ID] || ""
    campaignId = filters?.[JOB_PERFORMANCE_GLOBAL_FILTERS.CAMPAIGN_ID] || ""
    jobGroupId = filters?.[JOB_PERFORMANCE_GLOBAL_FILTERS.JOB_GROUP_ID] || ""
    date = filters?.[JOB_PERFORMANCE_GLOBAL_FILTERS.DATE] || "this month"
    currency = filters?.[JOB_PERFORMANCE_GLOBAL_FILTERS.CURRENCY_RATE] || ""
  }

  return {
    [LOOKER_FILTER_KEYS.AGENCY_ID]: agencyId,
    [LOOKER_FILTER_KEYS.CLIENT_ID]: clientId,
    [LOOKER_FILTER_KEYS.CAMPAIGN_ID]: campaignId,
    [LOOKER_FILTER_KEYS.JOB_GROUP_ID]: jobGroupId,
    [LOOKER_FILTER_KEYS.DATE]: date,
    [LOOKER_FILTER_KEYS.CURRENCY_RATE]: currency
  }
}

export const buildPayloadForDownload = (filters, columns, type = "campaign") => {
  const fields = [
    ...columns.dimensions.flatMap(item => item.options.map(opt => opt.key)),
    ...columns.metrics.map(item => item.key),
    `${type === "campaign" ? "entity" : "job"}_perfomance.currency`
  ];
  let payload = null
  if (type === "campaign") {
    payload = buildCampaignPayload(filters, columns)
  } else {
    payload = buildJobPayload(filters, columns)
    fields.push("job_perfomance.req_id")
  }
  payload = { ...payload, limit: -1, fields }
  return payload
}

export const getCurrentFormattedDate = () => {
  const currentDate = new Date();
  const monthNames = [
    "Jan",
    "Feb",
    "Mar",
    "Apr",
    "May",
    "Jun",
    "Jul",
    "Aug",
    "Sep",
    "Oct",
    "Nov",
    "Dec",
  ];

  const day = String(currentDate.getDate()).padStart(2, "0");
  const month = monthNames[currentDate.getMonth()];
  const year = currentDate.getFullYear();

  return `${day}-${month}-${year}`;
}
