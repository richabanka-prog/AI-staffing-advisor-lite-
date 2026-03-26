import Withdrawal from "../../../../../../widgets/PredictiveAnalytics/detailedInsights/Withdrawal";

const WIDGET_IDENTIFIER = "predictive_analytics_withdrawal_insight_nested";

export const CONFIG = {
  showTitle: true,
  title: "Withdrawal rate across orders",
  labelKey: "Withdrawal Percent",
  countKey: "Job Count",
  entityWithdrawalKey: "Entity Withdrawal Rate",
};

export const WITHDRAWAL_CONFIG_MAP = {
  identifierKey: WIDGET_IDENTIFIER,
  Component: Withdrawal,
  config: CONFIG,
};
