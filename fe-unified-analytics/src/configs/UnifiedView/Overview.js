export const OVERVIEW_CONFIG = {
  "showTitle": true,
  "title": "Overview",
  "prevCurrentTargetKey": "unified_overview.prev_current",
  "prevCurrentValueKey": "value",
  "parseDiffFromPrevious": true,
  "metrics": [
    {
      "title": "Open jobs",
      "metricTargetKey": "unified_overview.open_jobs",
      "metricValueKey": "value",
      "icon": "jobs",
      diffTargetKey: "open_job_diff",
      diffValueKey: "rendered",
      showDecimal: false
    },
    {
      "title": "Hires",
      "metricTargetKey": "unified_overview.unique_job_hires",
      "metricValueKey": "value",
      "icon": "hires",
      diffTargetKey: "hires_diff",
      diffValueKey: "rendered",
      showDecimal: false
    },
    {
      "title": "Average fill rate",
      "metricTargetKey": "unified_overview.fill_rate",
      "metricValueKey": "rendered",
      "icon": "fill-rate",
      diffTargetKey: "fill_rate_diff",
      diffValueKey: "rendered",
      showDecimal: false
    },
  ]
}

export const OVERVIEW_DATA = [
  {
    "unified_overview.prev_current": {
      "value": "Current"
    },
    "unified_overview.open_jobs": {
      "value": 405
    },
    "unified_overview.unique_job_hires": {
      "value": 572
    },
    "unified_overview.fill_rate": {
      "value": 0.5854659999999999,
      "rendered": "59%"
    },
    "open_job_diff": {
      "rendered": "",
      "value": null
    },
    "hires_diff": {
      "rendered": "",
      "value": null
    },
    "fill_rate_diff": {
      "rendered": "",
      "value": null
    }
  }
]
