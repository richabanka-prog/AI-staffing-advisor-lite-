export const CONVERSION_CONFIG = {
  showTitle: true,
  title: "Conversion",
  dataConfig: [
    {
      title: "Visited jobs page",
      targetKey: "career_site_events.unique_user",
      valueKey: "value",
      type: "number"
    },
    {
      title: "Visitors apply for job",
      targetKey: "career_site_events.session_duration",
      valueKey: "value",
      type: "number",
      descriptionTargetKey: "career_site_events.session_duration_desc",
      descriptionValueKey: "value"
    },
    {
      title: "Complete the application",
      targetKey: "career_site_events.compete_app",
      valueKey: "value",
      type: "number",
      descriptionTargetKey: "career_site_events.compete_app_desc",
      descriptionValueKey: "value"
    }
  ],
  orientation: "vertical"
}

export const CONVERSION_DATA = [
  {
    "career_site_events.event_month": {
      "value": "2024-05",
    },
    "career_site_events.unique_user": {
      "value": 10059,
      "rendered": "10,059"
    },
    "career_site_events.compete_app": {
      "value": 10059,
      "rendered": "10,059"
    },
    "career_site_events.session_duration": {
      "value": 106.721929957385,
      "rendered": "17:19:35"
    },
    "career_site_events.session_duration_desc": {
      "value": "54% drop on job search"
    },
    "career_site_events.compete_app_desc": {
      "value": "42% drop on personal detail form"
    }
  }
]
