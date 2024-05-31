const ALL_CAMPAIGNS = {
  display: "All Campaigns"
}

const buildPayload = (filters) => {
  const payload = {
    "model": "career-site",
    "view": "career_site_events",
    "fields": [
      "career_site_events.utm_campaign"
    ],
    "filters": {
      "career_site_events.event_month": filters["career_site_events.event_month"] || "this month",
      "career_site_events.website_id": filters["career_site_events.website_id"],
    },
    "sorts": [],
    "limit": "-1",
    "total": false,
    "cache": true
  }

  return payload
}

export const fetchCampaigns = async (filters, config) => {
  if (!config) return [ALL_CAMPAIGNS]

  if (!!filters?.["lookerAccessToken"]) {
    const payload = buildPayload(filters)
    const url = `${config.lookerUrl}/api/4.0/queries/run/json`
    const response = await fetch(url, {
      method: "POST",
      mode: "no-cors",
      headers: {
        Authorization: filters["lookerAccessToken"],
        "Access-Control-Allow-Origin": "*",
      },
      body: JSON.stringify(payload)
    })
    const resJson = await response.json()
    const campaigns = [
      ALL_CAMPAIGNS,
      ...resJson?.map(item => ({ display: item["career_site_events.utm_campaign"] }))
    ]
    return campaigns
  }
}