import { LOOKER_FILTER_KEYS } from "../../../constants/AppConstants";
import { PAYLOAD_MAP } from "../../../constants/detailedInsights/HiringFunnel";
import { getModel } from "../../../utils/helpers";

export const getLookerFilterWithoutDashboardId = (lookerFilter) => {
  if (!lookerFilter) return {};
  const lookerFilterCopy = { ...lookerFilter };
  delete lookerFilterCopy[LOOKER_FILTER_KEYS.DASHBOARD_ID];
  return lookerFilterCopy;
};

export const buildFilterPayload = ({
  filters,
  models
}) => {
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
      "filter_data.event_publisher_date": filters?.[LOOKER_FILTER_KEYS.DATE_FILTER] || "2025-01-01 00:00:00 to 2025-01-29 23:59:59",
      "filter_data.view_more_filter": "hiringfunnel"
    },
    "sorts": [
      "filter_data.value desc"
    ],
    "limit": "100",
    "column_limit": "100",
    "total": false,
    "row_total": null,
    "subtotals": null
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
  return finalFilters
}

export const buildPayload = ({
  filters,
  models,
  config
}) => {
  if (!config || !models || !filters) return null

  const payloadMap = PAYLOAD_MAP

  const parsedFilters = parseFilters(filters, payloadMap)
  console.log({ parsedFilters })

  return {
    "model": getModel(models),
    "fields": payloadMap.fields,
    "dynamic_fields": payloadMap.dynamicFields,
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

export const processHiringFunnelData = (data, config) => {
  if (!data?.length || !config) return []

  const processedData = data.map(item => {
    const title = item[config.dataConfig.titleTargetKey]
    const value = item[config.dataConfig.statTargetKey]
    let dropFromPrevious = item[config.dataConfig.dropTargetKey]
    let conversionFromPrevious = item[config.dataConfig.conversionTargetKey]
    if (config.dataConfig.convertDropToPercentage) {
      dropFromPrevious = (dropFromPrevious * 100).toFixed(2)
    }
    if (config.dataConfig.convertConversionToPercentage) {
      conversionFromPrevious = (conversionFromPrevious * 100).toFixed(2)
    }
    return {
      ...item,
      [config.dataConfig.titleTargetKey]: {
        [config.dataConfig.titleValueKey]: title,
      },
      [config.dataConfig.statTargetKey]: {
        [config.dataConfig.statValueKey]: value,
      },
      [config.dataConfig.dropTargetKey]: {
        [config.dataConfig.dropValueKey]: dropFromPrevious,
      },
      [config.dataConfig.conversionTargetKey]: {
        [config.dataConfig.conversionValueKey]: conversionFromPrevious,
      }
    }
  })

  return processedData
}

export const buildHiringFunnelTableData = (data, config) => {
  if (!data?.length || !config) return []
  const currency = data.find(item => !!item[config.currencyTargetKey])
  const currencyEntry = {
    [config.currencyTargetKey]: {
      [config.currencyValueKey]: currency
    }
  }

  const processedData = data.map(item => {
    const cols = config.columns.reduce((acc, col) => {
      const value = item[col.dataTargetKey]
      return {
        ...acc,
        [col.dataTargetKey]: {
          [col.dataValueKey]: col.convertToPercentage ? (!!value ? (value * 100).toFixed(2) : value) : value
        }
      }
    }, {})
    return {
      ...item,
      ...cols,
      ...currencyEntry
    }
  })

  return processedData
}