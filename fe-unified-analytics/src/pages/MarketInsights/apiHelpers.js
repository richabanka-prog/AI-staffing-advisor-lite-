import { LOOKER_FILTER_KEYS } from "../../constants/AppConstants";

const MARKET_INSIGHTS_MODEL = "market_insights";

export const buildCategoriesPayload = (lookerFilter) => {
  if (!Object.entries(lookerFilter || {})?.length) return null;
  let accountId, subAccountId, clientId;

  accountId = lookerFilter?.[LOOKER_FILTER_KEYS.ACCOUNT_ID] || "";
  subAccountId = lookerFilter?.[LOOKER_FILTER_KEYS.SUB_ACCOUNT_ID] || "";
  clientId = lookerFilter?.[LOOKER_FILTER_KEYS.CLIENT_ID] || "";

  const payload = {
    model: MARKET_INSIGHTS_MODEL,
    view: "category_mapping",
    fields: [
      "category_mapping.talent_profile_id",
      "category_mapping.talent_profile_label",
    ],
    filters: {
      [`category_mapping.account_id`]: accountId,
      [`category_mapping.sub_ccount_id`]: subAccountId,
      ...(clientId && {
        [`category_mapping.client_id`]: clientId,
      }),
    },
    sorts: ["category_mapping.talent_profile_label"],
    limit: -1,
    cache: true,
  };
  return payload;
};

export const buildLocationsPayload = (lookerFilter, category) => {
  if (!Object.entries(lookerFilter || {})?.length) return null;

  const payload = {
    model: MARKET_INSIGHTS_MODEL,
    view: "location_mapping",
    fields: ["location_mapping.location_id", "location_mapping.location_label"],
    filters: {
      "location_mapping.talent_profile_id": category,
    },
    sorts: ["location_mapping.location_label"],
    limit: -1,
    cache: true,
  };
  return payload;
};
