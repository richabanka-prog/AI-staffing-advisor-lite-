// import { useQuery } from "react-query";
// import { getLookerData } from "../../../services/apis";
import {
  convertNegativePercentageToPositive,
  withTracing,
} from "../../../utils/helpers";

export const CAMPAIGN_ID = "crm_engagement_rate.campaign_id";
export const CAMPAIGN_NAME = "crm_engagement_rate.campaign";

const getDiffFromLastMonth = (item, dataToParse, config) => {
  const diffFromLastMonth =
    dataToParse?.[item?.diffFromLastMonthTargetKey]?.[config?.valueKey];
  const diffFromLastMonthRendered =
    dataToParse?.[item?.diffFromLastMonthTargetKey]?.[config?.renderedKey];
  if (diffFromLastMonth > 0) {
    return `${convertNegativePercentageToPositive(
      diffFromLastMonthRendered
    )} up from last month`;
  } else if (diffFromLastMonth < 0) {
    return `${convertNegativePercentageToPositive(
      diffFromLastMonthRendered
    )} down from last month`;
  } else {
    return "No change from last month";
  }
};

const getDiffIcon = (item, dataToParse, config) => {
  const diffFromLastMonth =
    dataToParse?.[item?.diffFromLastMonthTargetKey]?.[config?.valueKey];
  if (diffFromLastMonth > 0) {
    return "greenUp";
  } else if (diffFromLastMonth < 0) {
    return "redDown";
  } else {
    return null;
  }
};

export const parseData = (data, config) => {
  const dataToParse = data.at(-1);
  return config.labelMap.map((item) => ({
    label: item.name,
    value: dataToParse?.[item.descriptionTargetKey]?.[item.descriptionValueKey],
    progress: 80,
    color: "#00AA77",
    diffFromLastMonth: getDiffFromLastMonth(item, dataToParse, config),
    diffIcon: getDiffIcon(item, dataToParse, config),
    emailPercentage:
      dataToParse?.[item.emailPercentageTargetKey]?.[
        item.emailPercentageValueKey
      ],
    emailValue:
      dataToParse?.[item.emailCountTargetKey]?.[item.emailCountValueKey] || 0,
    smsPercetage:
      dataToParse?.[item.smsPercentageTargetKey]?.[item.smsPercentageValueKey],
    smsValue:
      dataToParse?.[item.smsCountTargetKey]?.[item.smsCountValueKey] || 0,
  }));
};

export const buildPayload = (filters) => {
  const payload = {
    model: "crm",
    view: "crm_engagement_rate",
    fields: ["crm_engagement_rate.campaign"],
    filters: {
      "crm_engagement_rate.date_date": filters['date'] || "this month",
    },
    sorts: ["crm_engagement_rate.campaign"],
    limit: -1,
    cache: true,
  };
  return payload;
};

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
