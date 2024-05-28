export const TRAFFIC_CONFIG = {
  "showTitle": true,
  "title": "Traffic",
  "singleRecord": true,
  "recordPosition": "last",
  descriptionSuffix: " from previous period",
  iconHeight: 24,
  iconWidth: 24,
  isDiffIconRequired: true,
  descriptionDefaultText: "No change from previous perid",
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
      "icon": "demand",
      "countTargetKey": "career_site_events.average_session_duration",
      "countValueKey": "value",
      "type": "number"
    },
    {
      "title": "Bounce rate",
      "icon": "demand",
      "countTargetKey": "bounce_rate",
      "countValueKey": "value",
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
      "value": 12037,
      "rendered": "12,037"
    },
    "career_site_events.average_session_duration": {
      "value": 1.374316263868,
      "rendered": "32:59:01"
    },
    "bounce_rate.bounced_session": {
      "value": 15021,
      "rendered": "15,021",
      "filterable_value": "15021.0"
    },
    "bounce_rate.unique_session": {
      "value": 21999,
      "rendered": "21,999",
      "filterable_value": "21999.0"
    },
    "bounce_rate": {
      "value": 0.6828037638074458,
      "rendered": "68.28%"
    }
  }
]