import { CRM_IDENTIFIERS, LOOKER_FILTER_KEYS } from "../../../constants/AppConstants"
import {
  REPORTS_CONFIG_MAP,
  CRM_REPORT_TITLE
} from "../../../constants/ReportsConstants"
import { parseSecondsForLabel } from "../../../utils/dateHelpers"
import { formatNumberThousandSeparatedWithoutCurrency, getModel } from "../../../utils/helpers"

export const parseColumnsForFields = (columns, additionalFields) => {
   if (!columns?.order?.length) return []
   const dimensions = columns.order[0]?.options?.map(item => item.key)
   const metrics = columns.order[1]?.options?.map(item => item.key)
   const combined = [...dimensions, ...metrics, ...additionalFields]
   return combined
 }
 
export const parseColumnsForTable = (columns) => {
   if (!columns?.dimensions?.length || !columns?.metrics?.length) return []
   return {
      dimensions: columns.dimensions.flatMap(item => item.options.map(opt => ({ ...opt, label: opt.name, dataTargetKey: opt.key }))),
      metrics: columns.metrics.flatMap(item => item.options.map(opt => ({ ...opt, label: opt.name, dataTargetKey: opt.key })))
   }
}
 
export const parsePinnedColumns = (columns) => {
   if (!columns?.order?.length) return []
   return columns.order?.[0].options
     .map(item => ({ ...item, label: item.name, dataTargetKey: item.key }))
     .map(item => `${JSON.stringify(item)}`)
}

export const buildCRMReportPayload = (filters, columns, type = CRM_REPORT_TITLE, models) => {
   if (!Object.entries(filters || {})?.length) return null
   const config = REPORTS_CONFIG_MAP[type]
   const isRightView = Object.keys(filters).some(item => item.split(".")[0].startsWith(config.VIEW))
   if (!isRightView) return null
   if (!columns?.dimensions?.length || !columns?.metrics?.length) return null
   const model = getModel(models, CRM_IDENTIFIERS.modelKey)
   if (!model) return null
 
   // const advancedFiltersSelected = parseAdvancedFilters(filters, advancedFilters)
   const fields = parseColumnsForFields(columns, config.ADDITIONAL_FIELDS_IN_API)
   // const customFilters = parseColumnsForFilters(columns)
 
   const filterMap = config.GLOBAL_FILTERS
 
   const payload = {
     model,
     "view": config.VIEW,
     "pivots": null,
     "filters": {
       [filterMap.ACCOUNT_ID]: filters?.[filterMap.ACCOUNT_ID] || "",
       [filterMap.SUB_ACCOUNT_ID]: filters?.[filterMap.SUB_ACCOUNT_ID] || "",
       ...(!!filterMap?.CURRENCY_RATE && { [filterMap.CURRENCY_RATE]: filters?.[filterMap.CURRENCY_RATE] || "" }),
       [filterMap.DATE]: filters?.[filterMap.DATE] || "this month",
     },
     "fill_fields": null,
     "limit": "-1",
     "sorts": config.SORTS,
     "column_limit": "100",
     "total": false,
     "row_total": null,
     "subtotals": null,
     "fields": fields,
     "cache": true
   }
   return payload
 }

 export const parseLookerFilters = (filters, columns, advancedFilters) => {
   if (!Object.keys(filters || {})?.length) return null
   const config = REPORTS_CONFIG_MAP[CRM_REPORT_TITLE]
 
   const isCorrectView = Object.keys(filters).some(item => item.split(".")[0].startsWith(config.VIEW))
   if (!isCorrectView) return null
   if (!columns?.dimensions?.length || !columns?.metrics?.length) return null
 
   const filterMap = config.GLOBAL_FILTERS
   const payload = {
     [LOOKER_FILTER_KEYS.ACCOUNT_ID]: filters?.[filterMap.ACCOUNT_ID] || "",
     [LOOKER_FILTER_KEYS.SUB_ACCOUNT_ID]: filters?.[filterMap.SUB_ACCOUNT_ID] || "",
     [LOOKER_FILTER_KEYS.DATE]: filters?.[filterMap.DATE] || "this month",
     [LOOKER_FILTER_KEYS.CURRENCY_RATE]: filters?.[filterMap.CURRENCY_RATE] || "",
     ...parseColumnsForFields(columns, config.ADDITIONAL_FIELDS_IN_API),
   }
   return payload
 }

 export const formatDataToType = (value, type) => {
   if(!type) return value || "";
   if (typeof value !== "number" || isNaN(value)) return "N/A";
   if(type === "percentageFromFraction") {
    return `${formatNumberThousandSeparatedWithoutCurrency(
      value*100,
      "standard",
      0,
      2
    )}%`;
   }
   if(type === "percentage") {
      return `${formatNumberThousandSeparatedWithoutCurrency(
         value,
         "standard",
         0,
         2
       )}%`;
   }
   if(type === "seconds") {
    return parseSecondsForLabel(value);
   }
   return value;
 }