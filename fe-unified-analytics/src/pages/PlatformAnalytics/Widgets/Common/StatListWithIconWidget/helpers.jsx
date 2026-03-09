import { parseSecondsForLabel } from "../../../../../utils/dateHelpers";
import {
  convertNegativePercentageToPositive,
  formatNumberThousandSeparatedWithoutCurrency,
} from "../../../../../utils/helpers";

const getDiffIcon = (value) => {
  const valueNumber = parseFloat(value?.replace("%", ""))
  if (!valueNumber) return "";
  if (valueNumber > 0) {
    return "greenUp";
  }
  if (valueNumber < 0) {
    return "redDown";
  }
  return null;
};

const getDescription = (data, item) => {
  if (!!item?.diffKey) {
    if (!!data?.[item?.diffKey]) {
      let diffValue = data?.[item?.diffKey];
      if (item?.diffType === "percentage") {
        diffValue = `${(formatNumberThousandSeparatedWithoutCurrency(diffValue * 100))}%`;
      }
      if (item?.diffType === "number") {
        diffValue = `${formatNumberThousandSeparatedWithoutCurrency(diffValue, "standard", 0, 0)}`;
      }
      return `${convertNegativePercentageToPositive(diffValue) || ""}${item?.descriptionSuffix || ""}`;
    }
    return "";
  }
  return "";
};
const parseValueType = (data, item, config) => {
  if (item?.type === "number") {
    return formatNumberThousandSeparatedWithoutCurrency(
      data[item?.key]
    )
  }
  if (item?.type === "seconds") {
    return parseSecondsForLabel(data[item?.key], config?.secondsDecimalPlaces || 0)
  }
  if (item?.type === "time") {
    const secondsValue = data[item?.key]
    const date = new Date(secondsValue * 1000);
    const [hours, mins, seconds] = date.toISOString().slice(11, 19).split(":");
    return `${hours !== "00" ? hours + "h :" : ""}${mins}m : ${seconds}s`
  }
  if (item?.type === "percentage") {
    return `${(formatNumberThousandSeparatedWithoutCurrency(data[item?.key] * 100))}%`;
  }
  return data[item?.key]
}

export const parseData = (data, config) => {
  if (!data?.length || !config) return null;
  let dataObj = null;
  if (!!config?.singleRecord) {
    dataObj = config.recordPosition === "first" ? data?.[0] : data?.at(-1);
  }
  else {
    dataObj = data?.at(-1);
  }
  if (!dataObj) {
    return null;
  }
  if (config?.prevCurrentKey) {
    const currentData = data.find(
      (item) =>
        item[config?.prevCurrentKey] ===
        "Current"
    );
    if (!currentData) {
      return null;
    }
  }
  const parsedData = config?.metrics.map((item) => {
    const baseValue = parseValueType(dataObj, item, config) || "N/A";
    const maxValueSuffix = item?.maxValue && baseValue !== "N/A" ? `/${item.maxValue}` : "";
    const additionalInfo = item?.additionalInfoKey && baseValue !== "N/A"
      ? ` (${formatNumberThousandSeparatedWithoutCurrency(dataObj?.[item?.additionalInfoKey], "standard", 0, 0)} ${item?.additionalInfoKey.toLowerCase()})`
      : "";

    return {
      title: item?.title || "",
      value: baseValue.toLocaleString(),
      additionalInfo: additionalInfo,
      description: getDescription(dataObj, {
        ...item,
        descriptionDefaultText: config.descriptionDefaultText,
        descriptionSuffix: config?.descriptionSuffix || " from previous period",
      }),
      icon: item?.icon || "",
      diffIcon:
        !!config.isDiffIconRequired &&
        getDiffIcon(
          dataObj?.[item?.diffKey]
        ),
      infoText: item?.infoText || "",
    };
  });
  return parsedData;
};
