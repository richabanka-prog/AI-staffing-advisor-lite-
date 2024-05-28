export const TRAFFIC_CONFIG = {
  "showTitle": true,
  "title": "Traffic",
  "dataConfig": [
    {
      "title": "Unique visitors",
      "icon": "demand",
      "targetKey": "career_site_events.unique_users",
      "valueKey": "value",
      "type": "number"
    },
    {
      "title": "Session duration",
      "icon": "demand",
      "targetKey": "career_site_events.average_session_duration",
      "valueKey": "value",
      "type": "number"
    },
    {
      "title": "Bounce rate",
      "icon": "demand",
      "targetKey": "bounce_rate",
      "valueKey": "value",
      "type": "number"
    }
  ],
  "orientation": "vertical"
}

export const TRAFFIC_DATA = [
  {
    "career_site_events.event_month": {
      "value": "2024-05",
    },
    "career_site_events.unique_users": {
      "value": 12002,
      "rendered": "12,002"
    },
    "career_site_events.average_session_duration": {
      "value": 1.378003580798,
      "rendered": "33:04:20"
    },
    "bounce_rate.bounced_session": {
      "value": 14981,
      "rendered": "14,981",
      "filterable_value": "14981.0"
    },
    "bounce_rate.unique_session": {
      "value": 21943,
      "rendered": "21,943",
      "filterable_value": "21943.0"
    },
    "bounce_rate": {
      "value": 0.6827234197694025,
      "rendered": "68.27%"
    }
  }
]