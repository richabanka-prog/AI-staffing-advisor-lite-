export const CONVERSION_CONFIG = {
  showTitle: true,
  title: "Conversion",
  dataConfig: [
    {
      title: "Visited jobs page",
      targetKey: "engagement_conversion_events.visited_job_page",
      valueKey: "rendered",
    },
    {
      title: "Visitors apply for job",
      targetKey: "engagement_conversion_events.apply_complete_percent",
      valueKey: "rendered",
      descriptionTargetKey: "career_site_events.session_duration_desc",
      descriptionValueKey: "value"
    },
    {
      title: "Complete the application",
      targetKey: "engagement_conversion_events.apply_complete_percent",
      valueKey: "rendered",
      descriptionTargetKey: "career_site_events.compete_app_desc",
      descriptionValueKey: "value"
    }
  ],
  orientation: "vertical"
}

export const CONVERSION_DATA = [
  {
    "engagement_conversion_events.created_month": {
      "value": "2024-05",
    },
    "engagement_conversion_events.visited_job_page": {
      "value": 0.45,
      "rendered": "45.00%"
    },
    "engagement_conversion_events.apply_start_percent": {
      "value": 0.23,
      "rendered": "23.00%"
    },
    "engagement_conversion_events.apply_complete_percent": {
      "value": 0.11,
      "rendered": "11.00%"
    }
  }
]
