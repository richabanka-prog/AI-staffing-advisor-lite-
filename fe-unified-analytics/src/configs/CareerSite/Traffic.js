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
      targetKey: "career_site_events.average_session_duration",
      valueKey: "value",
      type: "number"
    },
    {
      title: "Bounce rate",
      icon: "demand",
      targetKey: "bounce_rate.bounce_rate",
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
      "value": 3765,
      "rendered": "3,765"
    },
    "career_site_events.average_session_duration": {
      "value": 2.930819903088,
      "rendered": "22:20:23"
    },
    "bounce_rate.bounce_rate": {
      "value": 0.5365845555555555,
      "rendered": "53.66%"
    }
  }
]