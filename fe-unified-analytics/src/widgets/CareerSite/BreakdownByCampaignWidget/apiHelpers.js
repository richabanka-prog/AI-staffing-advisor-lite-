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
      "career_site_events.users_param": filters["career_site_events.users_param"],
    },
    "sorts": [],
    "limit": "-1",
    "total": false,
    "cache": true
  }

  return payload
}

export const fetchCampaigns = (filters, config) => {
  if (!config) return []

  if (!!filters?.["lookerAccessToken"]) {
    const payload = buildPayload(filters)
    const url = `${config.lookerUrl}/api/4.0/queries/run/json`
    const campaigns = fetch(url, {
      method: "POST",
      headers: {
        Authorization: filters["lookerAccessToken"],
      },
      body: JSON.stringify(payload)
    }).then((response) => {
      response.json().then(res => {
        return res?.map(item => ({ display: item["career_site_events.utm_campaign"] }))
      })
    }
    );
    return campaigns
  }
}