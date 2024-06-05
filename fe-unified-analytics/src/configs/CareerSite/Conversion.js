export const CONVERSION_CONFIG = {
  "showTitle": true,
  "title": "Conversion",
  "singleRecord": true,
  "recordPosition": "last",
  "descriptionSuffix": " from previous period",
  "iconHeight": 24,
  "iconWidth": 24,
  "isDiffIconRequired": true,
  "descriptionDefaultText": "No change from previous period",
  "dataConfig": [
    {
      "title": "Visited jobs page",
      "countTargetKey": "visited_job_page",
      "countValueKey": "rendered",
      "descriptionTargetKey": "jobsite_visit_diff",
      "descriptionValueKey": "rendered"
    },
    {
      "title": "Visitors applied for job",
      "countTargetKey": "visitors_apply_for_job",
      "countValueKey": "rendered",
      "descriptionTargetKey": "job_apply_diff",
      "descriptionValueKey": "rendered"
    },
    {
      "title": "Completed the application",
      "countTargetKey": "completed_the_application",
      "countValueKey": "rendered",
      "descriptionTargetKey": "apply_completed_diff",
      "descriptionValueKey": "rendered"
    }
  ],
  "orientation": "vertical"
}

export const CONVERSION_DATA = [
  {
    "engagement_conversion_events.prev_current": {
      "value": "Current"
    },
    "engagement_conversion_events.cs_visits": {
      "value": 42510,
      "rendered": "42,510"
    },
    "engagement_conversion_events.visited_jobsite": {
      "value": 28017,
      "rendered": "28,017"
    },
    "engagement_conversion_events.applied_for_job": {
      "value": 0
    },
    "engagement_conversion_events.completed_applications": {
      "value": 0
    },
    "visited_job_page": {
      "rendered": "65.91%",
      "value": 0.6590684544812985
    },
    "visitors_applied_for_job": {
      "rendered": "0.00%",
      "value": 0
    },
    "completed_the_application": {
      "rendered": "",
      "value": null
    },
    "jobsite_visit_diff": {
      "rendered": "",
      "value": null
    },
    "job_applied_diff": {
      "rendered": "",
      "value": null
    },
    "apply_completed_diff": {
      "rendered": "",
      "value": null
    }
  }
]
