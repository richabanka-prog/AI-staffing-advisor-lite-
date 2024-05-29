export const OVERVIEW_CONFIG = {
  showTitle: true,
  title: "Overview",
  metrics: [
    {
      title: "Spend",
      metricTargetKey: "entity_performance.spend_converted",
      metricValueKey: "value",
      diffTargetKey: "Spend_converted_diff",
      diffValueKey: "rendered"
    },
    {
      title: "CPC",
      metricTargetKey: "entity_performance.CPC",
      metricValueKey: "value",
      diffTargetKey: "CPC_converted_diff",
      diffValueKey: "rendered"
    },
    {
      title: "CPA",
      metricTargetKey: "entity_performance.CPA",
      metricValueKey: "value",
      diffTargetKey: "CPA_converted_diff",
      diffValueKey: "rendered"
    },
    {
      title: "CPH",
      metricTargetKey: "entity_performance.CPH",
      metricValueKey: "value",
      diffTargetKey: "CPH_converted_diff",
      diffValueKey: "rendered"
    }
  ],
}
