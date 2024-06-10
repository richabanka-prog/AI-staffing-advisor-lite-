import { formatNumberThousandSeparated, formatNumberThousandSeparatedWithoutCurrency, getCurrencyKey } from "../../../utils/helpers"

export const parseData = (data, config) => {
  if (!data?.length || !config) return null

  const firstObj = data[0]

  const currency = getCurrencyKey(data)

  const stats = {
    spend: formatNumberThousandSeparated(firstObj?.[config.spendTargetKey]?.[config.spendValueKey] || 0, currency),
    application: formatNumberThousandSeparatedWithoutCurrency(firstObj?.[config.applicationsTargetKey]?.[config.applicationsValueKey] || 0),
    applicationPercent: `${formatNumberThousandSeparatedWithoutCurrency(firstObj?.[config.applicationsPercentTargetKey]?.[config.applicationsPercentValueKey] || 0)}%`,
    hires: formatNumberThousandSeparatedWithoutCurrency(firstObj?.[config.hiresTargetKey]?.[config.hiresValueKey] || 0),
    hiresPercent: `${formatNumberThousandSeparatedWithoutCurrency(firstObj?.[config.hiresPercentTargetKey]?.[config.hiresPercentValueKey] || 0)}%`,
  }
  return stats
}
