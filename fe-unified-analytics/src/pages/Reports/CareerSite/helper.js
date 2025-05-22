import { LOOKER_FILTER_KEYS } from "../../../constants/AppConstants"
import { CAREER_SITE_REPORT_TITLE, REPORTS_CONFIG_MAP } from "../../../constants/ReportsConstants"
import { parseSecondsForLabel } from "../../../utils/dateHelpers"
import { formatNumberThousandSeparatedWithoutCurrency } from "../../../utils/helpers"
const parseAdvancedFilters = (filters, advancedFilters) => {
   const payload = {}
   if (!advancedFilters) return payload
   advancedFilters.forEach(item => {
     if (item?.filterKey) {
       if (!!filters?.[item.filterKey]) {
         payload[item.filterKey] = filters[item.filterKey]
       }
     } else {
       if (!!filters?.[item.field]) {
         payload[item.field] = filters[item.field]
       }
     }
   })
   return payload
 }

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
   const isDSPSelected = dimensions.includes("dsp_wise_reports.custom_param1");
   const isPageMetricSelected = dimensions.includes("career_site_reports.utm_page");
   const metrics = columns.order[1]?.options?.filter(item => item.type !== "percentage").map(item => getMetricsKey(item, isDSPSelected, isPageMetricSelected))
   const additionalFieldsForCalculation = columns.order[1]?.options
     ?.filter((item) => item.type === "percentage")
     .flatMap((item) => [
       getMetricsKey(item.numeratorKey, isDSPSelected, isPageMetricSelected),
       getMetricsKey(item.denominatorKey, isDSPSelected, isPageMetricSelected),
     ]);
   const combined = [...dimensions, ...metrics, ...additionalFields, ...additionalFieldsForCalculation]
   return combined
 }

 export const parseColumnsForTable = (columns) => {
   if (!columns?.dimensions?.length || !columns?.metrics?.length) return []
   const isDSPSelected = columns.dimensions[0].options.some(item => item.key === "dsp_wise_reports.custom_param1");
   const isPageMetricSelected = columns.dimensions[0].options.some(item => item.key === "page_wise_reports.custom_param1");
   return {
     dimensions: columns.dimensions.flatMap(item => item.options.map(opt => ({ ...opt, label: opt.name, dataTargetKey: opt.key }))),
     metrics: columns.metrics.flatMap(item => item.options.map(opt => ({ ...opt, label: opt.name, dataTargetKey: getMetricsKey(opt, isDSPSelected, isPageMetricSelected) })))
   }
 }

 export const parsePinnedColumns = (columns) => {
   if (!columns?.order?.length) return []
   const isDSPSelected = columns.dimensions.some(item => item.key === "dsp_wise_reports.custom_param1");
   const isPageMetricSelected = columns.dimensions.some(item => item.key === "page_wise_reports.custom_param1"); 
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


export const buildPayload = (filters, columns, type = CAREER_SITE_REPORT_TITLE) => {
   if (!Object.entries(filters || {})?.length) return null
   const config = REPORTS_CONFIG_MAP[type]
   const isRightView = Object.keys(filters).some(item => item.split(".")[0].startsWith(config.VIEW))
   if (!isRightView) return null
   if (!columns?.dimensions?.length || !columns?.metrics?.length) return null
   // const model = getModel(models, PROGRAMMATIC_IDENTIFIERS.modelKey)
   const model = "career-site_pre_prod"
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
      //  [filterMap.AGENCY_ID]: filters?.[filterMap.AGENCY_ID] || "",
      //  [filterMap.CLIENT_ID]: filters?.[filterMap.CLIENT_ID] || "",
      //  [filterMap.CAMPAIGN_ID]: filters?.[filterMap.CAMPAIGN_ID] || "",
      //  [filterMap.JOB_GROUP_ID]: filters?.[filterMap.JOB_GROUP_ID] || "",
       ...(!!filterMap?.CURRENCY_RATE && { [filterMap.CURRENCY_RATE]: filters?.[filterMap.CURRENCY_RATE] || "" }),
       [filterMap.DATE]: filters?.[filterMap.DATE] || "this month",
      //  ...(!!filterMap?.EXCHANGE_VISIBILITY && { [filterMap.EXCHANGE_VISIBILITY]: filters?.[filterMap.EXCHANGE_VISIBILITY] || EXCHANGE_VISIBILITY_VALUES.CLOSE }),
      //  ...advancedFiltersSelected,
      //  ...customFilters,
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
   //   [LOOKER_FILTER_KEYS.AGENCY_ID]: filters?.[filterMap.AGENCY_ID] || "",
   //   [LOOKER_FILTER_KEYS.CLIENT_ID]: filters?.[filterMap.CLIENT_ID] || "",
   //   [LOOKER_FILTER_KEYS.CAMPAIGN_ID]: filters?.[filterMap.CAMPAIGN_ID] || "",
   //   [LOOKER_FILTER_KEYS.JOB_GROUP_ID]: filters?.[filterMap.JOB_GROUP_ID] || "",
     [LOOKER_FILTER_KEYS.DATE]: filters?.[filterMap.DATE] || "this month",
     [LOOKER_FILTER_KEYS.CURRENCY_RATE]: filters?.[filterMap.CURRENCY_RATE] || "",
   //   ...(!!filterMap?.EXCHANGE_VISIBILITY && { [filterMap.EXCHANGE_VISIBILITY]: filters?.[filterMap.EXCHANGE_VISIBILITY] || EXCHANGE_VISIBILITY_VALUES.CLOSE }),
     // advanced filters
   //   ...parseAdvancedFilters(filters, advancedFilters),
     ...parseColumnsForFields(columns, config.ADDITIONAL_FIELDS_IN_API),
   //   ...parseColumnsForFilters(columns)
   }
   return payload
 }


 export const calculateMetricValue = (metric, data, isDSPSelected, isPageMetricSelected) => {
  if(!metric) return null;
  const numeratorKey = getMetricsKey(metric.numeratorKey, isDSPSelected, isPageMetricSelected)
  const denominatorKey = getMetricsKey(metric.denominatorKey, isDSPSelected, isPageMetricSelected)
  const numeratorValue = data[numeratorKey] || 0
  const denominatorValue = data[denominatorKey] || 0
  return numeratorValue / denominatorValue
 }

 export const getFormattedData = (data, columns) => {
   const isDSPSelected = columns?.dimensions[0]?.options.some((item) => item.key === 'dsp_wise_reports.custom_param1');
   const isPageMetricSelected = columns?.dimensions[0]?.options.some((item) => item.key === 'page_wise_reports.custom_param1');
    
   const bounceRateMetric = columns?.order[1]?.options?.find((item) => item.name === 'Bounce rate');
   const visitedJobsPageMetric = columns?.order[1]?.options?.find((item) => item.name === 'Visited jobs page');
   const startedApplicationMetric = columns?.order[1]?.options?.find((item) => item.name === 'Started application');
   const completedApplicationMetric = columns?.order[1]?.options?.find((item) => item.name === 'Completed application');
   const conversionRateMetric = columns?.order[1]?.options?.find((item) => item.name === 'Conversion rate');
   
   const dataWithCalculatedMetrics = data.map((item) => {
      const bounceRate = calculateMetricValue(bounceRateMetric, item, isDSPSelected, isPageMetricSelected);
      const visitedJobsPage = calculateMetricValue(visitedJobsPageMetric, item, isDSPSelected, isPageMetricSelected);
      const startedApplication = calculateMetricValue(startedApplicationMetric, item, isDSPSelected, isPageMetricSelected);
      const completedApplication = calculateMetricValue(completedApplicationMetric, item, isDSPSelected, isPageMetricSelected);
      const conversionRate = calculateMetricValue(conversionRateMetric, item, isDSPSelected, isPageMetricSelected);

      // now add the keys and its respective values to the item
      if(bounceRateMetric) item[bounceRateMetric.key] = bounceRate;
      if(visitedJobsPageMetric) item[visitedJobsPageMetric.key] = visitedJobsPage;
      if(startedApplicationMetric) item[startedApplicationMetric.key] = startedApplication;
      if(completedApplicationMetric) item[completedApplicationMetric.key] = completedApplication;
      if(conversionRateMetric) item[conversionRateMetric.key] = conversionRate;
      
      return item;
    })
    return dataWithCalculatedMetrics;
 }

 export const formatDataToType = (value, type) => {
   if(!type) return value || "";
   if (typeof value !== "number" || isNaN(value)) return "N/A";
   if(type === "percentage") {
      return `${formatNumberThousandSeparatedWithoutCurrency(
         value,
         type,
         0
       )}%`;
   }
   if(type === "seconds") {
    return parseSecondsForLabel(value);
   }
   return value;
 }
