export const LOCATION_WISE_CHANGE_CONFIG = {
  "showTitle": true,
  "title": "Location wise change",
  "optionSelection": true,
  "xAxisTargetKey": "location_wise_change.location",
  "xAxisValueKey": "value",
  "yAxisTargetKey": "location_wise_change.metric_diff",
  "yAxisValueKey": "value",
  "yAxisType": "percentage",
  "tooltipTargetKey": "location_wise_change.client_wise_changes",
  "tooltipValueKey": "value",
  "showDataLabels": false,
  "filters": [
    {
      "name": "metric",
      "isTrigger": true,
      "updateKey": "location_wise_change.client_wise_changes",
      "optionIdKey": "key",
      "optionValueKey": "display",
      "options": [
        {
          "display": "% changes in job postings",
          "key": "job-postings"
        },
        {
          "display": "% changes in average salary",
          "key": "avg-salary"
        }
      ]
    },
    {
      "name": "competitors",
      "isTrigger": true,
      "getOptionsFromFilters": true,
      "optionsTargetKey": "competitors",
      "updateKey": "location_wise_change.client_name",
      "optionIdKey": "key",
      "optionValueKey": "display",
      "defaultOption": {
        "display": "All competitors",
        "key": "-NULL"
      }
    }
  ],
  "filterTargets": [
    {
      "name": "metric",
      "target": "location_wise_change.location_wise_changes",
      "value": "value"
    },
    {
      "name": "competitors",
      "target": "location_wise_change.competitors",
      "value": "value"
    },
    {
      "name": "competitor",
      "target": "location_wise_change.client_name",
      "value": "value"
    }
  ],
  "colors": [
    "#7681E8",
    "#649EF5",
    "#59CEE0",
    "#C5E08C",
    "#9FA6B2"
  ],
  "chartHeight": 300
}

export const LOCATION_WISE_CHANGE_DATA = [
  {
    "location_wise_change.location": {
      "value": "Arkansas"
    },
    "location_wise_change.metric_diff": {
      "value": null,
      "filterable_value": "NULL"
    },
    "location_wise_change.client_wise_changes": {
      "value": "",
      "filterable_value": "EMPTY"
    }
  },
  {
    "location_wise_change.location": {
      "value": "California"
    },
    "location_wise_change.metric_diff": {
      "value": 0.380952,
      "rendered": "38.10%"
    },
    "location_wise_change.client_wise_changes": {
      "value": "{\"AT&T\" : 33.33%}, {\"Vitalia UK\" : 42.86%}",
      "filterable_value": "\"{\\\"AT&T\\\" : 33.33%}, {\\\"Vitalia UK\\\" : 42.86%}\""
    }
  },
  {
    "location_wise_change.location": {
      "value": "Colorado"
    },
    "location_wise_change.metric_diff": {
      "value": -0.002976,
      "rendered": "-0.30%"
    },
    "location_wise_change.client_wise_changes": {
      "value": "{\"AT&T\" : 0.00%}, {\"Comcast\" : -33.33%}, {\"Spectrum\" : 32.14%}, {\"Vitalia UK\" : 0.00%}",
      "filterable_value": "\"{\\\"AT&T\\\" : 0.00%}, {\\\"Comcast\\\" : -33.33%}, {\\\"Spectrum\\\" : 32.14%}, {\\\"Vitalia UK\\\" : 0.00%}\""
    }
  },
  {
    "location_wise_change.location": {
      "value": "Florida"
    },
    "location_wise_change.metric_diff": {
      "value": -3,
      "rendered": "-300.00%",
      "filterable_value": "-3.0"
    },
    "location_wise_change.client_wise_changes": {
      "value": "{\"Vitalia UK\" : -300.00%}",
      "filterable_value": "\"{\\\"Vitalia UK\\\" : -300.00%}\""
    }
  },
  {
    "location_wise_change.location": {
      "value": "Georgia"
    },
    "location_wise_change.metric_diff": {
      "value": 0.25,
      "rendered": "25.00%"
    },
    "location_wise_change.client_wise_changes": {
      "value": "{\"AT&T\" : 25.00%}, {\"Vitalia UK\" : 25.00%}",
      "filterable_value": "\"{\\\"AT&T\\\" : 25.00%}, {\\\"Vitalia UK\\\" : 25.00%}\""
    }
  },
  {
    "location_wise_change.location": {
      "value": "Kansas"
    },
    "location_wise_change.metric_diff": {
      "value": 0.5,
      "rendered": "50.00%"
    },
    "location_wise_change.client_wise_changes": {
      "value": "{\"T-Mobile\" : 50.00%}",
      "filterable_value": "\"{\\\"T-Mobile\\\" : 50.00%}\""
    }
  },
  {
    "location_wise_change.location": {
      "value": "Maryland"
    },
    "location_wise_change.metric_diff": {
      "value": -23,
      "rendered": "-2,300.00%",
      "filterable_value": "-23.0"
    },
    "location_wise_change.client_wise_changes": {
      "value": "{\"AT&T\" : -2300.00%}",
      "filterable_value": "\"{\\\"AT&T\\\" : -2300.00%}\""
    }
  },
  {
    "location_wise_change.location": {
      "value": "Missouri"
    },
    "location_wise_change.metric_diff": {
      "value": 0,
      "rendered": "0.00%"
    },
    "location_wise_change.client_wise_changes": {
      "value": "{\"Spectrum\" : 0.00%}",
      "filterable_value": "\"{\\\"Spectrum\\\" : 0.00%}\""
    }
  },
  {
    "location_wise_change.location": {
      "value": "New Jersey"
    },
    "location_wise_change.metric_diff": {
      "value": 0.022222333333,
      "rendered": "2.22%"
    },
    "location_wise_change.client_wise_changes": {
      "value": "{\"AT&T\" : 66.67%}, {\"Comcast\" : 0.00%}, {\"Vitalia UK\" : -60.00%}",
      "filterable_value": "\"{\\\"AT&T\\\" : 66.67%}, {\\\"Comcast\\\" : 0.00%}, {\\\"Vitalia UK\\\" : -60.00%}\""
    }
  },
  {
    "location_wise_change.location": {
      "value": "New Mexico"
    },
    "location_wise_change.metric_diff": {
      "value": 0,
      "rendered": "0.00%"
    },
    "location_wise_change.client_wise_changes": {
      "value": "{\"AT&T\" : 0.00%}",
      "filterable_value": "\"{\\\"AT&T\\\" : 0.00%}\""
    }
  },
  {
    "location_wise_change.location": {
      "value": "North Carolina"
    },
    "location_wise_change.metric_diff": {
      "value": -1,
      "rendered": "-100.00%",
      "filterable_value": "-1.0"
    },
    "location_wise_change.client_wise_changes": {
      "value": "{\"Spectrum\" : -100.00%}",
      "filterable_value": "\"{\\\"Spectrum\\\" : -100.00%}\""
    }
  },
  {
    "location_wise_change.location": {
      "value": "Ohio"
    },
    "location_wise_change.metric_diff": {
      "value": 0,
      "rendered": "0.00%"
    },
    "location_wise_change.client_wise_changes": {
      "value": "{\"AT&T\" : 0.00%}",
      "filterable_value": "\"{\\\"AT&T\\\" : 0.00%}\""
    }
  },
  {
    "location_wise_change.location": {
      "value": "Pennsylvania"
    },
    "location_wise_change.metric_diff": {
      "value": -0.0833335,
      "rendered": "-8.33%"
    },
    "location_wise_change.client_wise_changes": {
      "value": "{\"AT&T\" : 0.00%}, {\"Comcast\" : -16.67%}",
      "filterable_value": "\"{\\\"AT&T\\\" : 0.00%}, {\\\"Comcast\\\" : -16.67%}\""
    }
  },
  {
    "location_wise_change.location": {
      "value": "Tennessee"
    },
    "location_wise_change.metric_diff": {
      "value": 0,
      "rendered": "0.00%"
    },
    "location_wise_change.client_wise_changes": {
      "value": "{\"AT&T\" : 0.00%}",
      "filterable_value": "\"{\\\"AT&T\\\" : 0.00%}\""
    }
  },
  {
    "location_wise_change.location": {
      "value": "Texas"
    },
    "location_wise_change.metric_diff": {
      "value": 0.1214286,
      "rendered": "12.14%"
    },
    "location_wise_change.client_wise_changes": {
      "value": "{\"AT&T\" : 0.00%}, {\"Comcast\" : 85.71%}, {\"Spectrum\" : 0.00%}, {\"T-Mobile\" : 50.00%}, {\"Vitalia UK\" : -75.00%}",
      "filterable_value": "\"{\\\"AT&T\\\" : 0.00%}, {\\\"Comcast\\\" : 85.71%}, {\\\"Spectrum\\\" : 0.00%}, {\\\"T-Mobile\\\" : 50.00%}, {\\\"Vitalia UK\\\" : -75.00%}\""
    }
  },
  {
    "location_wise_change.location": {
      "value": "Virginia"
    },
    "location_wise_change.metric_diff": {
      "value": -2.0714285,
      "rendered": "-207.14%"
    },
    "location_wise_change.client_wise_changes": {
      "value": "{\"AT&T\" : -214.29%}, {\"Vitalia UK\" : -200.00%}",
      "filterable_value": "\"{\\\"AT&T\\\" : -214.29%}, {\\\"Vitalia UK\\\" : -200.00%}\""
    }
  },
  {
    "location_wise_change.location": {
      "value": "Washington"
    },
    "location_wise_change.metric_diff": {
      "value": -0.0625,
      "rendered": "-6.25%"
    },
    "location_wise_change.client_wise_changes": {
      "value": "{\"AT&T\" : -25.00%}, {\"T-Mobile\" : 12.50%}",
      "filterable_value": "\"{\\\"AT&T\\\" : -25.00%}, {\\\"T-Mobile\\\" : 12.50%}\""
    }
  },
  {
    "location_wise_change.location": {
      "value": "Wisconsin"
    },
    "location_wise_change.metric_diff": {
      "value": 0.5,
      "rendered": "50.00%"
    },
    "location_wise_change.client_wise_changes": {
      "value": "{\"Spectrum\" : 50.00%}",
      "filterable_value": "\"{\\\"Spectrum\\\" : 50.00%}\""
    }
  }
]