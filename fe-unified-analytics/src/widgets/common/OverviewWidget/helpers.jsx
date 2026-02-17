import { getIconUrl } from "../../../constants/ApiRoutes";
import { UNITS_CONFIG } from "../../../constants/Units";
import { parseMinutesForLabel, parseSecondsForLabel } from "../../../utils/dateHelpers";
import { convertNegativePercentageToPositive, formatNumberThousandSeparatedWithoutCurrency, formatUAData, getCurrencyKey } from "../../../utils/helpers";
import { SubMetricValueBold } from "./styles";

const getDiffValue = (diffValue, diffType) => {
  if (diffType === "number") return formatNumberThousandSeparatedWithoutCurrency(diffValue, "standard", 0, 0);
  if (diffType === "percentage") return `${formatNumberThousandSeparatedWithoutCurrency(diffValue * 100)}%`
  return diffValue;
}

const getSubMetricValue = ({
  column,
  value,
  suffix,
  type,
}) => {
  if (!column || !value) return null;
  const percentageValue = `${formatNumberThousandSeparatedWithoutCurrency(value, 'standard', 2, 2)}%`;
  return (
    <>
      <SubMetricValueBold>{percentageValue}</SubMetricValueBold> {suffix}
    </>
  );
}

const getDesciptionFields = (item, isReverseDiff) => {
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
    } else if (isReverseDiff) {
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
      diff: getDiffValue(data[item?.diffKey], item?.diffType) || "No change from previous period",
      diffType: item?.diffType || "number",
      value: formatUAData({
        column: item.metricKey,
        value: data[item?.metricKey],
        currency: currencyKey,
        minDecimalNo: item?.showDecimal ? 2 : 0,
      }),
      subMetricValue: getSubMetricValue({
        column: item?.subMetricKey,
        value: data[item?.subMetricKey] * 100 || 0,
        suffix: item?.subMetricSuffix,
        type: item?.subMetricType,
      }),
      actualValue: getActualValue({
        column: item.metricKey,
        value: data[item?.metricKey],
        currency: currencyKey,
        minDecimalNo: item?.showDecimal ? 2 : 0,
      }),
      icon: item?.icon || item.title.toLowerCase()
    }
    return {
      ...fields,
      ...getDesciptionFields(fields, item?.isNormalDiff === false)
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

export const getActualValue = ({
  column,
  value,
}) => {
  // edge case for time
  if (column.toLocaleLowerCase().includes("time") && !!value) {
    return parseSecondsForLabel(value)
  }
  return value;
}