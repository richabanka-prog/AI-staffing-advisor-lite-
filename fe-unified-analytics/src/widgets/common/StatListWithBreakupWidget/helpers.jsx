import { formatNumberThousandSeparatedWithoutCurrency } from "../../../utils/helpers";

export const parseData = (data, config) => {
  if (!data?.length || !config) return null

  const stats = data.map(item => {
    const label = item[config.labelTargetKey][config.labelValueKey];
    const sum = config.breakupDataMap.reduce((acc, brItem) => {
      return acc + parseFloat(item[brItem.dataTargetKey][brItem.dataValueKey])
    }, 0)
    const breakup = config.breakupDataMap.map(({ label, dataTargetKey, dataValueKey }) => {
      return {
        label,
        labelValue: formatNumberThousandSeparatedWithoutCurrency(item[dataTargetKey][dataValueKey], "standard", 0, 0),
        value: formatNumberThousandSeparatedWithoutCurrency((item[dataTargetKey][dataValueKey] / sum) * 100, "standard", 0, 0),
        removePercentage: true,
      }
    })
    return {
      label,
      value: formatNumberThousandSeparatedWithoutCurrency(sum),
      breakup
    }
  })

  return stats
};
