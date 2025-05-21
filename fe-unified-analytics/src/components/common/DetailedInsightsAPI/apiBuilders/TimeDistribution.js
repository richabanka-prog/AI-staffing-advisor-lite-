import TimeDistributionWidget from "../../../../widgets/Programmatic/TimeDistributionWidget"
import { LOOKER_FILTER_KEYS } from "../../../../constants/AppConstants"

export const DETAILED_INSIGHT_VIEW = "time_distribution"

export const FILTER_CONFIG = {
  title: "Performance metrics",
  inputType: "radio",
  metricTargetKey: "filter_data.attributes",
  metricValueKey: "value",
  filterTargetKey: "filter_data.keys",
  filterValueKey: "value",
  filtersToUpdate: [
    {
      name: "statsDisplayParameter",
    },
  ],
  defaultFilters: [
    {
      name: "Spend",
    },
  ],
}

export const WIDGET_CONFIG = {
  "showTitle": false,
  "title": "Time distribution on",
  "optionSelection": false,
  "viewMore": false,
  "timeSlotTargetKey": "combined_view.time_split",
  "timeSlotValueKey": "value",
  "metricTargetKey": "combined_view.dimension_1",
  "metricValueKey": "value",
  "lookerFilterKey": "popover.parameter_1"
}

export const TABLE_CONFIG = {
  "pagination": false,
  "fillEmptyRows": true,
  "dynamicRows": false,
  "dynamicColumns": false,
  "dataTargetColumn": "combined_view.dimension_1",
  "titleKey": "combined_view.dimension_selected",
  "currencyTargetKey": "combined_view.currency",
  "currencyValueKey": "value",
  "columns": [
    {
      "title": "Time vs Day",
      "dataTargetKey": "combined_view.time_split",
      "dataValueKey": "value"
    },
    {
      "title": "Sunday",
      "dataTargetKey": "Sunday|FIELD|6",
      "dataValueKey": "value",
      "applyPrefix": true,
      "type": "number"
    },
    {
      "title": "Monday",
      "dataTargetKey": "Monday|FIELD|0",
      "dataValueKey": "value",
      "applyPrefix": true,
      "type": "number"
    },
    {
      "title": "Tuesday",
      "dataTargetKey": "Tuesday|FIELD|1",
      "dataValueKey": "value",
      "applyPrefix": true,
      "type": "number"
    },
    {
      "title": "Wednesday",
      "dataTargetKey": "Wednesday|FIELD|2",
      "dataValueKey": "value",
      "applyPrefix": true,
      "type": "number"
    },
    {
      "title": "Thursday",
      "dataTargetKey": "Thursday|FIELD|3",
      "dataValueKey": "value",
      "applyPrefix": true,
      "type": "number"
    },
    {
      "title": "Friday",
      "dataTargetKey": "Friday|FIELD|4",
      "dataValueKey": "value",
      "applyPrefix": true,
      "type": "number"
    },
    {
      "title": "Saturday",
      "dataTargetKey": "Saturday|FIELD|5",
      "dataValueKey": "value",
      "applyPrefix": true,
      "type": "number"
    }
  ],
  "units": [
    {
      "name": "spend",
      "type": "currency"
    },
    {
      "name": "cta",
      "type": "percentage"
    },
    {
      "name": "cpc",
      "type": "currency"
    },
    {
      "name": "cpa",
      "type": "currency"
    },
    {
      "name": "cph",
      "type": "currency"
    },
    {
      "name": "ath",
      "type": "percentage"
    }
  ]
}

export const processWidgetData = (data, config) => {
  return data;
}

export const processTableData = (data, config) => {
  return data;
}

export const TIME_DISTRIBUTION_CONFIG_MAP = {
  view: DETAILED_INSIGHT_VIEW,
  sorts: [
    `${DETAILED_INSIGHT_VIEW}.publisher_name`,
  ],
  fields: [
    `${DETAILED_INSIGHT_VIEW}.dimension_1`,
    `${DETAILED_INSIGHT_VIEW}.dimension_2`,
    `${DETAILED_INSIGHT_VIEW}.publisher_name`,
    `${DETAILED_INSIGHT_VIEW}.currency`
  ],
  dynamicFields: {
    ui: {
      chart: "[{\"category\":\"table_calculation\",\"expression\":\"${entity_performance.dimension_1}/${entity_performance.dimension_2}\",\"label\":\"ratio_temp\",\"value_format\":null,\"value_format_name\":null,\"_kind_hint\":\"measure\",\"table_calculation\":\"ratio_temp\",\"_type_hint\":\"number\"},{\"category\":\"table_calculation\",\"expression\":\"${ratio_temp}/max(${ratio_temp})\",\"label\":\"Ratio\",\"value_format\":null,\"value_format_name\":\"decimal_2\",\"_kind_hint\":\"measure\",\"table_calculation\":\"ratio\",\"_type_hint\":\"number\"}]",
      table: "[{\"category\":\"table_calculation\",\"expression\":\"${entity_performance.dimension_1}/${entity_performance.dimension_2}\",\"label\":\"ratio_temp\",\"value_format\":null,\"value_format_name\":null,\"_kind_hint\":\"measure\",\"table_calculation\":\"ratio_temp\",\"_type_hint\":\"number\"},{\"category\":\"table_calculation\",\"expression\":\"${ratio_temp}/max(${ratio_temp})\",\"label\":\"Ratio\",\"value_format\":null,\"value_format_name\":\"decimal_2\",\"_kind_hint\":\"measure\",\"table_calculation\":\"ratio\",\"_type_hint\":\"number\"}]",
    },
    download: {
      chart: "",
      table: "[{\"category\":\"table_calculation\",\"expression\":\"${entity_performance.dimension_1}/${entity_performance.dimension_2}\",\"label\":\"ratio_temp\",\"value_format\":null,\"value_format_name\":null,\"_kind_hint\":\"measure\",\"table_calculation\":\"ratio_temp\",\"_type_hint\":\"number\"},{\"category\":\"table_calculation\",\"expression\":\"${ratio_temp}/max(${ratio_temp})\",\"label\":\"Ratio\",\"value_format\":null,\"value_format_name\":\"decimal_2\",\"_kind_hint\":\"measure\",\"table_calculation\":\"ratio\",\"_type_hint\":\"number\"}]",
    }
  },
  vis_config: {
    chart: {
      "hidden_fields": [
        "ratio_temp",
        "ratio"
      ],
      "hidden_pivots": {},
      "show_view_names": false,
      "show_row_numbers": true
    },
    table: {
      "hidden_fields": [
        "ratio_temp"
      ],
      "hidden_pivots": {},
      "show_view_names": false,
      "show_row_numbers": true
    }
  },
  filterMap: {
    global: {
      [LOOKER_FILTER_KEYS.ACCOUNT_ID]: `sub_accounts.account_id`,
      [LOOKER_FILTER_KEYS.SUB_ACCOUNT_ID]: `sub_accounts.sub_account_id`,
      [LOOKER_FILTER_KEYS.AGENCY_ID]: `${DETAILED_INSIGHT_VIEW}.agency_id`,
      [LOOKER_FILTER_KEYS.CLIENT_ID]: `${DETAILED_INSIGHT_VIEW}.client_id`,
      [LOOKER_FILTER_KEYS.CAMPAIGN_ID]: `${DETAILED_INSIGHT_VIEW}.campaign_id`,
      [LOOKER_FILTER_KEYS.JOB_GROUP_ID]: `${DETAILED_INSIGHT_VIEW}.job_group_id`,
      [LOOKER_FILTER_KEYS.DATE]: `${DETAILED_INSIGHT_VIEW}.date_filter`,
      [LOOKER_FILTER_KEYS.CURRENCY_RATE]: `${DETAILED_INSIGHT_VIEW}.currency_rate`,
      [LOOKER_FILTER_KEYS.EXCHANGE_VISIBILITY]: `${DETAILED_INSIGHT_VIEW}.exchange_visibility`,
    },
    advanced: {
      "campaignName": `campaign_info.campaign_name`,
      "jobTitle": `${DETAILED_INSIGHT_VIEW}.job_title`,
      "jobGroup": `jg_info.job_group_name`,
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
    },
    job: ["cif"],
    additional: {
      [`${DETAILED_INSIGHT_VIEW}.publisher_name`]: "-NULL"
    }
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
  component: TimeDistributionWidget
}
