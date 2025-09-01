import LineChartWidget from "../../../../../../widgets/common/LineChartWidget";

const WIDGET_IDENTIFIER = "predictive_analytics_affected_orders_nested"

export const CONFIG = {
  "showTitle": true,
  "title": "Affected orders over time",
  xAxisKey: "Event Date",
  yAxisKey: "Affected Orders",
  color: "#525DC2",
  yAxisLabel: "No of orders"
}

export const TIMELINE_CONFIG_MAP = {
  identifierKey: WIDGET_IDENTIFIER,
  Component: LineChartWidget,
  config: CONFIG
}