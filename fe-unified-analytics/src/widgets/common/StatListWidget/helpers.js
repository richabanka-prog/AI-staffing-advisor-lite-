import { formatPredictiveMetrics } from "../../../utils/predictiveAnalyticsFormatters"

export const parseStatList = ({
  data,
  config
}) => {
  if (!data?.length || !config) return []
  if (config?.parseFromPrevCurrent) {
    const current = data.find(item => item[config?.prevCurrentKey] === "Current")
    if (!current) return []
    const metrics = config?.metrics?.map(metric => {
      let value = current[metric.key]
      if (!value) {
        value = "N/A"
      }
      value = formatPredictiveMetrics({ value, column: metric.title })
      return {
        title: metric.title,
        value: value,
        icon: metric.icon,
      }
    })
    return metrics
  }
  const metrics = config?.metrics?.map(metric => {
    let value = data?.[0]?.[metric.key]
    if (!value) {
      value = "N/A"
    }
    value = formatPredictiveMetrics({ value, column: metric.title })
    return {
      title: metric.title,
      value: value,
      icon: metric.icon,
    }
  })
  return metrics
}