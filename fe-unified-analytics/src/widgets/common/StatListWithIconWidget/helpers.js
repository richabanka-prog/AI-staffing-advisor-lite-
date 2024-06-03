import {
  convertNegativePercentageToPositive,
  formatNumberThousandSeparatedWithoutCurrency,
} from "../../../utils/helpers";

const getDiffIcon = (value) => {
  const parsed = typeof value === "string" ? Number(value.replace("%", "")) : value
  if (parsed > 0) {
    return "greenUp";
  }
  if (parsed < 0) {
    return "redDown";
  }
  return null;
};

const getDescription = (data, config) => {
  if (!!config.descriptionTargetKey) {
    if (!!data?.[config.descriptionTargetKey]?.[config.descriptionValueKey]) {
      return `${convertNegativePercentageToPositive(
        data?.[config.descriptionTargetKey]?.[config.descriptionValueKey]
      ) || ""
        }${config?.descriptionSuffix || ""}`
    }
    return `${config?.descriptionDefaultText || ""}`
  }
  return ""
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
  const parsedData = config?.dataConfig.map((item) => ({
    title: item?.title || "",
    value:
      item?.type === "number"
        ? formatNumberThousandSeparatedWithoutCurrency(
          dataObj[item?.countTargetKey]?.[item?.countValueKey]
        )
        : dataObj[item?.countTargetKey]?.[item?.countValueKey],
    description: getDescription(dataObj, {
      ...item,
      descriptionDefaultText: config.descriptionDefaultText,
      descriptionSuffix: config.descriptionSuffix,
    }),
    icon: item?.icon || "",
    diffIcon:
      !!config.isDiffIconRequired &&
      getDiffIcon(
        dataObj?.[item.descriptionTargetKey]?.[item.descriptionValueKey]
      ),
  }));
  return parsedData;
};
