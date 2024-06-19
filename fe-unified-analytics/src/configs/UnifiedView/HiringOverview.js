export const HIRING_OVERVIEW_CONFIG = {
  "showTitle": true,
  "title": "Hiring overview",
  "singleRecord": true,
  "recordPosition": "last",
  "descriptionSuffix": " from previous period",
  "iconHeight": 24,
  "iconWidth": 24,
  "isDiffIconRequired": true,
  "descriptionDefaultText": "No change from previous period",
  "statTargetKey": "engagement_conversion_events.cs_visits",
  "statValueKey": "value",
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
      "countTargetKey": "visitors_applied_for_job",
      "countValueKey": "rendered",
      "descriptionTargetKey": "job_applied_diff",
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

export const HIRING_OVERVIEW_DATA = [
  {
    "engagement_conversion_events.prev_current": {
      "value": "Previous"
    },
    "engagement_conversion_events.cs_visits": {
      "value": 48079,
      "rendered": "48,079"
    },
    "engagement_conversion_events.visited_jobsite": {
      "value": 29725,
      "rendered": "29,725"
    },
    "engagement_conversion_events.applied_for_job": {
      "value": 1189,
      "rendered": "1,189"
    },
    "engagement_conversion_events.completed_applications": {
      "value": 0
    },
    "visited_job_page": {
      "rendered": "61.83%",
      "value": 0.618253291457809
    },
    "visitors_applied_for_job": {
      "rendered": "4.00%",
      "value": 0.04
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
    "engagement_conversion_events.prev_current": {
      "value": "Current"
    },
    "engagement_conversion_events.cs_visits": {
      "value": 29116,
      "rendered": "29,116"
    },
    "engagement_conversion_events.visited_jobsite": {
      "value": 17257,
      "rendered": "17,257"
    },
    "engagement_conversion_events.applied_for_job": {
      "value": 39
    },
    "engagement_conversion_events.completed_applications": {
      "value": 0
    },
    "visited_job_page": {
      "rendered": "59.27%",
      "value": 0.5926981728259376
    },
    "visitors_applied_for_job": {
      "rendered": "0.23%",
      "value": 0.002259952483050356
    },
    "completed_the_application": {
      "rendered": "0.00%",
      "value": 0
    },
    "jobsite_visit_diff": {
      "rendered": "-41.94%",
      "value": -0.4194449116904962
    },
    "job_applied_diff": {
      "rendered": "-96.72%",
      "value": -0.9671993271656855
    },
    "apply_completed_diff": {
      "rendered": "",
      "value": null
    }
  }
]