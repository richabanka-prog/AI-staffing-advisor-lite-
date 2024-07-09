import { AMAZON_DEMO_AGENCY_ID, DATE_OPTIONS, LOOKER_FILTER_KEYS } from "../../constants/AppConstants";
import { HIRING_FUNNEL_CONFIG_HOME } from "../../configs/Programmatic/HiringFunnel";
import { getModel } from "../../utils/helpers";

export const getLookerFilterWithoutDashboardId = (lookerFilter) => {
  if (!lookerFilter) return {};
  const lookerFilterCopy = { ...lookerFilter };
  delete lookerFilterCopy[LOOKER_FILTER_KEYS.DASHBOARD_ID];
  return lookerFilterCopy;
};

export const LOOKER_KEYS_CONV = {
  "accountId": "account_id",
  "subAccountId": "sub_account_id",
  "agencyId": "agency_id",
  "clientId": "client_id",
  "campaignId": "campaign_id",
  "jobgroupId": "job_group_id",
  "Date": "event_publisher_date"
}

export const getLookFilters = (filters, conversionMap = LOOKER_KEYS_CONV) => {
  const finalFilters = {}
  for (let [key, value] of Object.entries(filters)) {
    if (!!conversionMap[key]) {
      finalFilters[`filter_data.${conversionMap[key]}`] = value
    }
  }
  if (!filters['Date']) {
    const thisMonth = DATE_OPTIONS.find(item => item.key === 'this month');
    finalFilters[`filter_data.event_publisher_date`] = thisMonth.getDateFilterString();
  }
  return finalFilters
}

const getFields = (dbDetails) => {
  const fields = [
    "filter_data.attributes",
    "filter_data.attribute_group",
    "filter_data.attribute_label",
  ];

  if (dbDetails?.dashboardKey === HIRING_FUNNEL_CONFIG_HOME.viewMoreDbKey) {
    fields.push("filter_data.value");
  } else {
    fields.push("filter_data.sortBy");
  }

  return fields;
};

export const buildFilterDataPayload = ({
  dbDetails,
  globalFilters
}) => {
  const sorts =
    dbDetails?.dashboardKey === HIRING_FUNNEL_CONFIG_HOME.viewMoreDbKey
      ? ["filter_data.value desc"]
      : ["filter_data.sortBy", "filter_data.attributes"];
  const payload = {
    model: getModel(),
    view: "filter_data",
    fields: getFields(dbDetails?.filterConfigKey),
    pivots: null,
    fill_fields: null,
    filters: {
      ...getLookFilters(globalFilters),
      "filter_data.view_more_filter": dbDetails?.filterConfigKey,
      "filter_data.rename_to": globalFilters?.[LOOKER_FILTER_KEYS.ACCOUNT_ID] === AMAZON_DEMO_AGENCY_ID ? AMAZON_DEMO_AGENCY_ID : "",
    },
    sorts,
    limit: "100",
    column_limit: "100",
    total: false,
    row_total: null,
    subtotals: null,
  };
  return payload
}

export const buildViewMoreDataPayload = ({
  dbDetails,
  globalFilters
}) => {
  const payload = {
    "model": "ui_client_dashboard_pre_prod",
    "view": "view_more_hiring_funnel",
    "fields": [
      "view_more_hiring_funnel.attribute",
      "view_more_hiring_funnel.attribute_values",
      "view_more_hiring_funnel.spend",
      "view_more_hiring_funnel.currency"
    ],
    "pivots": null,
    "fill_fields": null,
    "filters": {
      "view_more_hiring_funnel.agency_id": "uber",
      "view_more_hiring_funnel.attribute": "Clicks,Apply Start - Application Form Event,Applies,Apply Starts,Candidate Question,Ta App Review - External Portal,Dispositioned Candidates-Ta Reviewed; Not Selected,Shortlist",
      "view_more_hiring_funnel.campaign_id": "",
      "view_more_hiring_funnel.campaign_name": "",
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
      "view_more_hiring_funnel.client_id": "18457b0e-361a-4ad5-88e3-9be503cfcc2b",
      "view_more_hiring_funnel.client_name": "",
      "view_more_hiring_funnel.currency_rate": "usd",
      "view_more_hiring_funnel.date_filter": "2024-06-01 00:00:00 to 2024-06-25 23:59:59",
      "view_more_hiring_funnel.exchange_visibility": "",
      "view_more_hiring_funnel.job_category": "",
      "view_more_hiring_funnel.job_city": "",
      "view_more_hiring_funnel.job_company": "",
      "view_more_hiring_funnel.job_country": "",
      "view_more_hiring_funnel.job_group_id": "",
      "view_more_hiring_funnel.job_group_name": "",
      "view_more_hiring_funnel.job_ref_number": "",
      "view_more_hiring_funnel.job_state": "",
      "view_more_hiring_funnel.job_title": "",
      "view_more_hiring_funnel.job_zip": "",
      "view_more_hiring_funnel.joveo_city": "",
      "view_more_hiring_funnel.joveo_country": "",
      "view_more_hiring_funnel.joveo_state": "",
      "view_more_hiring_funnel.pixel_config": "{\"width\":1792}",
      "view_more_hiring_funnel.publisher_id": "",
      "view_more_hiring_funnel.publisher_name": "",
      "view_more_hiring_funnel.publisher_type": "",
      "view_more_hiring_funnel.rename_to": "",
      "view_more_hiring_funnel.row1": "Clicks",
      "view_more_hiring_funnel.row2": "Apply Start - Application Form Event",
      "view_more_hiring_funnel.row3": "Applies",
      "view_more_hiring_funnel.row4": "Apply Starts",
      "view_more_hiring_funnel.row5": "Candidate Question",
      "view_more_hiring_funnel.row6": "Ta App Review - External Portal",
      "view_more_hiring_funnel.row7": "Dispositioned Candidates-Ta Reviewed; Not Selected",
      "view_more_hiring_funnel.row8": "Shortlist"
    },
    "sorts": [
      "view_more_hiring_funnel.sortBy",
      "view_more_hiring_funnel.attribute_values desc"
    ],
    "limit": "100",
    "column_limit": "100",
    "total": false,
    "row_total": null,
    "subtotals": null
  }
  return payload
}

export const buildViewMoreTableDataPayload = ({
  dbDetails,
  globalFilters
}) => {
  const sorts =
    dbDetails?.dashboardKey === HIRING_FUNNEL_CONFIG_HOME.viewMoreDbKey
      ? ["filter_data.value desc"]
      : ["filter_data.sortBy", "filter_data.attributes"];
  const payload = {
    model: getModel(),
    view: "filter_data",
    fields: getFields(dbDetails?.filterConfigKey),
    pivots: null,
    fill_fields: null,
    filters: {
      ...getLookFilters(globalFilters),
      "filter_data.view_more_filter": dbDetails?.filterConfigKey,
      "filter_data.rename_to": globalFilters?.[LOOKER_FILTER_KEYS.ACCOUNT_ID] === AMAZON_DEMO_AGENCY_ID ? AMAZON_DEMO_AGENCY_ID : "",
    },
    sorts,
    limit: "100",
    column_limit: "100",
    total: false,
    row_total: null,
    subtotals: null,
  };
  return payload
}
