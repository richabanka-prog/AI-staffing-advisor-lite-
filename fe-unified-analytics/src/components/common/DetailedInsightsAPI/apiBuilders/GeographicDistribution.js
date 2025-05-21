import GeographicDistributionWidget from "../../../../widgets/Programmatic/GeographicDistributionWidget"
import { LOOKER_FILTER_KEYS } from "../../../../constants/AppConstants"

export const DETAILED_INSIGHT_VIEW = "geographic_distribution"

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
  "title": "Geographic distribution on",
  "optionSelection": false,
  "countrySelection": false,
  "countryTargetKey": "view_geographical_events.joveo_country",
  "countryValueKey": "value",
  "stateTargetKey": "view_geographical_events.joveo_state",
  "stateValueKey": "value",
  "hcTargetKey": "view_geographical_events.hc_key",
  "hcValueKey": "value",
  "metricTargetKey": "view_geographical_events.dimension_1",
  "metricValueKey": "value",
  "countryFilter": true,
  "lookerFilters": [
    {
      "key": "country",
      "filterTargetKey": "view_geographical_events.joveo_country",
      "filterValueKey": "value"
    }
  ],
  "filtersToUpdate": [
    {
      "name": "countryFilter"
    }
  ],
  "viewMore": false
}

export const TABLE_CONFIG = {
  "pagination": false,
  "fillEmptyRows": true,
  "dynamicColumns": true,
  "dynamicRows": false,
  "currencyTargetKey": "view_geographical_events.currency",
  "currencyValueKey": "value",
  "columns": [
    {
      "title": "Joveo State",
      "dataTargetKey": "view_geographical_events.joveo_state",
      "dataValueKey": "value"
    },
    {
      "title": "$$1",
      "dataTargetKey": "view_geographical_events.dimension_1",
      "dataValueKey": "value",
      "type": "number"
    }
  ],
  "lookerFilters": [
    {
      "name": "view_geographical_events.parameter_1"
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

export const GEOGRAPHIC_DISTRIBUTION_CONFIG_MAP = {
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
  component: GeographicDistributionWidget
}