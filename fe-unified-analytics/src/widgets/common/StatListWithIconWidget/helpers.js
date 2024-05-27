import {
  convertNegativePercentageToPositive,
  formatNumberThousandSeparatedWithoutCurrency,
} from "../../../utils/helpers";

const getDiffIcon = (value) => {
  if (value > 0) {
    return "greenUp";
  }
  if (value < 0) {
    return "redDown";
  }
  return null;
};

export const parseData = (data, config) => {
  if (!data?.length || !config) return null;
  const dataObj = data?.at(-1);
  if (!dataObj) {
    return null;
  }
  const parsedData = config?.dataConfig.map((item) => ({
    title: item?.title || "",
    value:
      item?.type === "number"
        ? formatNumberThousandSeparatedWithoutCurrency(
            dataObj[item?.countTargetKey]?.[item?.countValueKey]
          )
        : dataObj[item?.countTargetKey]?.[item?.countValueKey],
    description: !!dataObj?.[item.descriptionTargetKey]?.[
      item.descriptionValueKey
    ]
      ? `${
          convertNegativePercentageToPositive(
            dataObj?.[item.descriptionTargetKey]?.[item.descriptionValueKey]
          ) || ""
        }${!!config?.descriptionSuffix ? config?.descriptionSuffix : ""}`
      : `${config?.descriptionDefaultText || ""}`,
    icon: item?.icon || "",
    diffIcon:
      !!config.isDiffIconRequired &&
      getDiffIcon(dataObj?.[item.descriptionTargetKey]?.[config?.valueKey]),
  }));
  return parsedData;
};
