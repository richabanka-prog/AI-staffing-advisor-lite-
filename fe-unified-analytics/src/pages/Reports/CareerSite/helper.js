import { CAREER_SITE_IDENTIFIERS, LOOKER_FILTER_KEYS } from "../../../constants/AppConstants"
import { CAREER_SITE_REPORT_TITLE, REPORTS_CONFIG_MAP } from "../../../constants/ReportsConstants"
import { parseSecondsForLabel } from "../../../utils/dateHelpers"
import { formatNumberThousandSeparatedWithoutCurrency, getModel } from "../../../utils/helpers"


export const checkDSPAndPageMetricSelected = (dimensions = []) => {
  const options = dimensions[0]?.options || [];

  const isDSPSelected = options.some(item => item.name === "DSP");
  const isPageMetricSelected = options.some(
    item => item.name === "Page name" || item.name === "Page URL"
  );

  return { isDSPSelected, isPageMetricSelected };
};

 export const getMetricsKey = (item, isDSPSelected, isPageMetricSelected) => {
  // check if item contains dspKey
  const keysIncludeDSPorPage = Object.keys(item).includes("dspKey") || Object.keys(item).includes("pageKey")
  if(!keysIncludeDSPorPage) {
    return item.key;
  }
  else {
   if (isDSPSelected) {
    return item.dspKey;
   }
   if(isPageMetricSelected) {
    return item.pageKey;
   }
  }
  return item.key;
 }
 
 export const parseColumnsForFields = (columns, additionalFields) => {
   if (!columns?.order?.length) return []
   const dimensions = columns.order[0]?.options?.map(item => item.key)
   const { isDSPSelected, isPageMetricSelected } = checkDSPAndPageMetricSelected(columns?.order);
   const metrics = columns.order[1]?.options?.map(item => getMetricsKey(item, isDSPSelected, isPageMetricSelected))
   const combined = [...dimensions, ...metrics, ...additionalFields]
   return combined
 }

 export const parseColumnsForTable = (columns) => {
   if (!columns?.dimensions?.length || !columns?.metrics?.length) return []
   const { isDSPSelected, isPageMetricSelected } = checkDSPAndPageMetricSelected(columns.dimensions);
   return {
     dimensions: columns.dimensions.flatMap(item => item.options.map(opt => ({ ...opt, label: opt.name, dataTargetKey: opt.key }))),
     metrics: columns.metrics.flatMap(item => item.options.map(opt => ({ ...opt, label: opt.name, dataTargetKey: getMetricsKey(opt, isDSPSelected, isPageMetricSelected) })))
   }
 }

 export const parsePinnedColumns = (columns) => {
   if (!columns?.order?.length) return []
   const { isDSPSelected, isPageMetricSelected } = checkDSPAndPageMetricSelected(columns?.order);
   return columns.order?.[0].options
     .map(item => ({ ...item, label: item.name, dataTargetKey: getMetricsKey(item, isDSPSelected, isPageMetricSelected) }))
     .map(item => `${JSON.stringify(item)}`)
 }
 
 export const parseColumnsForFilters = (columns) => {
   const dimensions = [...columns.dimensions].flatMap(item => item.options.map(opt => ({ key: opt.name, filterKey: opt.columnFilterKey }))).filter(item => !!item.filterKey)
   const metrics = [...columns.metrics].flatMap(item => item.options).filter(item => !!item.filterKey).reduce((acc, item) => ({ ...acc, [item.filterKey]: item.name }), {})
 
   const filters = {
     ...metrics,
     ...dimensions.reduce((acc, item) => ({ ...acc, [item.filterKey]: item.key }), {})
   }
   return filters
 }


export const buildCareerSiteReportPayload = (filters, columns, type = CAREER_SITE_REPORT_TITLE, models) => {
   if (!Object.entries(filters || {})?.length) return null
   const config = REPORTS_CONFIG_MAP[type]
   const isRightView = Object.keys(filters).some(item => item.split(".")[0].startsWith(config.VIEW))
   if (!isRightView) return null
   if (!columns?.dimensions?.length || !columns?.metrics?.length) return null
   const model = getModel(models, CAREER_SITE_IDENTIFIERS.modelKey)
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
       [filterMap.SITE_ID]: filters?.[filterMap.SITE_ID] || "",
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
   const config = REPORTS_CONFIG_MAP[CAREER_SITE_REPORT_TITLE]
 
   const isCorrectView = Object.keys(filters).some(item => item.split(".")[0].startsWith(config.VIEW))
   if (!isCorrectView) return null
   if (!columns?.dimensions?.length || !columns?.metrics?.length) return null
 
   const filterMap = config.GLOBAL_FILTERS
   const payload = {
     [LOOKER_FILTER_KEYS.ACCOUNT_ID]: filters?.[filterMap.ACCOUNT_ID] || "",
     [LOOKER_FILTER_KEYS.SUB_ACCOUNT_ID]: filters?.[filterMap.SUB_ACCOUNT_ID] || "",
     [LOOKER_FILTER_KEYS.SITE_ID]: filters?.[filterMap.SITE_ID] || "",
     [LOOKER_FILTER_KEYS.DATE]: filters?.[filterMap.DATE] || "this month",
     [LOOKER_FILTER_KEYS.CURRENCY_RATE]: filters?.[filterMap.CURRENCY_RATE] || "",
     ...parseColumnsForFields(columns, config.ADDITIONAL_FIELDS_IN_API),
   }
   return payload
 }


 export const calculateMetricValue = (metric, data, isDSPSelected, isPageMetricSelected) => {
  if(!metric) return null;
  const numeratorKey = getMetricsKey(metric.numeratorKey, isDSPSelected, isPageMetricSelected)
  const denominatorKey = getMetricsKey(metric.denominatorKey, isDSPSelected, isPageMetricSelected)
  const numeratorValue = data[numeratorKey] || 0
  const denominatorValue = data[denominatorKey] || 0
  return numeratorValue / denominatorValue * 100
 }

 export const formatDataToType = (value, type) => {
   if(!type || type === "url") return value || "";
   if (typeof value !== "number" || isNaN(value) || !isFinite(value)) return "N/A";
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
