export const CONVERSION_CONFIG = {
  "showTitle": true,
  "title": "Unique Visitor Conversion",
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
      "title": "Visitors started the application",
      "countTargetKey": "visitors_applied_for_job",
      "countValueKey": "rendered",
      "descriptionTargetKey": "job_applied_diff",
      "descriptionValueKey": "rendered"
    },
    {
      "title": "Visitors completed the application",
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
    "conversion_events.prev_current": {
      "value": "Previous"
    },
    "conversion_events.cs_visits": {
      "value": 110
    },
    "conversion_events.job_site_visits": {
      "value": 84
    },
    "conversion_events.apply_started": {
      "value": 0
    },
    "conversion_events.apply_completed": {
      "value": 0
    },
    "visited_job_page": {
      "rendered": "76.36%",
      "value": 0.7636363636363637
    },
    "visitors_applied_for_job": {
      "rendered": "0.00%",
      "value": 0
    },
    "completed_the_application": {
      "rendered": "0.00%",
      "value": 0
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
  },
  {
    "conversion_events.prev_current": {
      "value": "Current"
    },
    "conversion_events.cs_visits": {
      "value": 3036,
      "rendered": "3,036"
    },
    "conversion_events.job_site_visits": {
      "value": 3027,
      "rendered": "3,027"
    },
    "conversion_events.apply_started": {
      "value": 56
    },
    "conversion_events.apply_completed": {
      "value": 0
    },
    "visited_job_page": {
      "rendered": "99.70%",
      "value": 0.9970355731225297
    },
    "visitors_applied_for_job": {
      "rendered": "1.84%",
      "value": 0.01844532279314888
    },
    "completed_the_application": {
      "rendered": "0.00%",
      "value": 0
    },
    "jobsite_visit_diff": {
      "rendered": "30.56%",
      "value": 0.30564182194616973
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