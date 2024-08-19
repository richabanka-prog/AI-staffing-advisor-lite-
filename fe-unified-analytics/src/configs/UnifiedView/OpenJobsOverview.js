export const OPEN_JOBS_OVERVIEW_CONFIG = {
  "showTitle": true,
  "title": "Open jobs overview",
  "labelTargetKey": "open_jobs_overview.job_type",
  "labelValueKey": "value",
  valueType: "sum",
  breakupDataMap: [
    {
      label: "On track",
      dataTargetKey: "open_jobs_overview.on_track",
      dataValueKey: "value"
    },
    {
      label: "At risk",
      dataTargetKey: "open_jobs_overview.at_risk",
      dataValueKey: "value"
    }
  ],
  "colors": [
    "#4DCFE1",
    "#5C6BC0",
    "#64B4F6"
  ]
}

export const OPEN_JOBS_OVERVIEW_DATA = [
  {
    "open_jobs_overview.job_type": {
      "value": "Easy to fill Jobs"
    },
    "open_jobs_overview.on_track": {
      "value": 514
    },
    "open_jobs_overview.at_risk": {
      "value": 211
    }
  },
  {
    "open_jobs_overview.job_type": {
      "value": "Hard to fill Jobs"
    },
    "open_jobs_overview.on_track": {
      "value": 327
    },
    "open_jobs_overview.at_risk": {
      "value": 728
    }
  }
]
