export const TRAFFIC_CONFIG = {
  showTitle: true,
  title: "Traffic",
  dataConfig: [
    {
      title: "Unique visitors",
      icon: "demand",
      targetKey: "career_site_events.unique_user",
      valueKey: "value",
      type: "number"
    },
    {
      title: "Session duration",
      icon: "demand",
      targetKey: "career_site_events.session_duration",
      valueKey: "value",
      type: "number"
    }
  ],
  orientation: "vertical"
}

export const TRAFFIC_DATA = [
  {
    "career_site_events.event_month": {
      "value": "2024-05",
    },
    "career_site_events.unique_user": {
      "value": 10059,
      "rendered": "10,059"
    },
    "career_site_events.session_duration": {
      "value": 106.721929957385,
      "rendered": "17:19:35"
    }
  }
]