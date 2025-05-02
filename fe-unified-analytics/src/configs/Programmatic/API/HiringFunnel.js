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
    "hiring_funnel_new.metric": {
      "value": "Clicks"
    },
    "hiring_funnel_new.sortBy": {
      "value": 0
    },
    "hiring_funnel_new.value": {
      "value": 276247,
      "rendered": "276,247",
      "filterable_value": "276247.0"
    },
    "drop_from_prev_state": {
      "rendered": "null",
      "value": null
    },
    "conversion_from_previous_state": {
      "rendered": "",
      "value": null
    },
    "drop_from_previous_state": {
      "rendered": "null",
      "value": null
    }
  },
  {
    "hiring_funnel_new.metric": {
      "value": "Apply Starts"
    },
    "hiring_funnel_new.sortBy": {
      "value": 1
    },
    "hiring_funnel_new.value": {
      "value": 0,
      "filterable_value": "0.0"
    },
    "drop_from_prev_state": {
      "rendered": "100%",
      "value": "100%"
    },
    "conversion_from_previous_state": {
      "rendered": "0.00%",
      "value": 0
    },
    "drop_from_previous_state": {
      "rendered": "100%",
      "value": "100%"
    }
  },
  {
    "hiring_funnel_new.metric": {
      "value": "Applies"
    },
    "hiring_funnel_new.sortBy": {
      "value": 2
    },
    "hiring_funnel_new.value": {
      "value": 4571,
      "rendered": "4,571",
      "filterable_value": "4571.0"
    },
    "drop_from_prev_state": {
      "rendered": "No",
      "value": "No"
    },
    "conversion_from_previous_state": {
      "rendered": "",
      "value": null
    },
    "drop_from_previous_state": {
      "rendered": "No Drop",
      "value": "No Drop"
    }
  },
  {
    "hiring_funnel_new.metric": {
      "value": "Hires"
    },
    "hiring_funnel_new.sortBy": {
      "value": 3
    },
    "hiring_funnel_new.value": {
      "value": 0,
      "filterable_value": "0.0"
    },
    "drop_from_prev_state": {
      "rendered": "100%",
      "value": "100%"
    },
    "conversion_from_previous_state": {
      "rendered": "0.00%",
      "value": 0
    },
    "drop_from_previous_state": {
      "rendered": "100%",
      "value": "100%"
    }
  }
]
