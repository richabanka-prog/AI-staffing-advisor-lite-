
export const PAGE_WISE_METRICS_CONFIG = {
  "showTitle": true,
  "title": "Page wise metrics",
  "sortSelection": true,
  "sortFilterKey": "career_site_events.sort_by",
  "columns": [
    {
      "title": "Page",
      "dataTargetKey": "career_site_events.page_name",
      "dataValueKey": "value"
    },
    {
      "title": "Bounce rate",
      "dataTargetKey": "bounce_rate.bounce_rate",
      "dataValueKey": "rendered"
    },
    {
      "title": "Average time spent",
      "dataTargetKey": "career_site_events.average_session_duration",
      "dataValueKey": "value",
      "type": "time"
    },
    {
      "title": "Unique vistors",
      "dataTargetKey": "career_site_events.unique_users",
      "dataValueKey": "value",
      "type": "number"
    },
    {
      "title": "Total vistors",
      "dataTargetKey": "career_site_events.total_users",
      "dataValueKey": "value",
      "type": "number"
    }
  ],
  "sortOptions": [
    {
      "key": "All",
      "display": "All"
    },
    {
      "key": "High bounce rate",
      "display": "High Bounce Rate"
    },
    {
      "key": "Low bounce rate",
      "display": "Low Bounce Rate"
    },
    {
      "key": "High visitors",
      "display": "High Visitors"
    },
    {
      "key": "Low visitors",
      "display": "Low Visitors"
    }
  ],
  "filterTargets": [
    {
      "name": "sort",
      "target": "career_site_events.sort_by",
      "value": "value"
    }
  ]
}

export const PAGE_WISE_METRICS_DATA = [
  {
    "career_site_events.page_name": {
      "value": "Saved jobs"
    },
    "bounce_rate.bounce_rate": {
      "value": 0.392,
      "rendered": "39.20%"
    },
    "career_site_events.average_session_duration": {
      "value": 38.423
    },
    "career_site_events.unique_users": {
      "value": 1
    },
    "career_site_events.total_users": {
      "value": 1
    }
  },
  {
    "career_site_events.page_name": {
      "value": "Search Jobs"
    },
    "bounce_rate.bounce_rate": {
      "value": 0.48330475,
      "rendered": "48.33%"
    },
    "career_site_events.average_session_duration": {
      "value": 153.839267605634
    },
    "career_site_events.unique_users": {
      "value": 123
    },
    "career_site_events.total_users": {
      "value": 168
    }
  },
  {
    "career_site_events.page_name": {
      "value": "Home Page"
    },
    "bounce_rate.bounce_rate": {
      "value": 0.48330475,
      "rendered": "48.33%"
    },
    "career_site_events.average_session_duration": {
      "value": 63.516725158562
    },
    "career_site_events.unique_users": {
      "value": 169
    },
    "career_site_events.total_users": {
      "value": 265
    }
  }
]