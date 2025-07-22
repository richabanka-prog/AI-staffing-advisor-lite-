import data from "../../predictions_v2.csv"
import sourceData from "../../predictions_with_source.csv"
import insightsData from "../../insights_and_recommendations.json"

export const parseData = (type, filters) => {
  console.log({ type, filters })
  let filteredData = data
  let filteredSourceData = sourceData
  if (filters?.length) {
    filteredData = data.filter(item => filters?.every(filter => item[filter.field] === filter.value))
    filteredSourceData = sourceData.filter(item => filters?.every(filter => item[filter.field] === filter.value))
  }
  console.log({ filteredData, filteredSourceData })

  switch (type) {
    case "overview": {
      const activeJobs = filteredData.filter(item => item.IS_ORDER_OPEN === "true").length
      const riskyJobs = filteredData.filter(item => ["HIGH_RISK", "VERY_HIGH_RISK"].includes(item.RISK_GROUP_LABEL)).length
      const riskyJobsPercentage = ((riskyJobs / data.length) * 100).toFixed(2)
      return {
        "data": [
          {
            "title": "Total active jobs",
            "value": activeJobs.toLocaleString(),
            "icon": "CRM__hire",
            "change": "2 from last month",
            "changeIcon": "greenUp"
          },
          {
            "title": "Risky positions",
            "value": `${riskyJobs.toLocaleString()} (${riskyJobsPercentage}%)`,
            "icon": "warning",
            "change": "2 from last month",
            "changeIcon": "greenUp"
          }
        ]
      }
    }
    case "time-probability": {
      const avgTimeToFill = filteredData.reduce((acc, item) => acc + parseFloat(item.NEXT_HIRE_TIME_TO_FILL_PREDICTED), 0) / filteredData.length
      const fillProbability = filteredData.reduce((acc, item) => acc + (parseFloat(item.NEXT_HIRE_FILLED_IN_30_DAYS_PREDICTED) * 100), 0) / filteredData.length
      return {
        "data": [
          {
            "title": "Avg time to fill",
            "value": `${Math.ceil(avgTimeToFill)} days`,
            "icon": "calendar-filled",
            "change": "2 days from last month",
            "changeIcon": "greenUp"
          },
          {
            "title": "Fill probability",
            "value": `${fillProbability.toFixed(2)}%`,
            "icon": "target",
            "change": "2% from last month",
            "changeIcon": "greenUp"
          }
        ]
      }
    }
    case "insights-recommendations": {
      return insightsData
    }
    case "source-performance-breakdown": {
      return filteredSourceData
    }
    case "breakdown-by": {
      return filteredData
    }
    case "hiring-funnel": {
      return filteredData
    }
    case "regional-performance-analysis": {
      return filteredData
    }
    case "table": {
      return filteredData
    }
  }
}