import { LOOKER_FILTER_KEYS, REPORTS_METRIC_GROUPS } from "../../constants/AppConstants";

const FIELDS_TO_REMOVE = ["Apply", "Apply Start", "Click", "Hire"]
const TTH_FIELD_PREFIX = "entity_performance.tth_"

export const parseMetrics = (metrics, key) => {
  const init = [...REPORTS_METRIC_GROUPS].map(item => ({ ...item, options: item.options.map(opt => ({ ...opt, id: JSON.stringify(opt) })) }))
  const keys = metrics
    .filter(item => Boolean(item[key]))
    .filter(item => !FIELDS_TO_REMOVE.includes(item[key]))
    .map((item, i) => ({ id: `${JSON.stringify(item)}-${i}`, name: item[key] }))
  const finalMetrics = keys.reduce((acc, item) => {
    const group = REPORTS_METRIC_GROUPS.find(mg => !!mg.options.find(opt => opt.name === item.name))
    // add custom convesion to applies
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
    } else {
      const hires = REPORTS_METRIC_GROUPS.find(mg => mg.title === "Hires")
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
        const newOpt = options.map(opt => opt?.key)
        return metric
      }
      if (metric.title === "Hires") {
        const options = [...metric.options]
        const legitKeys = options.filter(opt => !!opt?.key).length
        const newOpts = options.slice(0, 10 + legitKeys).map((opt, index) => !!opt?.key ? opt : { ...opt, key: `${TTH_FIELD_PREFIX}${index - legitKeys + 1}` })
        return { ...metric, options: newOpts }
      }
      return metric
    })
  console.log({ finalMetrics })
  return finalMetrics
}

export const buildMetricPayload = (filters, type = "campaign") => {
  const {
    [LOOKER_FILTER_KEYS.DATE]: date = "this month",
    [LOOKER_FILTER_KEYS.AGENCY_ID]: agencyId = "",
    [LOOKER_FILTER_KEYS.CLIENT_ID]: clientId = "",
    [LOOKER_FILTER_KEYS.CAMPAIGN_ID]: campaignId = "",
    [LOOKER_FILTER_KEYS.JOB_GROUP_ID]: jobGroupId = "",
  } = filters || {};
  if (type === "campaign") {
    return {
      "model": "ui_client_dashboard_stage",
      "view": "entity_performance",
      "fields": [

        "entity_performance.conversion_type"
      ],
      "pivots": null,
      "fill_fields": null,
      "filters": {
        "entity_performance.agency_id": agencyId,
        "entity_performance.client_id": clientId,
        "entity_performance.campaign_id": campaignId,
        "entity_performance.job_group_id": jobGroupId,
        "entity_performance.event_published_date": date

      },
      "sorts": [],
      "limit": "100",
      "column_limit": "100",
      "total": true,
      "row_total": null,
      "subtotals": null,
      "cache": true
    }
  }
  return {
    "model": "ui_client_dashboard_stage",
    "view": "entity_performance",
    "fields": [

      "entity_performance.conversion_type"
    ],
    "pivots": null,
    "fill_fields": null,
    "filters": {
      "entity_performance.agency_id": agencyId,
      "entity_performance.client_id": clientId,
      "entity_performance.campaign_id": campaignId,
      "entity_performance.job_group_id": jobGroupId,
      "entity_performance.event_published_date": date

    },
    "sorts": [],
    "limit": "100",
    "column_limit": "100",
    "total": true,
    "row_total": null,
    "subtotals": null,
    "cache": true
  }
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
