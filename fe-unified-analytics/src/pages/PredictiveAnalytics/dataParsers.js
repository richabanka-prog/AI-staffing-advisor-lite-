import data from "./predictions.csv"
import sourceData from "./predictions_with_source.csv"
import insightsData from "./insights_and_recommendations.json"

export const parseData = (type) => {
  switch (type) {
    case "overview": {
      const activeJobs = data.filter(item => item.IS_ORDER_OPEN === "true").length
      const riskyJobs = data.filter(item => ["HIGH_RISK", "VERY_HIGH_RISK"].includes(item.RISK_GROUP_LABEL)).length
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
      const avgTimeToFill = data.reduce((acc, item) => acc + parseFloat(item.NEXT_HIRE_TIME_TO_FILL_PREDICTED), 0) / data.length
      const fillProbability = data.reduce((acc, item) => acc + (parseFloat(item.NEXT_HIRE_FILLED_IN_30_DAYS_PREDICTED) * 100), 0) / data.length
      return {
        "data": [
          {
            "title": "Avg time to fill",
            "value": `${avgTimeToFill.toFixed(2)} days`,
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
      return sourceData
    }
    case "job-type-breakdown": {
      return data
    }
    case "regional-performance-analysis": {
      return data
    }
    case "breakdown-by": {
      return data
    }
  }
}