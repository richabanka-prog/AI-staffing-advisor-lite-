import { parseSecondsForLabel } from "../../../utils/dateHelpers"
import { formatNumberThousandSeparatedWithoutCurrency } from "../../../utils/helpers"

export const formatDataToType = (value, type) => {
  if (!type) return value || "";
  if (typeof value !== "number" || isNaN(value)) return "N/A";
  if (type === "percentageFromFraction") {
    return `${formatNumberThousandSeparatedWithoutCurrency(
      value * 100,
      "standard",
      0,
      2
    )}%`;
  }
  if (type === "percentage") {
    return `${formatNumberThousandSeparatedWithoutCurrency(
      value,
      "standard",
      0,
      2
    )}%`;
  }
  if (type === "seconds") {
    return parseSecondsForLabel(value);
  }
  return value;
}