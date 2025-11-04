import { formatUAData, getCurrencyKey } from "../../../../utils/helpers"

export const parseLegendData = ({
  data,
  config,
  metricFilter,
  countryFilter
}) => {
  if (!data?.length || !config || !metricFilter || !countryFilter) return []
  const countryData = data.filter((item) => item[config.countryKey] === countryFilter.display)
  const total = countryData.reduce((acc, item) => acc + item[metricFilter.key], 0)
  const sorted = countryData.sort((a, b) => b[metricFilter.key] - a[metricFilter.key])
  const legendData = sorted.map((item) => {
    const value = item[metricFilter.key]
    const percentage = parseInt((value / total) * 100)
    return {
      name: item[config.stateKey],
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
