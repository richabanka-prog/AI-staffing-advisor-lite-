import { formatNumberThousandSeparatedWithoutCurrency } from "../../../utils/helpers"

export const parseData = (data, config) => {
  if (!data?.length || !config) return null
  const dataObj = data?.[0]
  if (!dataObj) {
    return null;
  }
  const parsedData = config?.dataConfig.map(item => ({
    title: item?.title || "",
    value: item?.type === "number" ? formatNumberThousandSeparatedWithoutCurrency(dataObj[item?.targetKey]?.[item?.valueKey]) : dataObj[item?.targetKey]?.[item?.valueKey],
    description: dataObj?.[item.descriptionTargetKey]?.[item.descriptionValueKey] || "",
    icon: item?.icon || ""
  }))
  return parsedData
}
