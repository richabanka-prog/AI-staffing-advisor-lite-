import { formatNumberThousandSeparatedWithoutCurrency } from "../../../utils/helpers";

export const parseData = (data, config) => {
  if (!data?.length || !config) return null

  const stats = data.map(item => {
    const label = item?.[config.labelKey];
    const sum = config.breakupDataMap.reduce((acc, brItem) => {
      return acc + parseFloat(item?.[brItem.key] || 0)
    }, 0)
    const breakup = config.breakupDataMap.map(({ title, key }) => {
      return {
        label: title,
        labelValue: formatNumberThousandSeparatedWithoutCurrency(item?.[key], "standard", 0, 0),
        value: formatNumberThousandSeparatedWithoutCurrency((item?.[key] || 0 / sum) * 100, "standard", 0, 0),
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
