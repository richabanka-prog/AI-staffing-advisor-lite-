export const VISITORS_BY_CONFIG = {
  showTitle: true,
  title: "Visitors by",
  colors: [
    "#4FAD53",
    "#C7E473",
    "#FFCC69",
    "#ED8C8C",
    "#E74B4B"
  ],
  labelTargetKey: "career_site_events.utm_source",
  labelValueKey: "value",
  valueTargetKey: "career_site_events.percent_total_visitors",
  valueValueKey: "value",
  options: [
    {
      "targetKey": "career_site_events.unique_user",
      "valueKey": "value",
      "display": "Unique visitors"
    },
    {
      "targetKey": "career_site_events.session_count",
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
    "career_site_events.unique_user": {
      "value": 226
    },
    "career_site_events.total_users": {
      "value": 309
    },
    "career_site_events.new_users": {
      "value": 226
    },
    "career_site_events.returning_users": {
      "value": 0
    }
  },
  {
    "career_site_events.utm_source": {
      "value": "Others"
    },
    "career_site_events.unique_user": {
      "value": 3412,
      "rendered": "3,412"
    },
    "career_site_events.total_users": {
      "value": 5947,
      "rendered": "5,947"
    },
    "career_site_events.new_users": {
      "value": 3419,
      "rendered": "3,419"
    },
    "career_site_events.returning_users": {
      "value": -7
    }
  },
  {
    "career_site_events.utm_source": {
      "value": "QR"
    },
    "career_site_events.unique_user": {
      "value": 100
    },
    "career_site_events.total_users": {
      "value": 218
    },
    "career_site_events.new_users": {
      "value": 100
    },
    "career_site_events.returning_users": {
      "value": 0
    }
  },
  {
    "career_site_events.utm_source": {
      "value": "test"
    },
    "career_site_events.unique_user": {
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
