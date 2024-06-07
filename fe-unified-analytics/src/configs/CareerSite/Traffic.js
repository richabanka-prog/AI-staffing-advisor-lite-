export const TRAFFIC_CONFIG = {
  "showTitle": true,
  "title": "Traffic",
  "singleRecord": true,
  "recordPosition": "last",
  "descriptionSuffix": " from previous period",
  "iconHeight": 24,
  "iconWidth": 24,
  "isDiffIconRequired": false,
  "descriptionDefaultText": "No change from previous period",
  "dataConfig": [
    {
      "title": "Unique visitors",
      "icon": "demand",
      "countTargetKey": "career_site_events.unique_users",
      "countValueKey": "value",
      "type": "number"
    },
    {
      "title": "Session duration",
      "icon": "postingDuration",
      "countTargetKey": "career_site_events.average_session_duration",
      "countValueKey": "value",
      type: "time"
    },
    {
      "title": "Bounce rate",
      "icon": "bounce",
      "countTargetKey": "bounce_rate",
      "countValueKey": "rendered"
    }
  ],
  "orientation": "vertical"
}

export const TRAFFIC_DATA = [
  {
    "career_site_events.event_month": {
      "value": "2024-06"
    },
    "career_site_events.unique_users": {
      "value": 219
    },
    "career_site_events.average_session_duration": {
      "value": 97.324783641161
    },
    "bounce_rate.bounced_session": {
      "value": 162,
      "filterable_value": "162.0"
    },
    "bounce_rate.unique_session": {
      "value": 353,
      "filterable_value": "353.0"
    },
    "bounce_rate": {
      "rendered": "45.89%",
      "value": 0.45892351274787535
    }
  }
]