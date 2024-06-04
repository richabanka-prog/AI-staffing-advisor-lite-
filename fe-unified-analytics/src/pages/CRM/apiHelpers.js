import {
  COMMON_GLOBAL_FILTERS,
  CRM_IDENTIFIERS,
  LOOKER_FILTER_KEYS,
} from "../../constants/AppConstants";

const COUNTRY_ID = "crm_talent_pool_data.country";
const CAMPAIGN_FIELD_ID = "crm_engagement_rate.campaign";

export const getFiltersForDashboard = (filters) => {
  const csFilterKeys = [
    ...CRM_IDENTIFIERS.globalFilters,
    ...COMMON_GLOBAL_FILTERS.filter(
      (item) =>
        ![
          LOOKER_FILTER_KEYS.DASHBOARD_ID,
          LOOKER_FILTER_KEYS.FILTER_ID,
        ].includes(item)
    ),
  ];

  const csFilters = csFilterKeys.reduce((acc, key) => {
    if (!!filters?.[key]) {
      acc[key] = filters[key];
    }
    return acc;
  }, {});

  return csFilters;
};

export const buildCountryListPayload = (filters) => {
  const payload = {
    model: "crm",
    view: "crm_talent_pool_data",
    fields: [COUNTRY_ID],
    filters: {
      "crm_talent_pool_data.created_date":
        filters["crm_talent_pool_data.created_date"] || "this month",
      [COUNTRY_ID]: "-NULL",
    },
    sorts: [COUNTRY_ID],
    limit: -1,
    cache: true,
  };
  return payload;
};

export const buildCampaignListPayload = (filters) => {
  const payload = {
    model: "crm",
    view: "crm_engagement_rate",
    fields: [CAMPAIGN_FIELD_ID],
    filters: {
      "crm_engagement_rate.date_date":
        filters["crm_engagement_rate.date_date"] || "this month",
      [CAMPAIGN_FIELD_ID]: "-NULL",
    },
    sorts: [CAMPAIGN_FIELD_ID],
    limit: -1,
    cache: true,
  };
  return payload;
};
