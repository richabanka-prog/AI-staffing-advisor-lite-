import { formatNumberThousandSeparated, formatNumberThousandSeparatedWithoutCurrency, getCurrencyKey } from "../../../utils/helpers"

export const parseOptions = (optionsStr, config) => {
  if (!config) return []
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

const parseDataFromSelection = (data, selection, config, targetKey, valueKey) => {
  return data.find(item => item[config.campaignTargetKey][config.campaignValueKey] === selection.key)?.[targetKey]?.[valueKey] || 0
}

export const parseData = (data, config, selection) => {
  if (!data?.length || !config || !selection) return null

  const currency = getCurrencyKey(data)
  const totalSpend = data.reduce((acc, item) => acc + parseFloat(item?.[config.spendTargetKey]?.[config.spendValueKey] || 0), 0)
  const totalApplies = data.reduce((acc, item) => acc + parseFloat(item?.[config.applicationsTargetKey]?.[config.applicationsValueKey] || 0), 0)
  const totalHires = data.reduce((acc, item) => acc + parseFloat(item?.[config.hiresTargetKey]?.[config.hiresValueKey] || 0), 0)

  const spend = selection.key === config.defaultOption.key ? totalSpend : parseDataFromSelection(data, selection, config, config.spendTargetKey, config.spendValueKey)
  const applications = selection.key === config.defaultOption.key ? totalApplies : parseDataFromSelection(data, selection, config, config.applicationsTargetKey, config.applicationsValueKey)
  const hires = selection.key === config.defaultOption.key ? totalHires : parseDataFromSelection(data, selection, config, config.hiresTargetKey, config.hiresValueKey)

  const applicationsPercent = `${formatNumberThousandSeparatedWithoutCurrency(parseInt((applications / totalApplies) * 100) || 0)}%`
  const applicationsPercentValue = parseInt(applications / totalApplies * 100)

  const hiresPercent = `${formatNumberThousandSeparatedWithoutCurrency(parseInt((hires / totalHires) * 100) || 0)}%`
  const hiresPercentValue = parseInt(hires / totalHires * 100)

  const stats = {
    spend: formatNumberThousandSeparated(spend, currency),
    applications: formatNumberThousandSeparatedWithoutCurrency(applications || 0),
    applicationsPercent,
    applicationsPercentValue,
    hires: formatNumberThousandSeparatedWithoutCurrency(hires || 0),
    hiresPercent,
    hiresPercentValue,
    isEmpty: isDataNull({
      spend,
      applications,
      hires
    })
  }
  return stats
}

export const isDataNull = (data) => {
  if (!data) return true
  return !data["spend"] && !data["applications"] && !data["hires"]
}
