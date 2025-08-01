import QuickWins from "../../../../../../widgets/PredicticeAnalytics/detailedInsights/QuickWins";

const WIDGET_IDENTIFIER = "predictive_analytics_job_performance_nested"

export const CONFIG = {
  "showTitle": true,
  "title": "Client job performance",
  labelKey: "Job Title",
  timeToFillKey: "Average Time to Fill(in days)",
  fillProbabilityKey: "Fill Probability",
  riskScoreKey: "Risk Score",
  entityAvgTimeToFillKey: "Entity Average Time to Fill(in days)",
  entityFillProbabilityKey: "Entity Fill Probability",
}

export const QUICK_WINS_CONFIG_MAP = {
  identifierKey: WIDGET_IDENTIFIER,
  Component: QuickWins,
  getConfig: (insight) => {
    const category = insight?.Category
    return {
      ...CONFIG,
      title: category === "client" ? "Client job performance" : "Cost center job performance"
    }
  }
}