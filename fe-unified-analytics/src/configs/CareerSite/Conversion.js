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
    "engagement_conversion_events.event_month": {
      "value": "2024-05"
    },
    "engagement_conversion_events.cs_visits": {
      "value": 55284,
      "rendered": "55,284"
    },
    "engagement_conversion_events.visited_jobsite": {
      "value": 36270,
      "rendered": "36,270"
    },
    "engagement_conversion_events.applied_for_job": {
      "value": 1377,
      "rendered": "1,377"
    },
    "engagement_conversion_events.completed_applications": {
      "value": 1
    },
    "visited_job_page": {
      "rendered": "65.61%",
      "value": 0.656066854786195
    },
    "visitors_apply_for_job": {
      "rendered": "3.80%",
      "value": 0.03796526054590571
    },
    "completed_the_application": {
      "rendered": "0.07%",
      "value": 0.0007262164124909223
    },
    "jobsite_visit_diff": {
      "rendered": "",
      "value": null
    },
    "job_apply_diff": {
      "rendered": "",
      "value": null
    },
    "apply_completed_diff": {
      "rendered": "",
      "value": null
    }
  },
  {
    "engagement_conversion_events.event_month": {
      "value": "2024-06"
    },
    "engagement_conversion_events.cs_visits": {
      "value": 10042,
      "rendered": "10,042"
    },
    "engagement_conversion_events.visited_jobsite": {
      "value": 5516,
      "rendered": "5,516"
    },
    "engagement_conversion_events.applied_for_job": {
      "value": 10
    },
    "engagement_conversion_events.completed_applications": {
      "value": 0
    },
    "visited_job_page": {
      "rendered": "54.93%",
      "value": 0.5492929695279825
    },
    "visitors_apply_for_job": {
      "rendered": "0.18%",
      "value": 0.0018129079042784628
    },
    "completed_the_application": {
      "rendered": "0.00%",
      "value": 0
    },
    "jobsite_visit_diff": {
      "rendered": "-84.79%",
      "value": -0.8479183898538737
    },
    "job_apply_diff": {
      "rendered": "-99.27%",
      "value": -0.9927378358750908
    },
    "apply_completed_diff": {
      "rendered": "-100.00%",
      "value": -1
    }
  }
]

