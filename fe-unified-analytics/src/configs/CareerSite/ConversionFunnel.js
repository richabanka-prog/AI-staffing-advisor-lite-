export const CONVERSION_FUNNEL_CONFIG = {
  "showTitle": true,
  "title": "Conversion funnel",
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

export const CONVERSION_FUNNEL_DATA = [
  {
    "hiring_funnel.metric": {
      "value": "Clicks"
    },
    "hiring_funnel.sortBy": {
      "value": 0
    },
    "hiring_funnel.value": {
      "value": 1753882,
      "rendered": "1,753,882",
      "filterable_value": "1753882.0"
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
      "value": 46611,
      "rendered": "46,611",
      "filterable_value": "46611.0"
    },
    "drop_from_prev_state": {
      "rendered": "97.34%",
      "value": "97.34%"
    },
    "conversion_from_previous_state": {
      "rendered": "2.66%",
      "value": 0.026575904194238838
    },
    "drop_from_previous_state": {
      "rendered": "97.34%",
      "value": "97.34%"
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
      "value": 272280,
      "rendered": "272,280",
      "filterable_value": "272280.0"
    },
    "drop_from_prev_state": {
      "rendered": "No",
      "value": "No"
    },
    "conversion_from_previous_state": {
      "rendered": "584.15%",
      "value": 5.841539550749823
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
      "value": 17,
      "filterable_value": "17.0"
    },
    "drop_from_prev_state": {
      "rendered": "99.99%",
      "value": "99.99%"
    },
    "conversion_from_previous_state": {
      "rendered": "0.01%",
      "value": 0.00006243572792713383
    },
    "drop_from_previous_state": {
      "rendered": "99.99%",
      "value": "99.99%"
    }
  }
]
