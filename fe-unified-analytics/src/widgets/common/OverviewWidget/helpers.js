import { getIconUrl } from "../../../constants/ApiRoutes";
import { UNITS_CONFIG } from "../../../constants/Units";
import { convertNegativePercentageToPositive, formatUAData, getCurrencyKey } from "../../../utils/helpers";

const getDesciptionFields = (item) => {
  if (item.diffValue === 0) {
    return {
      description: "No change from previous period"
    }
  } else if (!!item.diffValue) {
    const unit = UNITS_CONFIG.find(unit => unit.name === item.title.toLocaleLowerCase())
    const diffValue = (() => {
      if (typeof item.diffValue === "number") return item.diffValue
      if (item.diffValue.includes("%")) return +(item?.diffValue?.split("%")?.[0] || "0")
      return item.diffValue
    })()
    let img = ""
    if (unit?.type === "currency") {
      img = diffValue >= 0 ? getIconUrl("redUp") : getIconUrl("greenDown")
    } else {
      img = diffValue >= 0 ? getIconUrl("greenUp") : getIconUrl("redDown")
    }
    if (diffValue === 0) {
      return {
        description: "No change from previous period"
      }
    }
    return {
      descriptionImgSrc: img,
      description: `${convertNegativePercentageToPositive(
        item.diff
      )} from previous period`
    }
  }
}

export const parseOverviewData = (data, config) => {
  if (!data) return []
  const currencyKey = getCurrencyKey([data]);
  return config?.metrics?.map(item => {
    const fields = {
      title: item?.title || "",
      diffValue: data[item?.diffKey],
      diff: data[item?.diffKey] || "No change from previous period",
      value: formatUAData({
        column: item.metricKey,
        value: data[item?.metricKey],
        currency: currencyKey,
        minDecimalNo: item?.showDecimal ? 2 : 0,
      }),
      actualValue: data[item?.metricKey],
      icon: item?.icon || item.title.toLowerCase()
    }
    return {
      ...fields,
      ...getDesciptionFields(fields)
    }
  }) || []
};

export const getStats = (data, config) => {
  if (!config?.parseDiffFromPrevious) {
    const currentData = data?.filter(item => item[config?.prevCurrentKey] === "Current")
    if (!currentData?.length) return null;
    return currentData?.[0];
  }
  if (data.length === 1) {
    return data[0];
  }
  return data[1];
};
