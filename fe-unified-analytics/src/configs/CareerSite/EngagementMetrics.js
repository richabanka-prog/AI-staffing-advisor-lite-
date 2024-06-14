export const ENGAGEMENT_METRICS_CONFIG = {
  "showTitle": true,
  "title": "Engagement metrics",
  "optionSelection": true,
  "xAxisTargetKey": "career_site_events.event_date",
  "xAxisValueKey": "value",
  "options": [
    {
      "targetKey": "career_site_events.average_session_duration",
      "valueKey": "value",
      "display": "Average session duration",
      type: "time"
    },
    {
      "targetKey": "career_site_events.session_per_user",
      "valueKey": "value",
      "display": "Average engaged sessions per user"
    },
    {
      "targetKey": "career_site_events.session_duration_per_user",
      "valueKey": "value",
      "display": "Average engagement time",
      type: "time"
    },
    {
      "targetKey": "bounce_rate.bounce_rate",
      "valueKey": "value",
      "display": "Average bounce rate",
      type: "percentage"
    }
  ]
}

export const ENGAGEMENT_METRICS_DATA = [
  {
    "career_site_events.event_date": {
      "value": "2024-06-01"
    },
    "career_site_events.average_session_duration": {
      "value": 104.965503875969
    },
    "career_site_events.session_per_user": {
      "value": 2.433962,
      "rendered": "2.43"
    },
    "career_site_events.session_duration_per_user": {
      "value": 255.482075471698
    },
    "bounce_rate.bounce_rate": {
      "value": 0.5,
      "rendered": "50.00%"
    }
  },
  {
    "career_site_events.event_date": {
      "value": "2024-06-02"
    },
    "career_site_events.average_session_duration": {
      "value": 95.569801470588
    },
    "career_site_events.session_per_user": {
      "value": 3.238095,
      "rendered": "3.24"
    },
    "career_site_events.session_duration_per_user": {
      "value": 309.464119047619
    },
    "bounce_rate.bounce_rate": {
      "value": 0.614035,
      "rendered": "61.40%"
    }
  },
  {
    "career_site_events.event_date": {
      "value": "2024-06-03"
    },
    "career_site_events.average_session_duration": {
      "value": 95.210434210526
    },
    "career_site_events.session_per_user": {
      "value": 3.081081,
      "rendered": "3.08"
    },
    "career_site_events.session_duration_per_user": {
      "value": 293.351067567568
    },
    "bounce_rate.bounce_rate": {
      "value": 0.427184,
      "rendered": "42.72%"
    }
  },
  {
    "career_site_events.event_date": {
      "value": "2024-06-04"
    },
    "career_site_events.average_session_duration": {
      "value": 96.325147169811
    },
    "career_site_events.session_per_user": {
      "value": 3.192771,
      "rendered": "3.19"
    },
    "career_site_events.session_duration_per_user": {
      "value": 307.544144578313
    },
    "bounce_rate.bounce_rate": {
      "value": 0.392,
      "rendered": "39.20%"
    }
  }
]
