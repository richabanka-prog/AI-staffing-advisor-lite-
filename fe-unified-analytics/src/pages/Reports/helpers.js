import * as XLSX from 'xlsx';

import {
  LOOKER_FILTER_KEYS,
  UNIFIED_ANALYTICS_ORIGIN,
} from "../../constants/AppConstants";
import {
  UNIFIED_ANALYTICS_REPORT_MODEL,
  REPORTS_CONFIG_MAP,
  CAMPAIGN_REPORT_TITLE,
} from "../../constants/ReportsConstants"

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

const UTM_FIELD_MAP = [
  {
    name: "UTM Audience",
    filterKey: "total_stats_report.utm_audience"
  },
  {
    name: "UTM Campaign",
    filterKey: "total_stats_report.utm_campaign"
  },
  {
    name: "UTM Content",
    filterKey: "total_stats_report.utm_content"
  },
  {
    name: "UTM Job ID",
    filterKey: "total_stats_report.utm_job_id"
  },
  {
    name: "UTM Medium",
    filterKey: "total_stats_report.utm_medium"
  },
  {
    name: "UTM Page",
    filterKey: "total_stats_report.utm_page"
  },
  {
    name: "UTM Source",
    filterKey: "total_stats_report.utm_source"
  },
  {
    name: "UTM Source Type",
    filterKey: "total_stats_report.utm_source_type"
  },
  {
    name: "UTM Term",
    filterKey: "total_stats_report.utm_term"
  },
]

export const getModel = () => {
  const model =
    UNIFIED_ANALYTICS_REPORT_MODEL[window.location.origin] ||
    UNIFIED_ANALYTICS_REPORT_MODEL[UNIFIED_ANALYTICS_ORIGIN.PRE_PROD];
  return model;
};

export const parseMetrics = (metrics, key, typeKey, type = CAMPAIGN_REPORT_TITLE) => {
  const METRIC_GROUP = REPORTS_CONFIG_MAP[type].METRICS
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
    return acc
  }, init)
    .map(metric => {
      if (metric.title === "Applies") {
        const options = [...metric.options]
        const legitKeys = options.filter(opt => !!opt?.key).length
        const newOpts = options.slice(0, 5 + legitKeys).map((opt, index) => !!opt?.key ? opt : { ...opt, key: `${type === CAMPAIGN_REPORT_TITLE ? CUSTON_CONV_FIELD_PREFIX_CAMPAIGN : CUSTON_CONV_FIELD_PREFIX_JOB}${index - legitKeys + 1}`, filterKey: `${type === CAMPAIGN_REPORT_TITLE ? CUSTON_CONV_FILTER_PREFIX_CAMPAIGN : CUSTON_CONV_FILTER_PREFIX_JOB}${index - legitKeys + 1}` })
        return { ...metric, options: newOpts }
      }
      if (metric.title === "Hires") {
        const options = [...metric.options]
        const legitKeys = options.filter(opt => !!opt?.key).length
        const newOpts = options.slice(0, 10 + legitKeys).map((opt, index) => !!opt?.key ? opt : { ...opt, key: `${type === CAMPAIGN_REPORT_TITLE ? TTH_FIELD_PREFIX_CAMPAIGN : TTH_FIELD_PREFIX_JOB}${index - legitKeys + 1}`, filterKey: `${type === CAMPAIGN_REPORT_TITLE ? TTH_FILTER_PREFIX_CAMPAIGN : TTH_FILTER_PREFIX_JOB}${index - legitKeys + 1}` })
        return { ...metric, options: newOpts }
      }
      return metric
    })
  console.log({ finalMetrics })
  return finalMetrics
}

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

export const getDimensionFilters = (options, slice = 0, showPublisherFilter) => {
  const filters = slice ? options.slice(0, slice) : options
  return filters
    .flatMap(item => item.options)
    .map(item => ({
      ...item,
      id: JSON.stringify(item),
      name: item.name,
      enabled: item.name.toLocaleLowerCase().startsWith("publisher") ? showPublisherFilter : true,
      field: item.key
    }))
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
  type
}) => {
  if (!type) return null
  const {
    [LOOKER_FILTER_KEYS.AGENCY_ID]: agencyId = "",
    [LOOKER_FILTER_KEYS.CLIENT_ID]: clientId = "",
    [LOOKER_FILTER_KEYS.CAMPAIGN_ID]: campaignId = "",
    [LOOKER_FILTER_KEYS.JOB_GROUP_ID]: jobGroupId = "",
    [LOOKER_FILTER_KEYS.CURRENCY_RATE]: currency = "",
    [LOOKER_FILTER_KEYS.DATE]: date = "",
  } = filters || {};
  const globalFiltersMap = REPORTS_CONFIG_MAP[type].GLOBAL_FILTERS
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

export const downloadCSV = (csvData, selectedTab) => {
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

export const parseUTMTags = (utms) => {
  if (!utms?.length) return []
  const utmTags = UTM_FIELD_MAP.filter(item => !!utms.find(i => item.name.toLocaleLowerCase() === i.toLocaleLowerCase()))
  return utmTags
}
