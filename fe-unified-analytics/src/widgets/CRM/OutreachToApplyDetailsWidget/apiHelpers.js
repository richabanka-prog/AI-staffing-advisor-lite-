const ALL_CAMPAIGNS = {
  display: "All Campaigns",
};

const CAMPAIGN_FIELD_ID = "crm_engagement_rate.campaign";

export const buildPayload = (filters) => {
  const payload = {
    model: "crm",
    view: "crm_engagement_rate",
    fields: [CAMPAIGN_FIELD_ID],
    filters: {
      "crm_engagement_rate.date_date":
        filters["crm_engagement_rate.date_date"] || "this month",
      "crm_engagement_rate.website_id":
        filters["crm_engagement_rate.website_id"],
    },
    sorts: [CAMPAIGN_FIELD_ID],
    limit: -1,
    cache: true,
  };
  return payload;
};

export const fetchCampaigns = async (filters, config) => {
  if (!config) return [ALL_CAMPAIGNS];

  if (!!filters?.["lookerAccessToken"]) {
    const payload = buildPayload(filters);
    const url = `${config.lookerUrl}/api/4.0/queries/run/json`;
    const response = await fetch(url, {
      method: "POST",
      mode: "no-cors",
      headers: {
        Authorization: filters["lookerAccessToken"],
        "Access-Control-Allow-Origin": "*",
      },
      body: JSON.stringify(payload),
    });
    const resJson = await response.json();
    const campaigns = [
      ALL_CAMPAIGNS,
      ...resJson?.map((item) => ({
        display: item[CAMPAIGN_FIELD_ID],
      })),
    ];
    return campaigns;
  }
};
