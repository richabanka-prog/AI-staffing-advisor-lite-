export const OVERVIEW_CONFIG = {
  "showTitle": true,
  "title": "Overview",
  "metrics": [
    {
      "title": "Open jobs",
      "metricTargetKey": "unified_overview.open_jobs",
      "metricValueKey": "value",
      "icon": "jobs",
      diffTargetKey: "open_job_diff",
      diffValueKey: "rendered"
    },
    {
      "title": "Hires",
      "metricTargetKey": "unified_overview.hires",
      "metricValueKey": "value",
      "icon": "hires",
      diffTargetKey: "hires_diff",
      diffValueKey: "rendered"
    },
    {
      "title": "Average fill rate",
      "metricTargetKey": "unified_overview.avg_fill_rate",
      "metricValueKey": "value",
      "icon": "fill-rate",
      diffTargetKey: "fill_rate_diff",
      diffValueKey: "rendered"
    },
  ]
}

export const OVERVIEW_DATA = [
  {
    "unified_overview.prev_current": {
      "value": "Current"
    },
    "unified_overview.open_jobs": {
      "value": 1989,
      "rendered": "1,989"
    },
    "unified_overview.hires": {
      "value": 1162,
      "rendered": "1,162"
    },
    "unified_overview.avg_fill_rate": {
      "value": 25.038057142857145,
      "rendered": "25.04"
    },
    "open_job_diff": {
      "value": null,
      "rendered": "∅"
    },
    "hires_diff": {
      "value": null,
      "rendered": "∅"
    },
    "fill_rate_diff": {
      "value": null,
      "rendered": "∅"
    }
  },
  {
    "unified_overview.prev_current": {
      "value": "Previous"
    },
    "unified_overview.open_jobs": {
      "value": 1954,
      "rendered": "1,954"
    },
    "unified_overview.hires": {
      "value": 5207,
      "rendered": "5,207"
    },
    "unified_overview.avg_fill_rate": {
      "value": 72.6862375,
      "rendered": "72.69"
    },
    "open_job_diff": {
      "value": -0.017596782302664656,
      "rendered": "-1.76%"
    },
    "hires_diff": {
      "value": 3.481067125645439,
      "rendered": "348.11%"
    },
    "fill_rate_diff": {
      "value": 1.9030302585093322,
      "rendered": "190.30%"
    }
  }
]
