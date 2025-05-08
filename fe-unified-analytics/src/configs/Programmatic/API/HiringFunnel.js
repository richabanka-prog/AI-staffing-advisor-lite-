export const HIRING_FUNNEL_CONFIG = {
  "showTitle": true,
  "showLogScale": false,
  "title": "Hiring funnel",
  "viewMore": true,
  "dataConfig": {
    "titleTargetKey": "hiring_funnel_new.metric",
    "titleValueKey": "value",
    "statTargetKey": "hiring_funnel_new.value",
    "statValueKey": "value",
    "dropTargetKey": "drop_from_prev_state",
    "dropValueKey": "rendered"
  },
  "viewMoreDisabled": false
}

export const HIRING_FUNNEL_DATA = [
  {
    "Metric": "Clicks",
    "Values": 100007
  },
  {
    "Metric": "Apply Starts",
    "Values": 17226,
    "Drop from previous state": "-56%"
  },
  {
    "Metric": "Applies",
    "Values": 11039,
    "Drop from previous state": "-22%"
  },
  {
    "Metric": "Hires",
    "Values": 1039,
    "Drop from previous state": "-10%"
  }
]