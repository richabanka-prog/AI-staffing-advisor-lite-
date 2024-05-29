export const CONVERSION_CONFIG = {
  showTitle: true,
  title: "Conversion",
  "singleRecord": true,
  "recordPosition": "last",
  descriptionSuffix: " from previous period",
  iconHeight: 24,
  iconWidth: 24,
  isDiffIconRequired: true,
  descriptionDefaultText: "No change from previous perid",
  dataConfig: [
    {
      title: "Visited jobs page",
      countTargetKey: "visited_job_page",
      countValueKey: "rendered",
    },
    {
      title: "Visitors apply for job",
      countTargetKey: "visitors_apply_for_job",
      countValueKey: "rendered",
      descriptionTargetKey: "job_apply_diff",
      descriptionValueKey: "rendered"
    },
    {
      title: "Complete the application",
      countTargetKey: "completed_the_application",
      countValueKey: "rendered",
      descriptionTargetKey: "apply_completed_diff",
      descriptionValueKey: "rendered"
    }
  ],
  orientation: "vertical"
}

export const CONVERSION_DATA = [
  {
    "engagement_conversion_events.event_month": {
      "value": "2024-04"
    },
    "engagement_conversion_events.cs_visits": {
      "value": null,
      "filterable_value": "NULL"
    },
    "engagement_conversion_events.visited_jobsite": {
      "value": null,
      "filterable_value": "NULL"
    },
    "engagement_conversion_events.applied_for_job": {
      "value": null,
      "filterable_value": "NULL"
    },
    "engagement_conversion_events.completed_applications": {
      "value": null,
      "filterable_value": "NULL"
    },
    "visited_job_page": {
      "rendered": "",
      "value": null
    },
    "visitors_apply_for_job": {
      "rendered": "",
      "value": null
    },
    "completed_the_application": {
      "rendered": "",
      "value": null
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
      "value": "2024-05"
    },
    "engagement_conversion_events.cs_visits": {
      "value": null,
      "filterable_value": "NULL"
    },
    "engagement_conversion_events.visited_jobsite": {
      "value": null,
      "filterable_value": "NULL"
    },
    "engagement_conversion_events.applied_for_job": {
      "value": null,
      "filterable_value": "NULL"
    },
    "engagement_conversion_events.completed_applications": {
      "value": null,
      "filterable_value": "NULL"
    },
    "visited_job_page": {
      "rendered": "",
      "value": 10
    },
    "visitors_apply_for_job": {
      "rendered": "",
      "value": 89
    },
    "completed_the_application": {
      "rendered": "",
      "value": 23
    },
    "jobsite_visit_diff": {
      "rendered": "",
      "value": +12
    },
    "job_apply_diff": {
      "rendered": "+22%",
      "value": +45
    },
    "apply_completed_diff": {
      "rendered": "-44%",
      "value": -44
    }
  }
]

