import { formatNumberThousandSeparated, formatNumberThousandSeparatedWithoutCurrency, getCurrencyKey } from "../../../utils/helpers"

export const parseOptions = (optionsStr, config) => {
  const DEFAULT_OPTION = config.defaultOption
  try {
    const optionsArr = JSON.parse(optionsStr)
    if (!optionsArr || !optionsArr?.length === 0) return [DEFAULT_OPTION]
    return [
      DEFAULT_OPTION,
      ...optionsArr
        .filter(item => !!Object.values(item)[0])
        .map(item => ({
          display: Object.values(item)[0],
          key: Object.values(item)[0]
        }))
    ]
  } catch (e) {
    return [DEFAULT_OPTION]
  }
}

export const parseData = (data, config) => {
  if (!data?.length || !config) return null

  const firstObj = data[0]

  const currency = getCurrencyKey(data)

  const stats = {
    spend: formatNumberThousandSeparated(firstObj?.[config.spendTargetKey]?.[config.spendValueKey] || 0, currency),
    application: formatNumberThousandSeparatedWithoutCurrency(firstObj?.[config.applicationsTargetKey]?.[config.applicationsValueKey] || 0),
    applicationPercent: `${formatNumberThousandSeparatedWithoutCurrency(parseInt(firstObj?.[config.applicationsPercentTargetKey]?.[config.applicationsPercentValueKey] * 100) || 0)}%`,
    applicationPercentValue: parseInt(firstObj?.[config.applicationsPercentTargetKey]?.[config.applicationsPercentValueKey] * 100),
    hires: formatNumberThousandSeparatedWithoutCurrency(firstObj?.[config.hiresTargetKey]?.[config.hiresValueKey] || 0),
    hiresPercent: `${formatNumberThousandSeparatedWithoutCurrency(parseInt(firstObj?.[config.hiresPercentTargetKey]?.[config.hiresPercentValueKey] * 100) || 0)}%`,
    hiresPercentValue: parseInt(firstObj?.[config.hiresPercentTargetKey]?.[config.hiresPercentValueKey] * 100)
  }
  return stats
}
