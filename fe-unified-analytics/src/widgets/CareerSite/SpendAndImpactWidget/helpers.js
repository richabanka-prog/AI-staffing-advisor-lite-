import { formatNumberThousandSeparated, formatNumberThousandSeparatedWithoutCurrency } from "../../../utils/helpers"

export const parseData = (data, config) => {
  if (!data?.length || !config) return null

  const firstObj = data[0]

  const stats = {
    spend: formatNumberThousandSeparated(firstObj?.[config.spendTargetKey]?.[config.spendValueKey] || 0),
    application: formatNumberThousandSeparatedWithoutCurrency(firstObj?.[config.applicationsTargetKey]?.[config.applicationsValueKey] || 0),
    hires: formatNumberThousandSeparatedWithoutCurrency(firstObj?.[config.hiresTargetKey]?.[config.hiresValueKey] || 0)
  }
  return stats
}
