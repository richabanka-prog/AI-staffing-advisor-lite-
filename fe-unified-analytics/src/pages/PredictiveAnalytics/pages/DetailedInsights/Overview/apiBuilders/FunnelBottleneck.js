import FunnelBottleneck from "../../../../../../widgets/PredicticeAnalytics/detailedInsights/FunnelBottleneck";

const WIDGET_IDENTIFIER = "predictive_analytics_funnel_bottleneck_nested"

export const CONFIG = {
  "showTitle": true,
  "title": "Bottlenecked vs healthy positions funnel",
  labelKey: "Funnel Metric",
  valueKey: "Funnel Value",
  dropKey: "Drop from previous state",
  overallValueKey: "Healthy Funnel Value",
  overallDropKey: "Healthy Drop from previous state"
}

export const FUNNEL_BOTTLENECK_CONFIG_MAP = {
  identifierKey: WIDGET_IDENTIFIER,
  Component: FunnelBottleneck,
  config: CONFIG,
  fullRow: true
}