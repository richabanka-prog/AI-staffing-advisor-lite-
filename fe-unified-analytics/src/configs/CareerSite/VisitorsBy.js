export const VISITORS_BY_CONFIG = {
  "showTitle": true,
  "title": "Visitors by",
  "optionSelection": true,
  "colors": [
    "#7681E8",
    "#649EF5",
    "#59CEE0",
    "#C5E08C",
    "#9FA6B2"
  ],
  "labelTargetKey": "career_site_events.utm_source",
  "labelValueKey": "value",
  optionIdKey: "display",
  optionValueKey: "display",
  "options": [
    {
      "targetKey": "career_site_events.unique_users",
      "valueKey": "value",
      "display": "Unique visitors"
    },
    {
      "targetKey": "career_site_events.total_users",
      "valueKey": "value",
      "display": "Total visitors"
    },
    {
      "targetKey": "career_site_events.new_users",
      "valueKey": "value",
      "display": "New visitors"
    },
    {
      "targetKey": "career_site_events.returning_users",
      "valueKey": "value",
      "display": "Returning visitors"
    }
  ]
}

export const VISITORS_BY_DATA = [
  {
    "career_site_events.utm_source": {
      "value": "google_jobs_apply",
      "filterable_value": "\"google_jobs_apply\""
    },
    "career_site_events.unique_users": {
      "value": 901
    },
    "career_site_events.total_users": {
      "value": 1170,
      "rendered": "1,170"
    },
    "career_site_events.new_users": {
      "value": 811
    },
    "career_site_events.returning_users": {
      "value": 90
    }
  },
  {
    "career_site_events.utm_source": {
      "value": "Others"
    },
    "career_site_events.unique_users": {
      "value": 12484,
      "rendered": "12,484"
    },
    "career_site_events.total_users": {
      "value": 22425,
      "rendered": "22,425"
    },
    "career_site_events.new_users": {
      "value": 12381,
      "rendered": "12,381"
    },
    "career_site_events.returning_users": {
      "value": 103
    }
  },
  {
    "career_site_events.utm_source": {
      "value": "QR"
    },
    "career_site_events.unique_users": {
      "value": 410
    },
    "career_site_events.total_users": {
      "value": 850
    },
    "career_site_events.new_users": {
      "value": 372
    },
    "career_site_events.returning_users": {
      "value": 38
    }
  },
  {
    "career_site_events.utm_source": {
      "value": "test"
    },
    "career_site_events.unique_users": {
      "value": 5
    },
    "career_site_events.total_users": {
      "value": 35
    },
    "career_site_events.new_users": {
      "value": 2
    },
    "career_site_events.returning_users": {
      "value": 3
    }
  }
]
