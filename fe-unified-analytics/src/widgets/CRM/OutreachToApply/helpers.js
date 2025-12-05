import {
  formatNumberThousandSeparatedWithoutCurrency,
} from "../../../utils/helpers";
import { formatDiff } from "../../../utils/formatters";

export const CAMPAIGN_ID = "crm_engagement_rate.campaign";
export const CAMPAIGN_NAME = "crm_engagement_rate.campaign";

const ALL_CAMPAIGNS = {
  display: "All Campaigns",
  key: "",
};

const CURRENT = "Current";

export const parseData = (data, config) => {
  if (!data || data?.length === 0 || !config) {
    return null;
  }
  const dataToParse = data.at(-1);
  const isCurrentDataAvailable =
    dataToParse?.[config?.prevCurrentKey] === CURRENT;
  if (!isCurrentDataAvailable) {
    return null;
  }
  return config?.metrics.map((item) => ({
    label: item.name,
    value:
      typeof dataToParse?.[item.key] === "number"
        ? formatNumberThousandSeparatedWithoutCurrency(dataToParse?.[item.key])
        : dataToParse?.[item.key],
    diff: formatDiff({
      diff: dataToParse?.[item.diffKey],
      type: item?.diffType,
    }),
    emailPercentage: dataToParse?.[item.emailPercentageKey],
    showSMSValues: !!item.smsPercentageKey,
    emailValue: dataToParse?.[item.emailCountKey] || 0,
    smsPercentage: dataToParse?.[item.smsPercentageKey],
    smsValue: dataToParse?.[item.smsCountKey] || 0,
    color: item?.progressBarColor,
    progress:
      Math.min(
        Math.floor(
          dataToParse?.[item.progressBarKey] *
          100
        ),
        100
      ) || 0,
  }));
};

export const parseCampaigns = (campaignStr) => {
  try {
    const campaignArr = JSON.parse(campaignStr);
    if (!campaignArr || !campaignArr?.length === 0) return [ALL_CAMPAIGNS];
    return [
      ALL_CAMPAIGNS,
      ...campaignArr.map((item) => ({
        display: item[CAMPAIGN_NAME],
        key: item[CAMPAIGN_ID],
      })),
    ];
  } catch (e) {
    return [ALL_CAMPAIGNS];
  }
};
