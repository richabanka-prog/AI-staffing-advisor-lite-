const ALL_LOCATIONS = {
  display: "All Locations",
};

export const COUNTRY_ID = "crm_talent_pool_data.country";

export const buildPayload = (filters, selectedCountry) => {
  const payload = {
    model: "crm",
    view: "crm_talent_pool_data",
    fields: [COUNTRY_ID],
    filters: {
      "crm_talent_pool_data.created_date":
        filters["crm_talent_pool_data.created_date"] || "this month",
      [COUNTRY_ID]: selectedCountry?.[COUNTRY_ID] || "",
    },
    sorts: [COUNTRY_ID],
    limit: -1,
    cache: true,
  };
  return payload;
};

export const fetchCountries = async (filters, config, selectedCountry) => {
  if (!config) return [ALL_LOCATIONS];

  if (!!filters?.["lookerAccessToken"]) {
    const payload = buildPayload(filters, selectedCountry);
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
    const countries = [
      ALL_LOCATIONS,
      ...resJson?.map((item) => ({
        display: item[COUNTRY_ID],
      })),
    ];
    return countries;
  }
};
