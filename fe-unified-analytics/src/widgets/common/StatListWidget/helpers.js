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
      if (value === null || value === undefined || value === '') {
        value = "N/A"
      } else {
        value = formatPredictiveMetrics({ value, column: metric.title })
      }
      
      // Handle risky percent in title for Risky Positions
      let title = metric.title
      if (metric.riskyPercentKey) {
        const riskyPercent = current[metric.riskyPercentKey]
        if (riskyPercent !== null && riskyPercent !== undefined) {
          // Round the risky percent value (convert decimal to percentage and round)
          const roundedPercent = Math.round(riskyPercent * 100)
          title = `${metric.title} (${roundedPercent}%)`
        }
      }
      
      return {
        title: title,
        value: value,
        icon: metric.icon,
        iconComponent: metric.iconComponent,
        iconColor: metric.iconColor,
        subtext: metric.subtextKey ? current[metric.subtextKey] : null,
        change: metric.changeKey ? current[metric.changeKey] : null,
        changeIcon: metric.changeIcon,
        graphImage: metric.graphImageKey ? current[metric.graphImageKey] : (metric.graphImage || null),
        graphComponent: metric.graphComponent,
      }
    })
    return metrics
  }
  const metrics = config?.metrics?.map(metric => {
    let value = data?.[0]?.[metric.key]
    if (value === null || value === undefined || value === '') {
      value = "N/A"
    } else {
      value = formatPredictiveMetrics({ value, column: metric.title })
    }
    
    // Handle risky percent in title for Risky Positions
    let title = metric.title
    if (metric.riskyPercentKey) {
      const riskyPercent = data?.[0]?.[metric.riskyPercentKey]
      if (riskyPercent !== null && riskyPercent !== undefined) {
        // Round the risky percent value (convert decimal to percentage and round)
        const roundedPercent = Math.round(riskyPercent * 100)
        title = `${metric.title} (${roundedPercent}%)`
      }
    }
    
      return {
        title: title,
        value: value,
        icon: metric.icon,
        iconComponent: metric.iconComponent,
        iconColor: metric.iconColor,
        subtext: metric.subtextKey ? data?.[0]?.[metric.subtextKey] : null,
        change: metric.changeKey ? data?.[0]?.[metric.changeKey] : null,
        changeIcon: metric.changeIcon,
        graphImage: metric.graphImageKey ? data?.[0]?.[metric.graphImageKey] : (metric.graphImage || null),
        graphComponent: metric.graphComponent,
      }
  })
  return metrics
}