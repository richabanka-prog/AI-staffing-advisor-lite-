export const APPLY_TO_HIRE_FUNNEL_CONFIG = {
  "showTitle": true,
  "title": "Apply to hire",
  "viewMore": false,
  "dataConfig": {
    "titleTargetKey": "hiring_funnel.metric",
    "titleValueKey": "value",
    "statTargetKey": "hiring_funnel.value",
    "statValueKey": "value",
    "dropTargetKey": "drop_from_prev_state",
    "dropValueKey": "rendered"
  },
  "viewMoreDisabled": false
}

export const APPLY_TO_HIRE_FUNNEL_DATA = [
  {
    "hiring_funnel.metric": {
      "value": "Clicks"
    },
    "hiring_funnel.sortBy": {
      "value": 0
    },
    "hiring_funnel.value": {
      "value": 96360,
      "rendered": "96,360",
      "filterable_value": "96360.0"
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
    "hiring_funnel.metric": {
      "value": "Apply Starts"
    },
    "hiring_funnel.sortBy": {
      "value": 1
    },
    "hiring_funnel.value": {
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
    "hiring_funnel.metric": {
      "value": "Applies"
    },
    "hiring_funnel.sortBy": {
      "value": 2
    },
    "hiring_funnel.value": {
      "value": 1611,
      "rendered": "1,611",
      "filterable_value": "1611.0"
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
    "hiring_funnel.metric": {
      "value": "Hires"
    },
    "hiring_funnel.sortBy": {
      "value": 3
    },
    "hiring_funnel.value": {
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
