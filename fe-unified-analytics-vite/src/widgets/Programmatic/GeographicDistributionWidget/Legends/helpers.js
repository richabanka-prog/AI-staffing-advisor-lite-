import { formatUAData, getCurrencyKey } from "../../../../utils/helpers"

export const parseLegendData = ({
  data,
  config,
  metricFilter,
  countryFilter
}) => {
  if (!data?.length || !config || !metricFilter || !countryFilter) return []
  const countryData = data.filter((item) => item[config.countryTargetKey].value === countryFilter.display)
  const total = countryData.reduce((acc, item) => acc + item[metricFilter.targetKey][metricFilter.valueKey], 0)
  const sorted = countryData.sort((a, b) => b[metricFilter.targetKey][metricFilter.valueKey] - a[metricFilter.targetKey][metricFilter.valueKey])
  const legendData = sorted.map((item) => {
    const value = item[metricFilter.targetKey][metricFilter.valueKey]
    const percentage = parseInt((value / total) * 100)
    return {
      name: item[config.stateTargetKey].value,
      displayValue: formatUAData({
        value,
        column: metricFilter.display,
        currency: getCurrencyKey(data),
        type: "standard",
      }),
      value: percentage,
      color: "#3F51B5"
    }
  })

  return legendData
}
