import { getIconUrl } from "../../../../../constants/ApiRoutes";
import {
  formatNumberThousandSeparatedWithoutCurrency,
  formatUAData,
  getCurrencyKey,
} from "../../../../../utils/helpers";

const convertNegativeToPositive = (value) => {
  if (value < 0) {
    return value * -1;
  }
  return value;
};

const getDesciptionFields = (item) => {
  if (item.diffValue === 0) {
    return {
      description: "No change from previous period",
    };
  } else if (!!item.diffValue) {
    const isNormalDiff = item?.isNormalDiff;
    const img =
      item.diffValue >= 0
        ? isNormalDiff
          ? getIconUrl("greenUp")
          : getIconUrl("redUp")
        : isNormalDiff
          ? getIconUrl("redDown")
          : getIconUrl("greenDown");
    if (item.diffType === "percentage") {
      return {
        descriptionImgSrc: img,
        description: `${item.diffValue}% from previous period`,
      };
    }
    return {
      descriptionImgSrc: item.showDiffIcon ? img : null,
      description: `${formatNumberThousandSeparatedWithoutCurrency(convertNegativeToPositive(item.diffValue), "compact")} ${item.diffSuffixText}`,
    };
  }
};

export const formatTime = (value) => {
  if (!value) return value;
  const hours = Math.floor(value / 3600);
  const minutes = Math.floor((value % 3600) / 60);
  const seconds = value % 60;
  return `${hours}:${minutes}:${seconds}`;
};

export const parseOverviewData = (data, config) => {
  if (!data) return [];
  const currencyKey = getCurrencyKey([data]);
  return (
    config?.metrics?.map((item) => {
      const fields = {
        title: item?.title || "",
        diffValue: data[item?.diffKey],
        diff: data[item?.diffKey] || "No change from previous period",
        diffType: item?.diffType || "normal",
        diffSuffixText: item?.diffSuffixText || "from previous period",
        showDiffIcon: item?.showDiffIcon,
        value: formatUAData({
          column: item.metricKey,
          value: data[item?.metricKey],
          currency: currencyKey,
          minDecimalNo: item?.showDecimal ? 2 : 0,
        }),
        actualValue: data[item?.metricKey],
        icon: item?.icon || item.title.toLowerCase(),
        isNormalDiff: item?.isNormalDiff,
      };
      return {
        ...fields,
        ...getDesciptionFields(fields),
      };
    }) || []
  );
};

export const getStats = (data, config) => {
  if (!config?.parseDiffFromPrevious) {
    const currentData = data?.filter((item) => item[config?.prevCurrentKey] === "Current");
    if (!currentData?.length) return null;
    return currentData?.[0];
  }
  if (data.length === 1) {
    return data[0];
  }
  return data[1];
};
