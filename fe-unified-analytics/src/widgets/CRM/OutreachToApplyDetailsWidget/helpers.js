import {
  convertNegativePercentageToPositive,
  formatNumberThousandSeparatedWithoutCurrency,
} from "../../../utils/helpers";

export const CAMPAIGN_ID = "crm_engagement_rate.campaign";
export const CAMPAIGN_NAME = "crm_engagement_rate.campaign";

const ALL_CAMPAIGNS = {
  display: "All Campaigns",
  key: "",
};

const CURRENT = "Current";

const getDiffFromLastMonth = (item, dataToParse, config) => {
  const diffFromLastMonth =
    dataToParse?.[item?.diffFromLastMonthTargetKey]?.[config?.valueKey];
  const diffFromLastMonthRendered =
    dataToParse?.[item?.diffFromLastMonthTargetKey]?.[config?.renderedKey];
  if (diffFromLastMonth === null || diffFromLastMonth === undefined) {
    return "No data for previous period";
  } else if (diffFromLastMonth > 0) {
    return `${convertNegativePercentageToPositive(
      diffFromLastMonthRendered
    )} up from previous period`;
  } else if (diffFromLastMonth < 0) {
    return `${convertNegativePercentageToPositive(
      diffFromLastMonthRendered
    )} down from previous period`;
  } else {
    return "No change from previous period";
  }
};

const getDiffIcon = (item, dataToParse, config) => {
  const diffFromLastMonth =
    dataToParse?.[item?.diffFromLastMonthTargetKey]?.[config?.valueKey];
  if (!!item?.showReverseTrendIcon && !!diffFromLastMonth) {
    return diffFromLastMonth > 0 ? "redUp" : "greenDown";
  }
  if (diffFromLastMonth > 0) {
    return "greenUp";
  } else if (diffFromLastMonth < 0) {
    return "redDown";
  } else {
    return null;
  }
};

export const parseData = (data, config) => {
  if (!data || data?.length === 0 || !config) {
    return null;
  }
  const dataToParse = data.at(-1);
  const isCurrentDataAvailable =
    dataToParse?.[config?.dataTimeKey]?.[config?.valueKey] === CURRENT;
  if (!isCurrentDataAvailable) {
    return null;
  }
  return config?.labelMap.map((item) => ({
    label: item.name,
    value:
      typeof dataToParse?.[item.descriptionTargetKey]?.[
        item.descriptionValueKey
      ] === "number"
        ? formatNumberThousandSeparatedWithoutCurrency(
            dataToParse?.[item.descriptionTargetKey]?.[item.descriptionValueKey]
          )
        : dataToParse?.[item.descriptionTargetKey]?.[item.descriptionValueKey],
    diffFromLastMonth: getDiffFromLastMonth(item, dataToParse, config),
    diffIcon: getDiffIcon(item, dataToParse, config),
    emailPercentage:
      dataToParse?.[item.emailPercentageTargetKey]?.[
        item.emailPercentageValueKey
      ],
    showSMSValues: !!item.smsPercentageTargetKey,
    emailValue:
      dataToParse?.[item.emailCountTargetKey]?.[item.emailCountValueKey] || 0,
    smsPercentage:
      dataToParse?.[item.smsPercentageTargetKey]?.[item.smsPercentageValueKey],
    smsValue:
      dataToParse?.[item.smsCountTargetKey]?.[item.smsCountValueKey] || 0,
    color: item?.progressBarColor,
    progress:
      Math.min(
        Math.floor(
          dataToParse?.[item.progressBarTargetKey]?.[item.progressBarValueKey] *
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
