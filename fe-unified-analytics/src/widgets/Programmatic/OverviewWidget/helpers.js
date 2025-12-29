import { getIconUrl } from "../../../constants/ApiRoutes";
import { UNITS_CONFIG } from "../../../constants/Units";
import { convertNegativePercentageToPositive, formatNumberThousandSeparated, formatNumberThousandSeparatedWithoutCurrency, formatUAData, getCurrencyKey, parseCurrency } from "../../../utils/helpers";

const getDesciptionFields = (item) => {
  if (item.diffValue === 0) {
    return {
      description: "No change from previous period"
    }
  } else if (!!item.diffValue) {
    const unit = UNITS_CONFIG.find(unit => unit.name === item.title.toLocaleLowerCase())
    const diffValue = +(item?.diffValue?.split("%")?.[0] || "0")
    let img = ""
    if (unit?.type === "currency" && !item.title.toLocaleLowerCase().includes("spend")) {
      img = diffValue >= 0 ? getIconUrl("redUp") : getIconUrl("greenDown")
    } else {
      img = diffValue >= 0 ? getIconUrl("greenUp") : getIconUrl("redDown")
    }
    return {
      descriptionImgSrc: img,
      description: `${convertNegativePercentageToPositive(
        item.diff
      )} from previous period`
    }
  }
}

const getActualValue = ({
  value,
  currency = "usd",
  column,
  placeholder = "N/A",
  type = "standard",
  minDecimalNo = 0,
  maxDecimal = 2,
}) => {
  if (!value && value !== 0) return placeholder;
  if (typeof value === "string") return value;
  if (!column) return value;

  if (column === "annualCompensation") {
    return formatNumberThousandSeparated(
      value,
      parseCurrency(currency),
      type,
      minDecimalNo,
      maxDecimal
    );
  }

  const unit = UNITS_CONFIG.find((item) =>
    column.toLocaleLowerCase().includes(item.name)
  )?.type;

  switch (unit) {
    case "currency": {
      return formatNumberThousandSeparated(
        value,
        parseCurrency(currency),
        type,
        minDecimalNo,
        maxDecimal
      );
    }
    case "percentage": {
      return `${formatNumberThousandSeparatedWithoutCurrency(
        value,
        type,
        minDecimalNo
      )}%`;
    }
    default: {
      return formatNumberThousandSeparatedWithoutCurrency(
        value,
        type,
        minDecimalNo
      );
    }
  }
};

export const parseOverviewData = (data, config) => {
  const currencyKey = getCurrencyKey([data]);
  return config?.metrics?.map(item => {
    const fields = {
      title: item?.title || "",
      diffValue: data[item?.diffKey],
      diff: data[item?.diffKey] || "No change from previous period",
      actualValue: getActualValue({
        column: item.metricKey,
        value: data[item?.metricKey],
        currency: currencyKey,
        minDecimalNo: 2,
      }),
      value: formatUAData({
        column: item.metricKey,
        value: data[item?.metricKey],
        currency: currencyKey,
        minDecimalNo: 2,
      }),
      icon: item?.icon || item.title.toLowerCase()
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
