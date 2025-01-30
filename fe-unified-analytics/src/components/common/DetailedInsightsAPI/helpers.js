import { LOOKER_FILTER_KEYS } from "../../../constants/AppConstants";
import { getModel } from "../../../utils/helpers";

export const getLookerFilterWithoutDashboardId = (lookerFilter) => {
  if (!lookerFilter) return {};
  const lookerFilterCopy = { ...lookerFilter };
  delete lookerFilterCopy[LOOKER_FILTER_KEYS.DASHBOARD_ID];
  return lookerFilterCopy;
};

export const buildFilterPayload = ({
  filters
}) => {
  const payload = {
    "model": "ui_client_dashboard_pre_prod",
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

export const buildPayload = ({
  filters,
  models,
  config
}) => {
  console.log({ filters })
  if (!config || !models || !filters) return null

  return {
    "model": getModel(models),
    "fields": [
      "view_more_hiring_funnel.attribute",
      "view_more_hiring_funnel.attribute_values",
      "view_more_hiring_funnel.drop_from_previous",
      "view_more_hiring_funnel.conversion_from_prev",
      // "view_more_hiring_funnel.cost_per_event",
      "view_more_hiring_funnel.spend",
      "view_more_hiring_funnel.currency"
    ],
    "dynamic_fields": "[{\"category\":\"table_calculation\",\"expression\":\"${view_more_hiring_funnel.spend}/${view_more_hiring_funnel.attribute_values}\",\"label\":\"Cost Per Event\",\"value_format\":null,\"value_format_name\":\"decimal_2\",\"_kind_hint\":\"measure\",\"table_calculation\":\"cost_per_event\",\"_type_hint\":\"number\"},{\"category\":\"table_calculation\",\"expression\":\"${view_more_hiring_funnel.attribute_values}/offset(${view_more_hiring_funnel.attribute_values},-1)\",\"label\":\"Conversion from previous state\",\"value_format\":null,\"value_format_name\":\"percent_2\",\"_kind_hint\":\"measure\",\"table_calculation\":\"conversion_from_prev\",\"_type_hint\":\"number\"},{\"category\":\"table_calculation\",\"expression\":\"if(offset(${view_more_hiring_funnel.attribute_values}, -1) < ${view_more_hiring_funnel.attribute_values}, null, abs((offset(${view_more_hiring_funnel.attribute_values},-1)-${view_more_hiring_funnel.attribute_values})/offset(${view_more_hiring_funnel.attribute_values},-1)))\",\"label\":\"Drop from previous state\",\"value_format\":null,\"value_format_name\":\"percent_2\",\"_kind_hint\":\"measure\",\"table_calculation\":\"drop_from_previous\",\"_type_hint\":\"number\"}]",
    "filters": {
      "view_more_hiring_funnel.account_id": filters?.[LOOKER_FILTER_KEYS.ACCOUNT_ID] || "",
      "view_more_hiring_funnel.sub_account_id": filters?.[LOOKER_FILTER_KEYS.SUB_ACCOUNT_ID] || "",
      "view_more_hiring_funnel.agency_id": filters?.[LOOKER_FILTER_KEYS.AGENCY_ID] || "",
      "view_more_hiring_funnel.client_id": filters?.[LOOKER_FILTER_KEYS.CLIENT_ID] || "",
      "view_more_hiring_funnel.client_name": "",
      "view_more_hiring_funnel.campaign_id": "",
      "view_more_hiring_funnel.campaign_name": "",
      "view_more_hiring_funnel.job_group_id": filters?.[LOOKER_FILTER_KEYS.JOB_GROUP_ID] || "",
      "view_more_hiring_funnel.job_group_name": "",
      "view_more_hiring_funnel.publisher_id": "",
      "view_more_hiring_funnel.publisher_name": "",
      "view_more_hiring_funnel.publisher_type": "",
      "view_more_hiring_funnel.date_filter": filters?.[LOOKER_FILTER_KEYS.DATE] || "this month to day",
      "view_more_hiring_funnel.attribute": filters?.[config.filtersToUpdate[0].name] || "Clicks,Applies,Hires,COE,D1S",
      "view_more_hiring_funnel.currency_rate": filters?.[LOOKER_FILTER_KEYS.CURRENCY_RATE] || "usd",
      "view_more_hiring_funnel.job_category": "",
      "view_more_hiring_funnel.job_company": "",
      "view_more_hiring_funnel.job_city": "",
      "view_more_hiring_funnel.job_country": "",
      "view_more_hiring_funnel.job_state": "",
      "view_more_hiring_funnel.joveo_city": "",
      "view_more_hiring_funnel.joveo_country": "",
      "view_more_hiring_funnel.joveo_state": "",
      "view_more_hiring_funnel.job_title": "",
      "view_more_hiring_funnel.job_zip": "",
      "view_more_hiring_funnel.job_ref_number": "",
      "view_more_hiring_funnel.cif1": "",
      "view_more_hiring_funnel.cif2": "",
      "view_more_hiring_funnel.cif3": "",
      "view_more_hiring_funnel.cif4": "",
      "view_more_hiring_funnel.cif5": "",
      "view_more_hiring_funnel.cif6": "",
      "view_more_hiring_funnel.cif7": "",
      "view_more_hiring_funnel.cif8": "",
      "view_more_hiring_funnel.cif9": "",
      "view_more_hiring_funnel.cif10": "",
      "view_more_hiring_funnel.cif11": "",
      "view_more_hiring_funnel.cif12": "",
      "view_more_hiring_funnel.cif13": "",
      "view_more_hiring_funnel.cif14": "",
      "view_more_hiring_funnel.cif15": "",
      "view_more_hiring_funnel.cif16": "",
      "view_more_hiring_funnel.cif17": "",
      "view_more_hiring_funnel.cif18": "",
      "view_more_hiring_funnel.cif19": "",
      "view_more_hiring_funnel.cif20": "",
      "view_more_hiring_funnel.cif21": "",
      "view_more_hiring_funnel.cif22": "",
      "view_more_hiring_funnel.cif23": "",
      "view_more_hiring_funnel.cif24": "",
      "view_more_hiring_funnel.cif25": "",
      "view_more_hiring_funnel.cif26": "",
      "view_more_hiring_funnel.cif27": "",
      "view_more_hiring_funnel.cif28": "",
      "view_more_hiring_funnel.cif29": "",
      "view_more_hiring_funnel.cif30": "",
      "view_more_hiring_funnel.row1": filters?.["row1"] || "",
      "view_more_hiring_funnel.row2": filters?.["row2"] || "",
      "view_more_hiring_funnel.row3": filters?.["row3"] || "",
      "view_more_hiring_funnel.row4": filters?.["row4"] || "",
      "view_more_hiring_funnel.row5": filters?.["row5"] || "",
      "view_more_hiring_funnel.row6": filters?.["row6"] || "",
      "view_more_hiring_funnel.row7": filters?.["row7"] || "",
      "view_more_hiring_funnel.row8": filters?.["row8"] || "",
      "view_more_hiring_funnel.pixel_config": "",
      "view_more_hiring_funnel.exchange_visibility": filters?.[LOOKER_FILTER_KEYS.EXCHANGE_VISIBILITY] || "CLOSE",
      "view_more_hiring_funnel.rename_to": ""
    },
    "limit": "3000",
    "pivots": [],
    "sorts": [
      "view_more_hiring_funnel.sortBy",
      "view_more_hiring_funnel.attribute_values desc"
    ],
    "subtotals": [],
    "total": null,
    "view": "view_more_hiring_funnel",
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