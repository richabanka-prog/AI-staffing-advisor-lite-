export const OVERVIEW_CONFIG = {
  "showTitle": true,
  "title": "Overview",
  parseDiffFromPrevious: true,
  prevCurrentTargetKey: "unified_overview.prev_current",
  prevCurrentValueKey: "value",
  "metrics": [
    {
      "title": "Open jobs",
      "metricTargetKey": "unified_overview.open_jobs",
      "metricValueKey": "value",
      "icon": "jobs"
    },
    {
      "title": "Hires",
      "metricTargetKey": "unified_overview.hires",
      "metricValueKey": "value",
      "icon": "hires"
    },
    {
      "title": "Average fill rate",
      "metricTargetKey": "unified_overview.avg_fill_rate",
      "metricValueKey": "value",
      "icon": "fill-rate"
    },
  ]
}

export const OVERVIEW_DATA = [
  {
    "unified_overview.prev_current": {
      "value": "Current"
    },
    "unified_overview.open_jobs": {
      "value": 3177,
      "rendered": "3,177"
    },
    "unified_overview.hires": {
      "value": 8360,
      "rendered": "8,360"
    },
    "unified_overview.avg_fill_rate": {
      "value": 72.24753571428572,
      "rendered": "72.25"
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
