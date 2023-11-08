import {
  LOOKER_FILTER_KEYS,
  UNIFIED_ANALYTICS_ORIGIN,
  PERFORMANCE_REPORT_ADVANCED_FILTERS
} from "../../constants/AppConstants";
import {
  CAMPAIGN_PERFORMANCE_METRIC_GROUPS,
  JOB_PERFORMANCE_METRIC_GROUPS,
  UNIFIED_ANALYTICS_REPORT_MODEL,
  CAMPAIGN_PERFORMANCE_GLOBAL_FILTERS,
  JOB_PERFORMANCE_GLOBAL_FILTERS,
  CAMPAIGN_PERFORMANCE_VIEW,
  JOB_PERFORMANCE_VIEW,
  CAMPAIGN_REPORT_TYPE,
  JOB_PERFORMANCE_REPORT_TYPE,
  JOB_SPONSORSHIP_REPORT_TYPE,
  EXPANSIONS_REPORT_TYPE,
  EXPANSIONS_METRIC_GROUPS,
  EXPANSIONS_GLOBAL_FILTERS,
  EXPANSIONS_VIEW,
  EVENT_REPORT_TYPE,
  EVENT_VIEW,
  EVENT_GLOBAL_FILTERS,
  EVENT_METRIC_GROUPS,
  REPORTS_CONFIG_MAP,
  CAMPAIGN_REPORT_TITLE,
} from "../../constants/ReportsConstants"
import { buildPayload as buildCampaignPayload } from "./CampaignPerformance/helpers";
import { buildPayload as buildJobPayload } from "./JobPerformance/helpers";
import { buildPayload as buildJobSponsorshipPayload } from "./JobSponsorship/helpers";
import { buildPayload as buildExpansionsPayload } from "./Expansions/helpers";
import { buildPayload as buildEventReportPayload } from "./Event/helpers";

const FIELDS_TO_REMOVE = ["Apply", "Apply Start", "Click", "Hire", "APPLY_START", "APPLY"]
const APPLY_CUSTOM_FIELD_LABEL = "Click to apply"
const HIRE_CUSTOM_FIELD_LABEL = "Apply to hire"

const TTH_FIELD_PREFIX_CAMPAIGN = "entity_performance.tth_"
const TTH_FIELD_PREFIX_JOB = "job_performance.tth_"

const TTH_FILTER_PREFIX_CAMPAIGN = "entity_performance.tth"
const TTH_FILTER_PREFIX_JOB = "job_performance.tth"

const CUSTON_CONV_FIELD_PREFIX_CAMPAIGN = "entity_performance.custom_conversion"
const CUSTON_CONV_FIELD_PREFIX_JOB = "job_performance.custom_conversion"

const CUSTON_CONV_FILTER_PREFIX_CAMPAIGN = "entity_performance.custom_conv"
const CUSTON_CONV_FILTER_PREFIX_JOB = "job_performance.custom_conv"

const PUBLISHER_FILTERS = ["Publisher name", "Publisher type"]

export const getModel = () => {
  const model =
    UNIFIED_ANALYTICS_REPORT_MODEL[window.location.origin] ||
    UNIFIED_ANALYTICS_REPORT_MODEL[UNIFIED_ANALYTICS_ORIGIN.STAGING];
  return model;
};

export const parseMetrics = (metrics, key, typeKey, type = CAMPAIGN_REPORT_TYPE) => {
  const METRIC_GROUP = (() => {
    if (type === CAMPAIGN_REPORT_TYPE) return CAMPAIGN_PERFORMANCE_METRIC_GROUPS
    if (type === JOB_PERFORMANCE_REPORT_TYPE) return JOB_PERFORMANCE_METRIC_GROUPS
    if (type === EXPANSIONS_REPORT_TYPE) return EXPANSIONS_METRIC_GROUPS
    if (type === EVENT_REPORT_TYPE) return EVENT_METRIC_GROUPS
  })()
  const init = [...METRIC_GROUP].map(item => ({ ...item, options: item.options.map(opt => ({ ...opt, id: JSON.stringify(opt) })) }))
  if (!metrics?.length) return init
  const keys = metrics
    .filter(item => Boolean(item[key]))
    .filter(item => !FIELDS_TO_REMOVE.some(field => field.toLocaleLowerCase() === item[key].toLocaleLowerCase()))
    .map((item, i) => ({ id: JSON.stringify(item), name: item[key], type: item[typeKey] }))
  const finalMetrics = keys.reduce((acc, item) => {
    const metricType = item.type
    if (metricType === APPLY_CUSTOM_FIELD_LABEL) {
      const applies = acc.find(mg => mg.title === "Applies")
      const options = [...applies.options, item]
      return [...acc.filter(a => a.title !== applies.title), { ...applies, options }]
    } else if (metricType === HIRE_CUSTOM_FIELD_LABEL) {
      const hires = acc.find(mg => mg.title === "Hires")
      const options = [...hires.options, item]
      return [...acc.filter(a => a.title !== hires.title), { ...hires, options }]
    }
  }, init)
    .map(metric => {
      if (metric.title === "Applies") {
        const options = [...metric.options]
        const legitKeys = options.filter(opt => !!opt?.key).length
        const newOpts = options.slice(0, 5 + legitKeys).map((opt, index) => !!opt?.key ? opt : { ...opt, key: `${type === CAMPAIGN_REPORT_TYPE ? CUSTON_CONV_FIELD_PREFIX_CAMPAIGN : CUSTON_CONV_FIELD_PREFIX_JOB}${index - legitKeys + 1}`, filterKey: `${type === CAMPAIGN_REPORT_TYPE ? CUSTON_CONV_FILTER_PREFIX_CAMPAIGN : CUSTON_CONV_FILTER_PREFIX_JOB}${index - legitKeys + 1}` })
        return { ...metric, options: newOpts }
      }
      if (metric.title === "Hires") {
        const options = [...metric.options]
        const legitKeys = options.filter(opt => !!opt?.key).length
        const newOpts = options.slice(0, 10 + legitKeys).map((opt, index) => !!opt?.key ? opt : { ...opt, key: `${type === CAMPAIGN_REPORT_TYPE ? TTH_FIELD_PREFIX_CAMPAIGN : TTH_FIELD_PREFIX_JOB}${index - legitKeys + 1}`, filterKey: `${type === CAMPAIGN_REPORT_TYPE ? TTH_FILTER_PREFIX_CAMPAIGN : TTH_FILTER_PREFIX_JOB}${index - legitKeys + 1}` })
        return { ...metric, options: newOpts }
      }
      return metric
    })
  console.log({ finalMetrics })
  return finalMetrics
}

export const buildMetricPayload = (
  filters,
  type = CAMPAIGN_REPORT_TYPE,
  parseType = CAMPAIGN_REPORT_TYPE
) => {
  let agencyId, clientId, campaignId, jobGroupId, date, currency;
  if (parseType === CAMPAIGN_REPORT_TYPE) {
    agencyId = filters?.[CAMPAIGN_PERFORMANCE_GLOBAL_FILTERS.AGENCY_ID] || "";
    clientId = filters?.[CAMPAIGN_PERFORMANCE_GLOBAL_FILTERS.CLIENT_ID] || "";
    campaignId =
      filters?.[CAMPAIGN_PERFORMANCE_GLOBAL_FILTERS.CAMPAIGN_ID] || "";
    jobGroupId =
      filters?.[CAMPAIGN_PERFORMANCE_GLOBAL_FILTERS.JOB_GROUP_ID] || "";
    date = filters?.[CAMPAIGN_PERFORMANCE_GLOBAL_FILTERS.DATE] || "this month";
    currency =
      filters?.[CAMPAIGN_PERFORMANCE_GLOBAL_FILTERS.CURRENCY_RATE] || "";
  } else if (parseType === JOB_PERFORMANCE_REPORT_TYPE) {
    agencyId = filters?.[JOB_PERFORMANCE_GLOBAL_FILTERS.AGENCY_ID] || "";
    clientId = filters?.[JOB_PERFORMANCE_GLOBAL_FILTERS.CLIENT_ID] || "";
    campaignId = filters?.[JOB_PERFORMANCE_GLOBAL_FILTERS.CAMPAIGN_ID] || "";
    jobGroupId = filters?.[JOB_PERFORMANCE_GLOBAL_FILTERS.JOB_GROUP_ID] || "";
    date = filters?.[JOB_PERFORMANCE_GLOBAL_FILTERS.DATE] || "this month";
    currency = filters?.[JOB_PERFORMANCE_GLOBAL_FILTERS.CURRENCY_RATE] || "";
  } else if (parseType === EVENT_REPORT_TYPE) {
    agencyId = filters?.[EVENT_GLOBAL_FILTERS.AGENCY_ID] || "";
    clientId = filters?.[EVENT_GLOBAL_FILTERS.CLIENT_ID] || "";
    campaignId = filters?.[EVENT_GLOBAL_FILTERS.CAMPAIGN_ID] || "";
    jobGroupId = filters?.[EVENT_GLOBAL_FILTERS.JOB_GROUP_ID] || "";
    date = filters?.[EVENT_GLOBAL_FILTERS.DATE] || "this month";
    currency = filters?.[EVENT_GLOBAL_FILTERS.CURRENCY_RATE] || "";
  } else if (parseType === EXPANSIONS_REPORT_TYPE) {
    agencyId = filters?.[EXPANSIONS_GLOBAL_FILTERS.AGENCY_ID] || "";
    clientId = filters?.[EXPANSIONS_GLOBAL_FILTERS.CLIENT_ID] || "";
    campaignId = filters?.[EXPANSIONS_GLOBAL_FILTERS.CAMPAIGN_ID] || "";
    jobGroupId = filters?.[EXPANSIONS_GLOBAL_FILTERS.JOB_GROUP_ID] || "";
    date = filters?.[EXPANSIONS_GLOBAL_FILTERS.DATE] || "this month";
    currency = filters?.[EXPANSIONS_GLOBAL_FILTERS.CURRENCY_RATE] || "";
  }
  if (type === CAMPAIGN_REPORT_TYPE) {
    return {
      model: getModel(),
      view: CAMPAIGN_PERFORMANCE_VIEW,
      fields: [
        "entity_performance.conversion_type",
        "entity_performance.conversion",
      ],
      pivots: null,
      fill_fields: null,
      filters: {
        [CAMPAIGN_PERFORMANCE_GLOBAL_FILTERS.AGENCY_ID]: agencyId,
        [CAMPAIGN_PERFORMANCE_GLOBAL_FILTERS.CLIENT_ID]: clientId,
        [CAMPAIGN_PERFORMANCE_GLOBAL_FILTERS.CAMPAIGN_ID]: campaignId,
        [CAMPAIGN_PERFORMANCE_GLOBAL_FILTERS.JOB_GROUP_ID]: jobGroupId,
        [CAMPAIGN_PERFORMANCE_GLOBAL_FILTERS.DATE]: date,
        [CAMPAIGN_PERFORMANCE_GLOBAL_FILTERS.CURRENCY_RATE]: currency,
        "entity_performance.conversion_type":
          "{{ _user_attributes['conversion_type_filter'] }}",
      },
      sorts: [],
      limit: "100",
      column_limit: "100",
      total: false,
      row_total: null,
      subtotals: null,
      cache: true,
    };
  } else if (type === JOB_PERFORMANCE_REPORT_TYPE) {
    return {
      model: getModel(),
      view: JOB_PERFORMANCE_VIEW,
      fields: ["job_performance.conversion_type", "job_performance.conversion"],
      pivots: null,
      fill_fields: null,
      filters: {
        [JOB_PERFORMANCE_GLOBAL_FILTERS.AGENCY_ID]: agencyId,
        [JOB_PERFORMANCE_GLOBAL_FILTERS.CLIENT_ID]: clientId,
        [JOB_PERFORMANCE_GLOBAL_FILTERS.CAMPAIGN_ID]: campaignId,
        [JOB_PERFORMANCE_GLOBAL_FILTERS.JOB_GROUP_ID]: jobGroupId,
        [JOB_PERFORMANCE_GLOBAL_FILTERS.DATE]: date,
        [JOB_PERFORMANCE_GLOBAL_FILTERS.CURRENCY_RATE]: currency,
        "job_performance.conversion_type":
          "{{ _user_attributes['conversion_type_filter'] }}",
      },
      sorts: [],
      limit: "100",
      column_limit: "100",
      total: false,
      row_total: null,
      subtotals: null,
      cache: true,
    };
  } else if (type === EXPANSIONS_REPORT_TYPE) {
    return {
      model: getModel(),
      view: EXPANSIONS_VIEW,
      fields: [
        "expansion_report.conversion_type",
        "expansion_report.conversion",
      ],
      pivots: null,
      fill_fields: null,
      filters: {
        [EXPANSIONS_GLOBAL_FILTERS.AGENCY_ID]: agencyId,
        [EXPANSIONS_GLOBAL_FILTERS.CLIENT_ID]: clientId,
        [EXPANSIONS_GLOBAL_FILTERS.CAMPAIGN_ID]: campaignId,
        [EXPANSIONS_GLOBAL_FILTERS.JOB_GROUP_ID]: jobGroupId,
        [EXPANSIONS_GLOBAL_FILTERS.DATE]: date,
        [EXPANSIONS_GLOBAL_FILTERS.CURRENCY_RATE]: currency,
        "expansion_report.conversion_type":
          "{{ _user_attributes['conversion_type_filter'] }}",
      },
      sorts: [],
      limit: "100",
      column_limit: "100",
      total: false,
      row_total: null,
      subtotals: null,
      cache: true,
    };
  } else if (type === EVENT_REPORT_TYPE) {
    return {
      model: getModel(),
      view: EVENT_VIEW,
      fields: [`${EVENT_VIEW}.conversion_type`, `${EVENT_VIEW}.conversion`],
      pivots: null,
      fill_fields: null,
      filters: {
        [EVENT_GLOBAL_FILTERS.AGENCY_ID]: agencyId,
        [EVENT_GLOBAL_FILTERS.CLIENT_ID]: clientId,
        [EVENT_GLOBAL_FILTERS.CAMPAIGN_ID]: campaignId,
        [EVENT_GLOBAL_FILTERS.JOB_GROUP_ID]: jobGroupId,
        [EVENT_GLOBAL_FILTERS.DATE]: date,
        [EVENT_GLOBAL_FILTERS.CURRENCY_RATE]: currency,
        [`${EVENT_VIEW}.conversion_type`]:
          "{{ _user_attributes['conversion_type_filter'] }}",
      },
      sorts: [],
      limit: "100",
      column_limit: "100",
      total: false,
      row_total: null,
      subtotals: null,
      cache: true,
    };
  }
};

export const parseLookerFilters = (filters, type = CAMPAIGN_REPORT_TYPE) => {
  if (!filters) return null;
  if (
    type === CAMPAIGN_REPORT_TYPE &&
    Object.keys(filters)[0].startsWith("job_performance")
  )
    return null;
  if (
    type === JOB_PERFORMANCE_REPORT_TYPE &&
    Object.keys(filters)[0].startsWith("entity_performance")
  )
    return null;
  if (
    type === JOB_SPONSORSHIP_REPORT_TYPE &&
    Object.keys(filters)[0].startsWith("job_count_at_entity_level")
  )
    return null;
  let agencyId, clientId, campaignId, jobGroupId, date, currency;
  if (type === CAMPAIGN_REPORT_TYPE) {
    agencyId = filters?.[CAMPAIGN_PERFORMANCE_GLOBAL_FILTERS.AGENCY_ID] || "";
    clientId = filters?.[CAMPAIGN_PERFORMANCE_GLOBAL_FILTERS.CLIENT_ID] || "";
    campaignId =
      filters?.[CAMPAIGN_PERFORMANCE_GLOBAL_FILTERS.CAMPAIGN_ID] || "";
    jobGroupId =
      filters?.[CAMPAIGN_PERFORMANCE_GLOBAL_FILTERS.JOB_GROUP_ID] || "";
    date = filters?.[CAMPAIGN_PERFORMANCE_GLOBAL_FILTERS.DATE] || "this month";
    currency =
      filters?.[CAMPAIGN_PERFORMANCE_GLOBAL_FILTERS.CURRENCY_RATE] || "";
  } else if (type === JOB_PERFORMANCE_REPORT_TYPE) {
    agencyId = filters?.[JOB_PERFORMANCE_GLOBAL_FILTERS.AGENCY_ID] || "";
    clientId = filters?.[JOB_PERFORMANCE_GLOBAL_FILTERS.CLIENT_ID] || "";
    campaignId = filters?.[JOB_PERFORMANCE_GLOBAL_FILTERS.CAMPAIGN_ID] || "";
    jobGroupId = filters?.[JOB_PERFORMANCE_GLOBAL_FILTERS.JOB_GROUP_ID] || "";
    date = filters?.[JOB_PERFORMANCE_GLOBAL_FILTERS.DATE] || "this month";
    currency = filters?.[JOB_PERFORMANCE_GLOBAL_FILTERS.CURRENCY_RATE] || "";
  } else if (type === EVENT_REPORT_TYPE) {
    agencyId = filters?.[EVENT_GLOBAL_FILTERS.AGENCY_ID] || "";
    clientId = filters?.[EVENT_GLOBAL_FILTERS.CLIENT_ID] || "";
    campaignId = filters?.[EVENT_GLOBAL_FILTERS.CAMPAIGN_ID] || "";
    jobGroupId = filters?.[EVENT_GLOBAL_FILTERS.JOB_GROUP_ID] || "";
    date = filters?.[EVENT_GLOBAL_FILTERS.DATE] || "this month";
    currency = filters?.[EVENT_GLOBAL_FILTERS.CURRENCY_RATE] || "";
  } else if (type === EXPANSIONS_REPORT_TYPE) {
    agencyId = filters?.[EXPANSIONS_GLOBAL_FILTERS.AGENCY_ID] || "";
    clientId = filters?.[EXPANSIONS_GLOBAL_FILTERS.CLIENT_ID] || "";
    campaignId = filters?.[EXPANSIONS_GLOBAL_FILTERS.CAMPAIGN_ID] || "";
    jobGroupId = filters?.[EXPANSIONS_GLOBAL_FILTERS.JOB_GROUP_ID] || "";
    date = filters?.[EXPANSIONS_GLOBAL_FILTERS.DATE] || "this month";
    currency = filters?.[EXPANSIONS_GLOBAL_FILTERS.CURRENCY_RATE] || "";
  }

  return {
    [LOOKER_FILTER_KEYS.AGENCY_ID]: agencyId,
    [LOOKER_FILTER_KEYS.CLIENT_ID]: clientId,
    [LOOKER_FILTER_KEYS.CAMPAIGN_ID]: campaignId,
    [LOOKER_FILTER_KEYS.JOB_GROUP_ID]: jobGroupId,
    [LOOKER_FILTER_KEYS.DATE]: date,
    [LOOKER_FILTER_KEYS.CURRENCY_RATE]: currency,
  };
};

export const buildPayloadForDownload = (
  filters,
  columns,
  type = CAMPAIGN_REPORT_TYPE,
  advancedFilters
) => {
  let payload = null;
  if (type === CAMPAIGN_REPORT_TYPE) {
    const fields = [
      ...columns.dimensions.flatMap((item) =>
        item.options.map((opt) => opt.key)
      ),
      ...columns.metrics.map((item) => item.key),
      `entity_performance.currency`,
    ];
    payload = buildCampaignPayload(filters, columns);
    payload = { ...payload, limit: -1, fields };
  } else if (type === JOB_PERFORMANCE_REPORT_TYPE) {
    const fields = [
      ...columns.dimensions.flatMap((item) =>
        item.options.map((opt) => opt.key)
      ),
      ...columns.metrics.map((item) => item.key),
      `job_performance.currency`,
    ];
    fields.push("job_performance.req_id");

    payload = buildJobPayload(filters, columns, advancedFilters);
    payload = { ...payload, limit: -1, fields };
  } else if (type === JOB_SPONSORSHIP_REPORT_TYPE) {
    payload = buildJobSponsorshipPayload(filters, columns, advancedFilters);
  } else if (type === EXPANSIONS_REPORT_TYPE) {
    payload = buildExpansionsPayload(filters, columns, advancedFilters)
  } else if (type === EVENT_REPORT_TYPE) {
    const fields = [
      ...columns.dimensions.flatMap((item) =>
        item.options.map((opt) => opt.key)
      ),
      ...columns.metrics.map((item) => item.key),
      `${EVENT_VIEW}.currency`,
    ];
    fields.push(`${EVENT_VIEW}.req_id`);

    payload = buildEventReportPayload(filters, columns, advancedFilters);
    payload = { ...payload, limit: -1, fields };
  }
  payload = { ...payload, limit: -1 };
  return payload;
};

export const getBaseAdvancedFilterOptions = (showPublisherFilter, type = CAMPAIGN_REPORT_TITLE) => {
  const baseAdvancedFilters = REPORTS_CONFIG_MAP[type].BASE_ADVANCED_FILTERS
  return baseAdvancedFilters.map(item => ({ ...item, enabled: PUBLISHER_FILTERS.includes(item.name) ? showPublisherFilter : true }))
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

export const parseColumnSelected = (data, selected, type = "dimensions") => {
  return data
    .filter(dim => !!selected?.[type]?.find(col => col.title === dim.title))
    .map(dim => {
      const opts = dim.options.filter(opt => {
        const isOptionSelected = selected?.[type]?.find(col => col.title === dim.title).options.some(o => o.key === opt.key && o.name === opt.name)
        if (isOptionSelected) return true
        return false
      })
      return { ...dim, options: opts }
    })
}

export const getLookerFiltersFromParams = ({
  filters,
  selectedTab
}) => {
  const {
    [LOOKER_FILTER_KEYS.AGENCY_ID]: agencyId = "",
    [LOOKER_FILTER_KEYS.CLIENT_ID]: clientId = "",
    [LOOKER_FILTER_KEYS.CAMPAIGN_ID]: campaignId = "",
    [LOOKER_FILTER_KEYS.JOB_GROUP_ID]: jobGroupId = "",
    [LOOKER_FILTER_KEYS.CURRENCY_RATE]: currency = "",
    [LOOKER_FILTER_KEYS.DATE]: date = "",
  } = filters || {};
  const globalFiltersMap = REPORTS_CONFIG_MAP[selectedTab].GLOBAL_FILTERS
  return {
    [globalFiltersMap.AGENCY_ID]: agencyId,
    [globalFiltersMap.CLIENT_ID]: clientId,
    [globalFiltersMap.CAMPAIGN_ID]: campaignId,
    [globalFiltersMap.JOB_GROUP_ID]: jobGroupId,
    [globalFiltersMap.CURRENCY_RATE]: currency,
    [globalFiltersMap.DATE]: date || "this month",
  }
}

export const parseCSVData = (data) => {
  let insideQuotes = false;
  let row = [];
  let cell = '';

  const rows = data.split('\n').map((line) => {
    row = [];
    cell = '';
    insideQuotes = false;
    for (let i = 0; i < line.length; i++) {
      if (line[i] === '"') {
        insideQuotes = !insideQuotes;
      } else if (line[i] === ',' && !insideQuotes) {
        row.push(cell.replace(/"/g, '')); // Remove double quotes
        cell = '';
      } else {
        cell += line[i];
      }
    }
    row.push(cell.replace(/"/g, '')); // Remove double quotes
    return row;
  });

  return rows;
};

export const downloadCSV = (csvData) => {
  const rows = parseCSVData(csvData);

  // Create a new Excel workbook
  const workbook = XLSX.utils.book_new();
  const worksheet = XLSX.utils.aoa_to_sheet(rows);

  // Add the worksheet to the workbook
  XLSX.utils.book_append_sheet(workbook, worksheet, "Sheet1");

  // Generate an XLSX file
  const excelFileName =
    `${selectedTab} report ` + getCurrentFormattedDate() + ".xlsx";
  XLSX.writeFile(workbook, excelFileName);
};