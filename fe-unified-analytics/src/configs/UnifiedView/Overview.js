export const OVERVIEW_CONFIG = {
  "showTitle": true,
  "title": "Overview",
  "metrics": [
    {
      "title": "Open jobs",
      "metricTargetKey": "unified_overview.open_jobs",
      "metricValueKey": "value",
      "diffTargetKey": "Spend_converted_diff",
      "diffValueKey": "rendered",
      "icon": "cpc"
    },
    {
      "title": "Hires",
      "metricTargetKey": "unified_overview.hires",
      "metricValueKey": "value",
      "diffTargetKey": "CPC_converted_diff",
      "diffValueKey": "rendered",
      "icon": "cpc"
    },
    {
      "title": "Average fill rate",
      "metricTargetKey": "unified_overview.avg_fill_rate",
      "metricValueKey": "value",
      "diffTargetKey": "CPA_converted_diff",
      "diffValueKey": "rendered",
      "icon": "cpc"
    },
  ]
}

export const OVERVIEW_DATA = [
  {
    "unified_overview.prev_current": {
      "value": "Current"
    },
    "unified_overview.open_jobs": {
      "value": 224
    },
    "unified_overview.hires": {
      "value": 573
    },
    "unified_overview.avg_fill_rate": {
      "value": 71.8946,
      "rendered": "71.89"
    }
  }
]