
import {
  convertNegativePercentageToPositive,
  formatNumberThousandSeparated,
  formatNumberThousandSeparatedWithoutCurrency,
  getCurrencyKey
} from '../../../../utils/helpers';

const getDiffIcon = (value) => {
  if (!value) return "";
  const numValue = parseFloat(value.replace("%", ""))
  if (numValue > 0) {
    return "greenUp";
  }
  if (numValue < 0) {
    return "redDown";
  }
  return null;
};

export const parseData = (data, config) => {
  const value = data[config.dataTargetKey][config.dataValueKey]
  const diffValue = data[config.diffTargetKey][config.diffValueKey]
  const currency = getCurrencyKey([data])
  let formatted = `${formatNumberThousandSeparatedWithoutCurrency(
    value
  )}`;
  if (config.type === "currency") {
    formatted = formatNumberThousandSeparated(value, currency, "standard", 2, 2, "-");
  }
  if (config.type === "percentage") {
    formatted += "%";
  }
  const formattedDiffValue = `${convertNegativePercentageToPositive(diffValue) || ""}`
  const diffIcon = getDiffIcon(diffValue)

  return {
    value: formatted,
    diffIcon,
    diffValue: formattedDiffValue
  }
}
