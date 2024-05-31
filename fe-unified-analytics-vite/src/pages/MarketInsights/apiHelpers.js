import { LOOKER_FILTER_KEYS } from "../../constants/AppConstants";

const MARKET_INSIGHTS_MODEL = "market_insights";
const MARKET_INSIGHTS_VIEW = "inbound_norm_jobs";

export const buildCategoriesPayload = (lookerFilter) => {
  if (!Object.entries(lookerFilter || {})?.length) return null;
  let agencyId, clientId, campaignId, jobGroupId;

  agencyId = lookerFilter?.[LOOKER_FILTER_KEYS.AGENCY_ID] || "";
  clientId = lookerFilter?.[LOOKER_FILTER_KEYS.CLIENT_ID] || "";
  campaignId = lookerFilter?.[LOOKER_FILTER_KEYS.CAMPAIGN_ID] || "";
  jobGroupId = lookerFilter?.[LOOKER_FILTER_KEYS.JOB_GROUP_ID] || "";

  const payload = {
    model: MARKET_INSIGHTS_MODEL,
    view: MARKET_INSIGHTS_VIEW,
    fields: [
      "talent_neuron_id_soc_code_mapping.id",
      "talent_neuron_id_soc_code_mapping.label",
    ],
    filters: {
      [`${MARKET_INSIGHTS_VIEW}.agency_id`]: agencyId,
      ...(clientId && {
        [`${MARKET_INSIGHTS_VIEW}.client_id`]: clientId,
      }),
      ...(campaignId && {
        [`${MARKET_INSIGHTS_VIEW}.campaign_id`]: campaignId,
      }),
      ...(jobGroupId && {
        [`${MARKET_INSIGHTS_VIEW}.job_group_id`]: jobGroupId,
      }),
    },
    sorts: ["talent_neuron_id_soc_code_mapping.label"],
    limit: -1,
    cache: true,
  };
  return payload;
};

export const buildLocationsPayload = (lookerFilter) => {
  if (!Object.entries(lookerFilter || {})?.length) return null;

  const payload = {
    model: MARKET_INSIGHTS_MODEL,
    view: 'talent_neuron_compensation',
    fields: [
      "talent_neuron_compensation.location_id",
      "talent_neuron_compensation.location_label",
    ],
    sorts: ["talent_neuron_compensation.location_label"],
    limit: -1,
    cache: true,
  };
  return payload;
};
