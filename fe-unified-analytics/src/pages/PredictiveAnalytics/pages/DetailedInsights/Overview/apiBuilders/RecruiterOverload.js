import RecruiterOverload from "../../../../../../widgets/PredictiveAnalytics/detailedInsights/RecruiterOverload";

const WIDGET_IDENTIFIER = "predictive_analytics_recruiter_overload_insight_nested";

export const CONFIG = {
  showTitle: true,
  title: "Open orders across recruiters",
  labelKey: "Recruiter",
  riskyJobsKey: "Risky Jobs",
  otherJobsKey: "Others",
  totalJobsKey: "Total Jobs",
};

export const RECRUITER_OVERLOAD_CONFIG_MAP = {
  identifierKey: WIDGET_IDENTIFIER,
  Component: RecruiterOverload,
  config: CONFIG,
};
