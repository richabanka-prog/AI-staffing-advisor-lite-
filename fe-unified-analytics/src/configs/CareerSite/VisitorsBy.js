export const VISITORS_BY_CONFIG = {
  showTitle: true,
  title: "Visitors by",
  optionSelection: true,
  colors: ["#7681E8", "#649EF5", "#59CEE0", "#C5E08C", "#9FA6B2"],
  labelTargetKey: "career_site_events.utm_source",
  labelValueKey: "value",
  valueTargetKey: "career_site_events.total_users",
  valueValueKey: "value",
  options: [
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
    // {
    //   "targetKey": "view_normalised_tracking_event.applies",
    //   "valueKey": "value",
    //   "display": "New visitors"
    // },
    // {
    //   "targetKey": "view_normalised_tracking_event.hires",
    //   "valueKey": "value",
    //   "display": "Returning visitors"
    // }
  ]
}

export const VISITORS_BY_DATA = [
  {
    "career_site_events.utm_source": {
      "value": "google_jobs_apply",
      "filterable_value": "\"google_jobs_apply\""
    },
    "career_site_events.unique_users": {
      "value": 841
    },
    "career_site_events.total_users": {
      "value": 1096,
      "rendered": "1,096"
    },
    "career_site_events.new_users": {
      "value": 760
    },
    "career_site_events.returning_users": {
      "value": 81
    }
  },
  {
    "career_site_events.utm_source": {
      "value": "Others"
    },
    "career_site_events.unique_users": {
      "value": 11018,
      "rendered": "11,018"
    },
    "career_site_events.total_users": {
      "value": 19851,
      "rendered": "19,851"
    },
    "career_site_events.new_users": {
      "value": 10925,
      "rendered": "10,925"
    },
    "career_site_events.returning_users": {
      "value": 93
    }
  },
  {
    "career_site_events.utm_source": {
      "value": "QR"
    },
    "career_site_events.unique_users": {
      "value": 356
    },
    "career_site_events.total_users": {
      "value": 751
    },
    "career_site_events.new_users": {
      "value": 320
    },
    "career_site_events.returning_users": {
      "value": 36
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
