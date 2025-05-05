import { DASHBOARD_MAP, LOOKER_FILTER_KEYS } from "../../../constants/AppConstants";
import { COMPARE_CONFIG_MAP } from "../../../constants/detailedInsights/Comparison";
import { HIRING_FUNNEL_CONFIG_MAP } from "../../../constants/detailedInsights/HiringFunnel";
import { PUBLISHER_ANALYSIS_CONFIG_MAP } from "../../../constants/detailedInsights/Publisher";
import { TIME_DISTRIBUTION_CONFIG_MAP } from "../../../constants/detailedInsights/TimeDistribution";
import { GEOGRAPHIC_DISTRIBUTION_CONFIG_MAP } from "../../../constants/detailedInsights/GeographicDistribution";
import { SOURCE_WISE_CONFIG_MAP } from "../../../constants/detailedInsights/SourceWise";
import { getCurrentFormattedDate } from "../../../pages/Reports/helpers";
import { getModel } from "../../../utils/helpers";

export const DOWNLOAD_FORMAT_OPTIONS = [
  {
    name: "Excel spreadsheet",
    value: "xlsx"
  },
  {
    name: "TXT (Tab Separated Values)",
    value: "txt"
  },
  {
    name: "CSV",
    value: "csv"
  },
  {
    name: "JSON",
    value: "json"
  },
  {
    name: "HTML",
    value: "html"
  },
  {
    name: "Markdown",
    value: "md"
  },
  {
    name: "PNG (Image of visualisation)",
    value: "png"
  },
]


export const CONFIG_MAP = {
  [DASHBOARD_MAP.hiringFunnel.dashboardKey]: HIRING_FUNNEL_CONFIG_MAP,
  [DASHBOARD_MAP.publisherAnalysis.dashboardKey]: PUBLISHER_ANALYSIS_CONFIG_MAP,
  [DASHBOARD_MAP.compareWidget.dashboardKey]: COMPARE_CONFIG_MAP,
  [DASHBOARD_MAP.timeDistribution.dashboardKey]: TIME_DISTRIBUTION_CONFIG_MAP,
  [DASHBOARD_MAP.geographicDistribution.dashboardKey]: GEOGRAPHIC_DISTRIBUTION_CONFIG_MAP,
  [DASHBOARD_MAP.sourceWise.dashboardKey]: SOURCE_WISE_CONFIG_MAP,
}

export const getLookerFilterWithoutDashboardId = (lookerFilter) => {
  if (!lookerFilter) return {};
  const lookerFilterCopy = { ...lookerFilter };
  delete lookerFilterCopy[LOOKER_FILTER_KEYS.DASHBOARD_ID];
  return lookerFilterCopy;
};

export const buildFilterPayload = ({
  filters,
  models,
  dbDetails
}) => {
  if (!dbDetails || !models || !filters) return null

  const config = CONFIG_MAP[dbDetails?.dashboardKey]

  const payload = {
    "model": getModel(models),
    "view": "filter_data",
    "fields": [
      "filter_data.attributes",
      "filter_data.attribute_group",
      "filter_data.attribute_label",
      "filter_data.sortBy"
    ],
    "pivots": null,
    "fill_fields": null,
    "filters": {
      "filter_data.account_id": filters?.[LOOKER_FILTER_KEYS.ACCOUNT_ID] || "",
      "filter_data.sub_account_id": filters?.[LOOKER_FILTER_KEYS.SUB_ACCOUNT_ID] || "",
      "filter_data.agency_id": filters?.[LOOKER_FILTER_KEYS.AGENCY_ID] || "",
      "filter_data.client_id": filters?.[LOOKER_FILTER_KEYS.CLIENT_ID] || "",
      "filter_data.campaign_id": filters?.[LOOKER_FILTER_KEYS.CAMPAIGN_ID] || "",
      "filter_data.job_group_id": filters?.[LOOKER_FILTER_KEYS.JOB_GROUP_ID] || "",
      "filter_data.event_publisher_date": filters?.[LOOKER_FILTER_KEYS.DATE] || "this month to day",
      "filter_data.view_more_filter": dbDetails?.filterConfigKey || ""
    },
    "limit": "100",
    "column_limit": "100",
    "total": false,
    "row_total": null,
    "subtotals": null,
    "cache": true,
    ...config.filterPayload
  }

  return payload
}

const parseFilters = (filters, config) => {
  const finalFilters = {}
  const view = config.view
  Object.keys(filters).forEach(key => {
    if (config.filterMap.global[key]) {
      finalFilters[config.filterMap.global[key]] = String(filters[key])
    } else if (config.filterMap.advanced[key]) {
      finalFilters[config.filterMap.advanced[key]] = String(filters[key])
    } else if (config.filterMap.local[key]) {
      finalFilters[config.filterMap.local[key]] = String(filters[key])
    } else {
      const isJob = config.filterMap.job.find(item => key.startsWith(item))
      if (isJob) {
        finalFilters[`${view}.${key}`] = String(filters[key])
      }
    }
  })
  Object.keys(config.filterMap.additional || {})?.forEach(key => {
    finalFilters[key] = config.filterMap.additional[key]
  })
  return finalFilters
}

export const buildPayload = ({
  filters,
  models,
  dbDetails,
  downloadWidgetType = "chart"
}) => {
  if (!dbDetails || !models || !filters) return null

  const payloadMap = CONFIG_MAP[dbDetails?.dashboardKey]

  const parsedFilters = parseFilters(filters, payloadMap)

  return {
    "model": getModel(models),
    "fields": payloadMap.fields,
    "dynamic_fields": payloadMap.dynamicFields.ui[downloadWidgetType],
    filters: parsedFilters,
    "limit": "3000",
    "pivots": [],
    "sorts": payloadMap.sorts,
    "subtotals": [],
    "total": null,
    "view": payloadMap.view,
    "cache": true
  }
};

export const processWidgetData = ({ data, dbDetails }) => {
  const config = CONFIG_MAP[dbDetails?.dashboardKey]
  const widgetData = config.widgetDataProcessor(data, config.widgetConfig)
  return widgetData;
};

export const processTableData = ({ data, dbDetails }) => {
  const config = CONFIG_MAP[dbDetails?.dashboardKey]
  const tableData = config.tableDataProcessor(data, config.tableConfig)
  return tableData;
};

export const downloadCSV = async (csvData, title, format) => {
  const href = window.URL.createObjectURL(csvData.data);
  const link = document.createElement('a');
  link.href = href;
  link.setAttribute('download', `${title} ${getCurrentFormattedDate()}.${format}`)
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
};

export const getDownloadPayload = (payload, config, type) => {
  return {
    ...payload,
    vis_config: {
      ...config.vis_config[type]
    },
    "dynamic_fields": config.dynamicFields.download[type],
  }
}
