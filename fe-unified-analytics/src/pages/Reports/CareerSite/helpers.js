import { parseSecondsForLabel } from "../../../utils/dateHelpers"
import { formatNumberThousandSeparatedWithoutCurrency } from "../../../utils/helpers"

export const formatDataToType = (value, type) => {
  if (!type || type === "url") return value || "";
  if (typeof value !== "number" || isNaN(value) || !isFinite(value)) return "N/A";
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
