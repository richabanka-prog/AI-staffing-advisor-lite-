import QuickWins from "../../../../../../widgets/PredictiveAnalytics/detailedInsights/QuickWins";

const WIDGET_IDENTIFIER = "predictive_analytics_job_performance_nested";

export const CONFIG = {
  showTitle: true,
  title: "Client job performance",
  labelKey: "Job ID",
  titleKey: "Job Title",
  timeToFillKey: "Average Time to Fill (in days)",
  fillProbabilityKey: "Fill Probability",
  riskScoreKey: "Risk Score",
  entityAvgTimeToFillKey: "Entity Average Time to Fill (in days)",
  entityFillProbabilityKey: "Entity Fill Probability",
};

export const QUICK_WINS_CONFIG_MAP = {
  identifierKey: WIDGET_IDENTIFIER,
  Component: QuickWins,
  getConfig: (insight) => {
    const category = insight?.Category;
    return {
      ...CONFIG,
      title: category === "client" ? "Client order performance" : "Cost center order performance",
      legends: [
        { label: "Quick wins orders", color: "#85CB8B", key: "HIGH_RISK" },
        { label: "Non quick wins orders", color: "#A0AEC0", key: "NON_HIGH_RISK" },
      ],
      affectedColor: "#85CB8B",
      nonAffectedColor: "#A0AEC0",
    };
  },
};
