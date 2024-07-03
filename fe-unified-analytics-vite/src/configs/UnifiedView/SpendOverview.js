export const SPEND_OVERVIEW_CONFIG = {
  "showTitle": true,
  "title": "Spend overview",
  "labelTargetKey": "career_site_events.event_source",
  "labelValueKey": "value",
  "valueTargetKey": "career_site_events.total_users",
  "valueValueKey": "value",
  "colors": [
    "#649EF5",
    "#59CEE0",
    "#303F9F",
    "#ED8C8C",
    "#A7A7A7"
  ],
  "isTriggerLocalFilterRequired": false,
  "orientation": "vertical"
}

export const SPEND_OVERVIEW_DATA = [
  {
    "career_site_events.event_source": {
      "value": "CRM"
    },
    "career_site_events.percent_total_visitors": {
      "value": 0.5870755750273823,
      "rendered": "1%"
    },
    "career_site_events.total_users": {
      "value": 134
    }
  },
  {
    "career_site_events.event_source": {
      "value": "ORGANIC"
    },
    "career_site_events.percent_total_visitors": {
      "value": 85.6736035049288,
      "rendered": "86%"
    },
    "career_site_events.total_users": {
      "value": 19555,
      "rendered": "19,555"
    }
  },
  {
    "career_site_events.event_source": {
      "value": "Others"
    },
    "career_site_events.percent_total_visitors": {
      "value": 13.739320920043813,
      "rendered": "14%"
    },
    "career_site_events.total_users": {
      "value": 3136,
      "rendered": "3,136"
    }
  }
]