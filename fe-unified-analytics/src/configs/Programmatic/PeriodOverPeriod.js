export const TREND_ANALYSIS_OPTIONS = {
  metrics: [
    { key: "entity_performance.spend_converted", display: "Spend" },
    { key: "entity_performance.clicks", display: "Clicks" },
    { key: 'entity_performance.applies', display: "Applies" },
    { key: 'entity_performance.hires', display: "Hires" },
    { key: 'entity_performance.CTA', display: "CTA" },
    { key: 'entity_performance.CPC', display: "CPC" },
    { key: 'entity_performance.CPA', display: "CPA" },
  ],
  period: [
    {
      display: "Preceding period (Match day of week)",
      value: "ppmdw"
    },
    {
      display: "Same period last year (Match day of week)",
      value: "spmdw"
    },
    {
      display: "Preceding period",
      value: "pp"
    },
    {
      display: "Same period last year",
      value: "sp"
    },
  ]
}

export const TREND_ANALYSIS_CONFIG = {
  showTitle: true,
  title: "Period over period comparison on",
  optionSelection: true,
  periodSelection: false,
  dateTargetKey: "entity_performance.event_publisher_date",
  dateValueKey: "value",
  periodTargetKey: "entity_performance.prev_current",
  periodValueKey: "value",
  modifiedDateTargetKey: "entity_performance.modified_date",
  modifiedDateValueKey: "value",
  periodFilterTargetKey: "entity_performance.period_selection",
  periodFilterValueKey: "value",
  dateFilterTargetKey: "entity_performance.trend_period_filter",
  dateFilterValueKey: "value",
  periodUpdateFilter: "entity_performance.period_selection",
  options: TREND_ANALYSIS_OPTIONS
}
