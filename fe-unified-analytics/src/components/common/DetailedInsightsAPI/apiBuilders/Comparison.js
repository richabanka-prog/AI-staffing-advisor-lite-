import CompareWidget from "../../../../widgets/Programmatic/Legacy/CompareWidget";
import { LOOKER_FILTER_KEYS } from "../../../../constants/AppConstants";
import { UNITS_CONFIG } from "../../../../constants/Units";

export const DETAILED_INSIGHT_VIEW = "job_count_and_stats";

export const FILTER_CONFIG = {
  title: "Performance Metrics",
  maxSelection: 2,
  selectionText: "Select any 2 metrics",
  selectMax: true,
  inputType: "checkbox",
  metricTargetKey: "filter_data.attributes",
  metricValueKey: "value",
  filterTargetKey: "filter_data.attributes",
  filterValueKey: "value",
  filtersToUpdate: [
    {
      name: "statsDisplayParameter1",
    },
    {
      name: "statsDisplayParameter2",
    },
  ],
  defaultFilters: [
    {
      name: "Clicks",
    },
    {
      name: "CPA",
    },
  ],
}

export const WIDGET_CONFIG = {
  "showTitle": false,
  "title": "Compare",
  "optionSelection": false,
  "plotRatio": true,
  "legends": true,
  "viewMore": false,
  "xAxisKey": "job_count_and_stats.date_value",
  "xAxisValueKey": "value",
  "currencyTargetKey": "job_count_and_stats.currency",
  "currencyValueKey": "value",
  "xAxisKeyType": "date",
  "multiColor": false,
  "dataColumns": [
    {
      "dataTargetKey": "job_count_and_stats.dimension_1",
      "dataValueKey": "value"
    },
    {
      "dataTargetKey": "job_count_and_stats.dimension_2",
      "dataValueKey": "value"
    }
  ],
  "filters": [
    {
      "dataTargetKey": "job_count_and_stats.parameter_1",
      "dataValueKey": "value"
    },
    {
      "dataTargetKey": "job_count_and_stats.parameter_2",
      "dataValueKey": "value"
    }
  ],
  "timeFilter": false,
  "timeFilterUpdateKey": "job_count_and_stats.date_period",
  "timeFilterTargetKey": "job_count_and_stats.date_period",
  "timeFilterValueKey": "value"
}

export const TABLE_CONFIG = {
  "pagination": true,
  "fillEmptyRows": true,
  "dynamicColumns": true,
  "dynamicRows": false,
  "currencyTargetKey": "job_count_and_stats.currency",
  "currencyValueKey": "value",
  "columns": [
    {
      "title": "Date",
      "dataTargetKey": "job_count_and_stats.date_value",
      "dataValueKey": "value"
    },
    {
      "title": "$$1",
      "dataTargetKey": "job_count_and_stats.dimension_1",
      "dataValueKey": "value",
      "type": "number"
    },
    {
      "title": "$$2",
      "dataTargetKey": "job_count_and_stats.dimension_2",
      "dataValueKey": "value",
      "type": "number"
    },
    {
      "title": "$$1 vs $$2 ratio",
      "dataTargetKey": "ratio",
      "dataValueKey": "value",
      "type": "number"
    }
  ],
  "lookerFilters": [
    {
      "name": "job_count_and_stats.parameter_1"
    },
    {
      "name": "job_count_and_stats.parameter_2"
    }
  ],
  "units": [...UNITS_CONFIG]
}

export const processWidgetData = (data, config) => {
  if (!data?.length || !config) return []

  const processedData = data
    .filter(item => Boolean(item[config.xAxisKey]))
    .map(item => {
      const xAxisValue = item[config.xAxisKey]
      const currency = data.find(item => !!item[config.currencyTargetKey])
      const currencyEntry = {
        [config.currencyTargetKey]: {
          [config.currencyValueKey]: currency[config.currencyTargetKey]
        }
      }
      const dataColumns = config.dataColumns.reduce((acc, col) => {
        const value = item[col.dataTargetKey]
        return {
          ...acc,
          [col.dataTargetKey]: {
            [col.dataValueKey]: value
          }
        }
      }, {})

      return {
        ...item,
        ...dataColumns,
        ...currencyEntry,
        [config.xAxisKey]: {
          [config.xAxisValueKey]: xAxisValue,
        },

      }
    })

  return processedData
}

export const processTableData = (data, config) => {
  if (!data?.length || !config) return []
  const currency = data.find(item => !!item[config.currencyTargetKey])
  const currencyEntry = {
    [config.currencyTargetKey]: {
      [config.currencyValueKey]: currency[config.currencyTargetKey]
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

export const COMPARE_CONFIG_MAP = {
  view: DETAILED_INSIGHT_VIEW,
  sorts: [
    `${DETAILED_INSIGHT_VIEW}.date_value desc`,
  ],
  fields: [
    `${DETAILED_INSIGHT_VIEW}.dimension_1`,
    `${DETAILED_INSIGHT_VIEW}.dimension_2`,
    `${DETAILED_INSIGHT_VIEW}.date_value`,
    `${DETAILED_INSIGHT_VIEW}.date_value_report`,
    `${DETAILED_INSIGHT_VIEW}.currency`
  ],
  dynamicFields: {
    ui: {
      chart: "[{\"category\":\"table_calculation\",\"expression\":\"${job_count_and_stats.dimension_1} / ${job_count_and_stats.dimension_2}\",\"label\":\"Ratio_temp\",\"value_format\":null,\"value_format_name\":null,\"_kind_hint\":\"measure\",\"table_calculation\":\"ratio_temp\",\"_type_hint\":\"number\"},{\"category\":\"table_calculation\",\"expression\":\"${ratio_temp}/max(${ratio_temp})\",\"label\":\"Ratio\",\"value_format\":null,\"value_format_name\":\"decimal_2\",\"_kind_hint\":\"measure\",\"table_calculation\":\"ratio\",\"_type_hint\":\"number\"}]",
      table: "[{\"category\":\"table_calculation\",\"expression\":\"${job_count_and_stats.dimension_1} / ${job_count_and_stats.dimension_2}\",\"label\":\"Ratio_temp\",\"value_format\":null,\"value_format_name\":null,\"_kind_hint\":\"measure\",\"table_calculation\":\"ratio_temp\",\"_type_hint\":\"number\"},{\"category\":\"table_calculation\",\"expression\":\"${ratio_temp}/max(${ratio_temp})\",\"label\":\"Ratio\",\"value_format\":null,\"value_format_name\":\"decimal_2\",\"_kind_hint\":\"measure\",\"table_calculation\":\"ratio\",\"_type_hint\":\"number\"}]",
    },
    download: {
      chart: "[{\"category\":\"table_calculation\",\"expression\":\"${job_count_and_stats.dimension_1} / ${job_count_and_stats.dimension_2}\",\"label\":\"Ratio_temp\",\"value_format\":null,\"value_format_name\":null,\"_kind_hint\":\"measure\",\"table_calculation\":\"ratio_temp\",\"_type_hint\":\"number\"},{\"category\":\"table_calculation\",\"expression\":\"${ratio_temp}/max(${ratio_temp})\",\"label\":\"Ratio\",\"value_format\":null,\"value_format_name\":\"decimal_2\",\"_kind_hint\":\"measure\",\"table_calculation\":\"ratio\",\"_type_hint\":\"number\"}]",
      table: "[{\"category\":\"table_calculation\",\"expression\":\"${job_count_and_stats.dimension_1} / ${job_count_and_stats.dimension_2}\",\"label\":\"Ratio_temp\",\"value_format\":null,\"value_format_name\":null,\"_kind_hint\":\"measure\",\"table_calculation\":\"ratio_temp\",\"_type_hint\":\"number\"},{\"category\":\"table_calculation\",\"expression\":\"${ratio_temp}/max(${ratio_temp})\",\"label\":\"Ratio\",\"value_format\":null,\"value_format_name\":\"decimal_2\",\"_kind_hint\":\"measure\",\"table_calculation\":\"ratio\",\"_type_hint\":\"number\"}]",
    },
  },
  vis_config: {
    chart: {
      "hidden_fields": [
        "ratio_temp",
        `${DETAILED_INSIGHT_VIEW}.date_value`
      ],
      "hidden_pivots": {},
      "show_view_names": false
    },
    table: {
      "hidden_fields": [
        "ratio_temp",
        `${DETAILED_INSIGHT_VIEW}.date_value`
      ],
      "hidden_pivots": {},
      "show_view_names": false
    }
  },
  filterMap: {
    global: {
      [LOOKER_FILTER_KEYS.ACCOUNT_ID]: `${DETAILED_INSIGHT_VIEW}.account_id`,
      [LOOKER_FILTER_KEYS.SUB_ACCOUNT_ID]: `${DETAILED_INSIGHT_VIEW}.sub_account_id`,
      [LOOKER_FILTER_KEYS.AGENCY_ID]: `${DETAILED_INSIGHT_VIEW}.agency_id`,
      [LOOKER_FILTER_KEYS.CLIENT_ID]: `${DETAILED_INSIGHT_VIEW}.client_id`,
      [LOOKER_FILTER_KEYS.CAMPAIGN_ID]: `${DETAILED_INSIGHT_VIEW}.campaign_id`,
      [LOOKER_FILTER_KEYS.JOB_GROUP_ID]: `${DETAILED_INSIGHT_VIEW}.job_group_id`,
      [LOOKER_FILTER_KEYS.DATE]: `${DETAILED_INSIGHT_VIEW}.date_filter`,
      [LOOKER_FILTER_KEYS.CURRENCY_RATE]: `${DETAILED_INSIGHT_VIEW}.currency_rate`,
      [LOOKER_FILTER_KEYS.EXCHANGE_VISIBILITY]: `${DETAILED_INSIGHT_VIEW}.exchange_visibility`,
    },
    advanced: {
      "campaignName": `${DETAILED_INSIGHT_VIEW}.campaign_name`,
      "jobTitle": `${DETAILED_INSIGHT_VIEW}.job_title`,
      "jobGroup": `${DETAILED_INSIGHT_VIEW}.job_group_name`,
      "publisherName": `${DETAILED_INSIGHT_VIEW}.publisher_name`,
      "publisherType": `${DETAILED_INSIGHT_VIEW}.publisher_type`,
      "jobCity": `${DETAILED_INSIGHT_VIEW}.job_city`,
      "jobState": `${DETAILED_INSIGHT_VIEW}.job_state`,
      "jobCountry": `${DETAILED_INSIGHT_VIEW}.job_country`,
      "jobZip": `${DETAILED_INSIGHT_VIEW}.job_zip`,
      "jobRefNumber": `${DETAILED_INSIGHT_VIEW}.job_ref_number`,
      "jobCategory": `${DETAILED_INSIGHT_VIEW}.job_category`,
      "jobCompany": `${DETAILED_INSIGHT_VIEW}.job_company`,
    },
    local: {
      [FILTER_CONFIG.filtersToUpdate[0].name]: `${DETAILED_INSIGHT_VIEW}.parameter_1` || "Clicks",
      [FILTER_CONFIG.filtersToUpdate[1].name]: `${DETAILED_INSIGHT_VIEW}.parameter_2` || "CPA",
      // "datePeriod": `${DETAILED_INSIGHT_VIEW}.date_period`,
      // "weekStartDayParam": `${DETAILED_INSIGHT_VIEW}.week_start_day_param`
    },
    job: ["cif"]
  },
  filterPayload: {
    "sorts": [
      "filter_data.sortBy",
      "filter_data.attributes"
    ]
  },
  filterConfig: FILTER_CONFIG,
  widgetConfig: WIDGET_CONFIG,
  widgetDataProcessor: processWidgetData,
  tableConfig: TABLE_CONFIG,
  tableDataProcessor: processTableData,
  component: CompareWidget
}
