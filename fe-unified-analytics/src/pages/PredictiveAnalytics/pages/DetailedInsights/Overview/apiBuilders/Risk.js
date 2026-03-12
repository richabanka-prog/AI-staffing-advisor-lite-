import QuickWins from "../../../../../../widgets/PredictiveAnalytics/detailedInsights/QuickWins";

const WIDGET_IDENTIFIER = "predictive_analytics_job_performance_nested";

export const CONFIG = {
  showTitle: true,
  title: "Client order performance",
  labelKey: "Job ID",
  titleKey: "Job Title",
  timeToFillKey: "Average Time to Fill (in days)",
  fillProbabilityKey: "Fill Probability",
  riskScoreKey: "Risk Score",
  entityAvgTimeToFillKey: "Entity Average Time to Fill (in days)",
  entityFillProbabilityKey: "Entity Fill Probability",
};

export const RISK_CONFIG_MAP = {
  identifierKey: WIDGET_IDENTIFIER,
  Component: QuickWins,
  getConfig: (insight) => {
    const category = insight?.Category;
    return {
      ...CONFIG,
      title:
        category === "client"
          ? "Client order performance"
          : "Cost center order performance",
      legends: [
        { label: "High risk orders", color: "#FB5C5B", key: "HIGH_RISK" },
        {
          label: "Non high risk orders",
          color: "#A0AEC0",
          key: "NON_HIGH_RISK",
        },
      ],
      affectedColor: "#FB5C5B",
      nonAffectedColor: "#A0AEC0",
      opacity: 0.3,
    };
  },
};
