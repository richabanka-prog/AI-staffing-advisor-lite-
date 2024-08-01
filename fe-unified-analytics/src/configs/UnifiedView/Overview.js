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
      "value": 1641,
      "rendered": "1,641"
    },
    "unified_overview.hires": {
      "value": 4250,
      "rendered": "4,250"
    },
    "unified_overview.avg_fill_rate": {
      "value": 72.11995714285715,
      "rendered": "72.12"
    }
  },
  {
    "unified_overview.prev_current": {
      "value": "Previous"
    },
    "unified_overview.open_jobs": {
      "value": 762
    },
    "unified_overview.hires": {
      "value": 1855,
      "rendered": "1,855"
    },
    "unified_overview.avg_fill_rate": {
      "value": 70.851625,
      "rendered": "70.85"
    }
  }
]
