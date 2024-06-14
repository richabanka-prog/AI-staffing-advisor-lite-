import { getIconUrl } from "../../../constants/ApiRoutes";
import { formatUAData, getCurrencyKey } from "../../../utils/helpers";

const getDesciptionFields = (item) => {
  if (item.diffValue === 0) {
    return {
      description: "No change from previous period"
    }
  } else if (!!item.diffValue) {
    const isSpend = item.title.toLocaleLowerCase().includes("spend")
    const img = item.value >= 0 ? getIconUrl(isSpend ? "greenUp" : "redUp") : getIconUrl(isSpend ? "redDown" : "greenDown")
    return {
      descriptionImgSrc: img,
      description: `${convertNegativePercentageToPositive(
        item.diff
      )} from previous period`
    }
  }
}

const convertNegativePercentageToPositive = (percentage) =>
  percentage.replace("-", "");

export const parseOverviewData = (data, config) => {
  const currencyKey = getCurrencyKey([data]);
  return config?.metrics?.map(item => {
    const fields = {
      title: item?.title || "",
      diffValue: data[item?.diffTargetKey]?.value,
      diff: data[item?.diffTargetKey]?.[item?.diffValueKey] || "No change from previous period",
      value: formatUAData({
        column: item.title,
        value: data[item?.metricTargetKey]?.[item?.metricValueKey] || 0,
        currency: currencyKey,
        minDecimalNo: 2,
      })
    }
    return {
      ...fields,
      ...getDesciptionFields(fields)
    }
  }) || []
};

export const getStats = (data) => {
  if (data.length === 1) {
    return data[0];
  }
  return data[1];
};
