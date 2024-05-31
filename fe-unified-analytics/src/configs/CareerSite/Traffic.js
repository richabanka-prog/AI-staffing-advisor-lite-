export const TRAFFIC_CONFIG = {
  "showTitle": true,
  "title": "Traffic",
  "singleRecord": true,
  "recordPosition": "last",
  "descriptionSuffix": " from previous period",
  "iconHeight": 24,
  "iconWidth": 24,
  "isDiffIconRequired": true,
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
      "countValueKey": "rendered"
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
      "value": "2024-05"
    },
    "career_site_events.unique_users": {
      "value": 13446,
      "rendered": "13,446"
    },
    "career_site_events.average_session_duration": {
      "value": 1.646507231272,
      "rendered": "39:30:58"
    },
    "bounce_rate.bounced_session": {
      "value": 16766,
      "rendered": "16,766",
      "filterable_value": "16766.0"
    },
    "bounce_rate.unique_session": {
      "value": 24503,
      "rendered": "24,503",
      "filterable_value": "24503.0"
    },
    "bounce_rate": {
      "rendered": "68.42%",
      "value": 0.6842427457862302
    }
  }
]