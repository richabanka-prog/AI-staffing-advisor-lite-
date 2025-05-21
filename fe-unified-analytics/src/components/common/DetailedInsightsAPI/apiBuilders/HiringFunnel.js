import HiringFunnelWidget from "../../../../widgets/Programmatic/Legacy/HiringFunnelWidget";
import { LOOKER_FILTER_KEYS } from "../../../../constants/AppConstants";

export const DETAILED_INSIGHT_VIEW = "view_more_hiring_funnel";

export const FILTER_CONFIG = {
  title: "Funnel metrics",
  inputType: "checkbox",
  maxSelection: 8,
  selectionText: "Maximum selection : 8",
  combineFilterValues: true,
  getInitFiltersFromData: true,
  updateFilterOnLoad: true,
  metricTargetKey: "filter_data.attributes",
  metricValueKey: "value",
  filterTargetKey: "filter_data.keys",
  filterValueKey: "value",
  filtersToUpdate: [
    {
      name: "statSelection",
    },
  ],
};

export const WIDGET_CONFIG = {
  showTitle: true,
  title: "Hiring funnel",
  viewMore: false,
  showLogScale: true,
  "currencyTargetKey": "view_more_hiring_funnel.currency",
  "currencyValueKey": "value",
  dataConfig: {
    titleTargetKey: "view_more_hiring_funnel.attribute",
    titleValueKey: "value",
    statTargetKey: "view_more_hiring_funnel.attribute_values",
    statValueKey: "value",
    dropTargetKey: "drop_from_previous",
    dropValueKey: "value",
    conversionTargetKey: "conversion_from_prev",
    conversionValueKey: "value",
    convertDropToPercentage: true,
    convertConversionToPercentage: true,
  },
};

export const TABLE_CONFIG = {
  pagination: false,
  fillEmptyRows: true,
  maxRows: 8,
  dynamicRows: true,
  dynamicColumns: false,
  currencyTargetKey: "view_more_hiring_funnel.currency",
  currencyValueKey: "value",
  columns: [
    {
      title: "Funnel metric",
      dataTargetKey: "view_more_hiring_funnel.attribute",
      dataValueKey: "value",
    },
    {
      title: "Number of events",
      dataTargetKey: "view_more_hiring_funnel.attribute_values",
      dataValueKey: "value",
      type: "number"
    },
    {
      title: "Cost per event",
      dataTargetKey: "cost_per_event",
      dataValueKey: "value",
      type: "currency",
    },
    {
      title: "Drop from previous stage",
      dataTargetKey: "drop_from_previous",
      dataValueKey: "rendered",
      type: "percentage",
      convertToPercentage: true
    },
    {
      title: "Conversion from previous stage",
      dataTargetKey: "conversion_from_prev",
      dataValueKey: "rendered",
      type: "percentage",
      convertToPercentage: true
    },
  ],
};

export const processWidgetData = (data, config) => {
  if (!data?.length || !config) return []

  const processedData = data.map(item => {
    const title = item[config.dataConfig.titleTargetKey]
    const value = item[config.dataConfig.statTargetKey]
    let dropFromPrevious = item[config.dataConfig.dropTargetKey]
    let conversionFromPrevious = item[config.dataConfig.conversionTargetKey]
    if (config.dataConfig.convertDropToPercentage) {
      dropFromPrevious = `${(dropFromPrevious * 100).toFixed(2)}%`
    }
    if (config.dataConfig.convertConversionToPercentage) {
      conversionFromPrevious = `${(conversionFromPrevious * 100).toFixed(2)}%`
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
          [col.dataValueKey]: col.convertToPercentage ? (!!value ? `${(value * 100).toFixed(2)}%` : value) : value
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

export const HIRING_FUNNEL_CONFIG_MAP = {
  view: DETAILED_INSIGHT_VIEW,
  sorts: [
    `${DETAILED_INSIGHT_VIEW}.sortBy`,
    `${DETAILED_INSIGHT_VIEW}.attribute_values desc`
  ],
  fields: [
    `${DETAILED_INSIGHT_VIEW}.attribute`,
    `${DETAILED_INSIGHT_VIEW}.attribute_values`,
    // `${DETAILED_INSIGHT_VIEW}.drop_from_previous`,
    // `${DETAILED_INSIGHT_VIEW}.conversion_from_prev`,
    `${DETAILED_INSIGHT_VIEW}.spend`,
    `${DETAILED_INSIGHT_VIEW}.currency`,
    `${DETAILED_INSIGHT_VIEW}.sortBy`
  ],
  dynamicFields: {
    ui: {
      chart: "[{\"category\":\"table_calculation\",\"expression\":\"${view_more_hiring_funnel.spend}/${view_more_hiring_funnel.attribute_values}\",\"label\":\"Cost Per Event\",\"value_format\":null,\"value_format_name\":\"decimal_2\",\"_kind_hint\":\"measure\",\"table_calculation\":\"cost_per_event\",\"_type_hint\":\"number\"},{\"category\":\"table_calculation\",\"expression\":\"${view_more_hiring_funnel.attribute_values}/offset(${view_more_hiring_funnel.attribute_values},-1)\",\"label\":\"Conversion from previous state\",\"value_format\":null,\"value_format_name\":\"percent_2\",\"_kind_hint\":\"measure\",\"table_calculation\":\"conversion_from_prev\",\"_type_hint\":\"number\"},{\"category\":\"table_calculation\",\"expression\":\"if(offset(${view_more_hiring_funnel.attribute_values}, -1) < ${view_more_hiring_funnel.attribute_values}, null, abs((offset(${view_more_hiring_funnel.attribute_values},-1)-${view_more_hiring_funnel.attribute_values})/offset(${view_more_hiring_funnel.attribute_values},-1)))\",\"label\":\"Drop from previous state\",\"value_format\":null,\"value_format_name\":\"percent_2\",\"_kind_hint\":\"measure\",\"table_calculation\":\"drop_from_previous\",\"_type_hint\":\"number\"}]",
      table: "[{\"category\":\"table_calculation\",\"expression\":\"${view_more_hiring_funnel.spend}/${view_more_hiring_funnel.attribute_values}\",\"label\":\"Cost Per Event\",\"value_format\":null,\"value_format_name\":\"decimal_2\",\"_kind_hint\":\"measure\",\"table_calculation\":\"cost_per_event\",\"_type_hint\":\"number\"},{\"category\":\"table_calculation\",\"expression\":\"${view_more_hiring_funnel.attribute_values}/offset(${view_more_hiring_funnel.attribute_values},-1)\",\"label\":\"Conversion from previous state\",\"value_format\":null,\"value_format_name\":\"percent_2\",\"_kind_hint\":\"measure\",\"table_calculation\":\"conversion_from_prev\",\"_type_hint\":\"number\"},{\"category\":\"table_calculation\",\"expression\":\"if(offset(${view_more_hiring_funnel.attribute_values}, -1) < ${view_more_hiring_funnel.attribute_values}, null, abs((offset(${view_more_hiring_funnel.attribute_values},-1)-${view_more_hiring_funnel.attribute_values})/offset(${view_more_hiring_funnel.attribute_values},-1)))\",\"label\":\"Drop from previous state\",\"value_format\":null,\"value_format_name\":\"percent_2\",\"_kind_hint\":\"measure\",\"table_calculation\":\"drop_from_previous\",\"_type_hint\":\"number\"}]",
    },
    download: {
      chart: "[{\"category\":\"table_calculation\",\"expression\":\"${view_more_hiring_funnel.spend}/${view_more_hiring_funnel.attribute_values}\",\"label\":\"Cost Per Event\",\"value_format\":null,\"value_format_name\":\"decimal_2\",\"_kind_hint\":\"measure\",\"table_calculation\":\"cost_per_event\",\"_type_hint\":\"number\"},{\"category\":\"table_calculation\",\"expression\":\"${view_more_hiring_funnel.attribute_values}/offset(${view_more_hiring_funnel.attribute_values},-1)\",\"label\":\"Conversion from previous state\",\"value_format\":null,\"value_format_name\":\"percent_2\",\"_kind_hint\":\"measure\",\"table_calculation\":\"conversion_from_prev\",\"_type_hint\":\"number\"},{\"category\":\"table_calculation\",\"expression\":\"if(offset(${view_more_hiring_funnel.attribute_values}, -1) < ${view_more_hiring_funnel.attribute_values}, null, abs((offset(${view_more_hiring_funnel.attribute_values},-1)-${view_more_hiring_funnel.attribute_values})/offset(${view_more_hiring_funnel.attribute_values},-1)))\",\"label\":\"Drop from previous state\",\"value_format\":null,\"value_format_name\":\"percent_2\",\"_kind_hint\":\"measure\",\"table_calculation\":\"drop_from_previous\",\"_type_hint\":\"number\"}]",
      table: "[{\"category\":\"table_calculation\",\"expression\":\"${view_more_hiring_funnel.spend}/${view_more_hiring_funnel.attribute_values}\",\"label\":\"Cost Per Event\",\"value_format\":null,\"value_format_name\":\"decimal_2\",\"_kind_hint\":\"measure\",\"table_calculation\":\"cost_per_event\",\"_type_hint\":\"number\"},{\"category\":\"table_calculation\",\"expression\":\"${view_more_hiring_funnel.attribute_values}/offset(${view_more_hiring_funnel.attribute_values},-1)\",\"label\":\"Conversion from previous state\",\"value_format\":null,\"value_format_name\":\"percent_2\",\"_kind_hint\":\"measure\",\"table_calculation\":\"conversion_from_prev\",\"_type_hint\":\"number\"},{\"category\":\"table_calculation\",\"expression\":\"if(offset(${view_more_hiring_funnel.attribute_values}, -1) < ${view_more_hiring_funnel.attribute_values}, null, abs((offset(${view_more_hiring_funnel.attribute_values},-1)-${view_more_hiring_funnel.attribute_values})/offset(${view_more_hiring_funnel.attribute_values},-1)))\",\"label\":\"Drop from previous state\",\"value_format\":null,\"value_format_name\":\"percent_2\",\"_kind_hint\":\"measure\",\"table_calculation\":\"drop_from_previous\",\"_type_hint\":\"number\"}]",
    }
  },
  vis_config: {
    chart: {
      "hidden_fields": [
        `${DETAILED_INSIGHT_VIEW}.sortBy`,
        `${DETAILED_INSIGHT_VIEW}.spend`
      ],
      "hidden_pivots": {},
      "show_view_names": false
    },
    table: {
      "hidden_fields": [
        `${DETAILED_INSIGHT_VIEW}.sortBy`,
        `${DETAILED_INSIGHT_VIEW}.spend`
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
      [FILTER_CONFIG.filtersToUpdate[0].name]: `${DETAILED_INSIGHT_VIEW}.attribute`,
    },
    job: ["cif", "row"]
  },
  filterPayload: {
    "sorts": [
      "filter_data.value desc"
    ],
  },
  filterConfig: FILTER_CONFIG,
  widgetConfig: WIDGET_CONFIG,
  widgetDataProcessor: processWidgetData,
  tableConfig: TABLE_CONFIG,
  tableDataProcessor: processTableData,
  component: HiringFunnelWidget
}
