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
      descriptionValueKey: "value"
    },
    {
      title: "Complete the application",
      countTargetKey: "completed_the_application",
      countValueKey: "rendered",
      descriptionTargetKey: "apply_completed_diff",
      descriptionValueKey: "value"
    }
  ],
  orientation: "vertical"
}

export const CONVERSION_DATA = [
  {
    "engagement_conversion_events.event_month": {
      "value": "2024-04",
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
      "value": null,
      "rendered": "null"
    },
    "visitors_apply_for_job": {
      "value": null,
      "rendered": "null"
    },
    "completed_the_application": {
      "value": null,
      "rendered": "null"
    },
    "jobsite_visit_diff": {
      "value": null,
      "rendered": "null"
    },
    "job_apply_diff": {
      "value": null,
      "rendered": "null"
    },
    "apply_completed_diff": {
      "value": null,
      "rendered": "null"
    }
  },
  {
    "engagement_conversion_events.event_month": {
      "value": "2024-05",
    },
    "engagement_conversion_events.cs_visits": {
      "value": 44446,
      "rendered": "44,446"
    },
    "engagement_conversion_events.visited_jobsite": {
      "value": 29412,
      "rendered": "29,412"
    },
    "engagement_conversion_events.applied_for_job": {
      "value": 1282,
      "rendered": "1,282"
    },
    "engagement_conversion_events.completed_applications": {
      "value": 1
    },
    "visited_job_page": {
      "value": 0.6617468388606399,
      "rendered": "66.17%"
    },
    "visitors_apply_for_job": {
      "value": 0.04358765129878961,
      "rendered": "4.36%"
    },
    "completed_the_application": {
      "value": 0.00078003120124805,
      "rendered": "0.08%"
    },
    "jobsite_visit_diff": {
      "value": null,
      "rendered": "null"
    },
    "job_apply_diff": {
      "value": null,
      "rendered": "null"
    },
    "apply_completed_diff": {
      "value": null,
      "rendered": "null"
    }
  }
]

