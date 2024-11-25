
export const TOP_COMPETITORS_CONFIG = {
  "showTitle": true,
  "title": "Top competitors (% Change MoM)",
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
      "title": "Unique visitors",
      "dataTargetKey": "traffic_and_reach.unique_visitors",
      "dataValueKey": "value",
      "type": "number"
    },
    {
      "title": "Total visitors",
      "dataTargetKey": "traffic_and_reach.total_visitors",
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
      "key": "High job postings",
      "display": "High job postings"
    },
    {
      "key": "High market share",
      "display": "High market share"
    },
    {
      "key": "High salary",
      "display": "High salary"
    },
    {
      "key": "High recruitement speed",
      "display": "High recruitement speed"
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

export const TOP_COMPETITORS_DATA = [
  {
    "career_site_events.page_name": {
      "value": "Saved jobs"
    },
    "bounce_rate.bounce_rate": {
      "value": 0.43929475,
      "rendered": "43.93%"
    },
    "career_site_events.average_session_duration": {
      "value": 12.6258,
      "rendered": "12.63"
    },
    "traffic_and_reach.unique_visitors": {
      "value": 1,
      "filterable_value": "1.0"
    },
    "traffic_and_reach.total_visitors": {
      "value": 1,
      "filterable_value": "1.0"
    }
  },
  {
    "career_site_events.page_name": {
      "value": "Search Jobs"
    },
    "bounce_rate.bounce_rate": {
      "value": 0.4336332222222222,
      "rendered": "43.36%"
    },
    "career_site_events.average_session_duration": {
      "value": 84.796989505247,
      "rendered": "84.80"
    },
    "traffic_and_reach.unique_visitors": {
      "value": 82,
      "filterable_value": "82.0"
    },
    "traffic_and_reach.total_visitors": {
      "value": 194,
      "filterable_value": "194.0"
    }
  },
  {
    "career_site_events.page_name": {
      "value": "Home Page"
    },
    "bounce_rate.bounce_rate": {
      "value": 0.49026990000000004,
      "rendered": "49.03%"
    },
    "career_site_events.average_session_duration": {
      "value": 41.473010265184,
      "rendered": "41.47"
    },
    "traffic_and_reach.unique_visitors": {
      "value": 377,
      "filterable_value": "377.0"
    },
    "traffic_and_reach.total_visitors": {
      "value": 643,
      "filterable_value": "643.0"
    }
  }
]