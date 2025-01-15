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
  "showDataLabels": true,
  "filters": [
    {
      "name": "metric",
      "isTrigger": true,
      "updateKey": "location_wise_change.location_wise_changes",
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
      "name": "competitor",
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
  "chartHeight": 350
}

// export const LOCATION_WISE_CHANGE_DATA = [
//   {
//     "location_wise_change.location": {
//       "value": "South Moravian"
//     },
//     "location_wise_change.metric_diff": {
//       "value": -0.5,
//       "rendered": "-50.00%"
//     },
//     "location_wise_change.client_wise_changes": {
//       "value": "{\"AT&T\" : \"-50.00%\"}",
//       "filterable_value": "\"{\\\"AT&T\\\" : \\\"-50.00%\\\"}\""
//     }
//   }
// ]

export const LOCATION_WISE_CHANGE_DATA = [
  {
    "location_wise_change.location": {
      "value": "New Jersey"
    },
    "location_wise_change.metric_diff": {
      "value": 2.333333,
      "rendered": "233.33%"
    },
    "location_wise_change.client_wise_changes": {
      "value": "{\"AT&T\" : \"233.33%\"}",
      "filterable_value": "\"{\\\"AT&T\\\" : \\\"233.33%\\\"}\""
    }
  },
  {
    "location_wise_change.location": {
      "value": "Pennsylvania"
    },
    "location_wise_change.metric_diff": {
      "value": 1.9545455,
      "rendered": "195.45%"
    },
    "location_wise_change.client_wise_changes": {
      "value": "{\"AT&T\" : \"100.00%\", \"Comcast\" : \"290.91%\"}",
      "filterable_value": "\"{\\\"AT&T\\\" : \\\"100.00%\\\", \\\"Comcast\\\" : \\\"290.91%\\\"}\""
    }
  },
  {
    "location_wise_change.location": {
      "value": "Tennessee"
    },
    "location_wise_change.metric_diff": {
      "value": 1,
      "rendered": "100.00%",
      "filterable_value": "1.0"
    },
    "location_wise_change.client_wise_changes": {
      "value": "{\"Comcast\" : \"100.00%\"}",
      "filterable_value": "\"{\\\"Comcast\\\" : \\\"100.00%\\\"}\""
    }
  },
  {
    "location_wise_change.location": {
      "value": "Illinois"
    },
    "location_wise_change.metric_diff": {
      "value": 0.5,
      "rendered": "50.00%"
    },
    "location_wise_change.client_wise_changes": {
      "value": "{\"AT&T\" : \"50.00%\"}",
      "filterable_value": "\"{\\\"AT&T\\\" : \\\"50.00%\\\"}\""
    }
  },
  {
    "location_wise_change.location": {
      "value": "Washington"
    },
    "location_wise_change.metric_diff": {
      "value": 0.367647,
      "rendered": "36.76%"
    },
    "location_wise_change.client_wise_changes": {
      "value": "{\"T-Mobile\" : \"123.53%\", \"AT&T\" : \"-50.00%\"}",
      "filterable_value": "\"{\\\"T-Mobile\\\" : \\\"123.53%\\\", \\\"AT&T\\\" : \\\"-50.00%\\\"}\""
    }
  },
  {
    "location_wise_change.location": {
      "value": "Georgia"
    },
    "location_wise_change.metric_diff": {
      "value": -0.35,
      "rendered": "-35.00%"
    },
    "location_wise_change.client_wise_changes": {
      "value": "{\"AT&T\" : \"-35.00%\"}",
      "filterable_value": "\"{\\\"AT&T\\\" : \\\"-35.00%\\\"}\""
    }
  },
  {
    "location_wise_change.location": {
      "value": "Colorado"
    },
    "location_wise_change.metric_diff": {
      "value": -0.3357145,
      "rendered": "-33.57%"
    },
    "location_wise_change.client_wise_changes": {
      "value": "{\"Comcast\" : \"-60.00%\", \"Spectrum\" : \"-7.14%\"}",
      "filterable_value": "\"{\\\"Comcast\\\" : \\\"-60.00%\\\", \\\"Spectrum\\\" : \\\"-7.14%\\\"}\""
    }
  },
  {
    "location_wise_change.location": {
      "value": "Connecticut"
    },
    "location_wise_change.metric_diff": {
      "value": -0.333333,
      "rendered": "-33.33%"
    },
    "location_wise_change.client_wise_changes": {
      "value": "{\"Spectrum\" : \"-33.33%\"}",
      "filterable_value": "\"{\\\"Spectrum\\\" : \\\"-33.33%\\\"}\""
    }
  },
  {
    "location_wise_change.location": {
      "value": "Ohio"
    },
    "location_wise_change.metric_diff": {
      "value": 0.333333,
      "rendered": "33.33%"
    },
    "location_wise_change.client_wise_changes": {
      "value": "{\"Spectrum\" : \"33.33%\"}",
      "filterable_value": "\"{\\\"Spectrum\\\" : \\\"33.33%\\\"}\""
    }
  },
  {
    "location_wise_change.location": {
      "value": "Missouri"
    },
    "location_wise_change.metric_diff": {
      "value": -0.294118,
      "rendered": "-29.41%"
    },
    "location_wise_change.client_wise_changes": {
      "value": "{\"Spectrum\" : \"-29.41%\"}",
      "filterable_value": "\"{\\\"Spectrum\\\" : \\\"-29.41%\\\"}\""
    }
  },
  {
    "location_wise_change.location": {
      "value": "New York"
    },
    "location_wise_change.metric_diff": {
      "value": -0.28273825,
      "rendered": "-28.27%"
    },
    "location_wise_change.client_wise_changes": {
      "value": "{\"Spectrum\" : \"-25.00%\", \"T-Mobile\" : \"33.33%\", \"AT&T\" : \"-50.00%\", \"Comcast\" : \"-71.43%\"}",
      "filterable_value": "\"{\\\"Spectrum\\\" : \\\"-25.00%\\\", \\\"T-Mobile\\\" : \\\"33.33%\\\", \\\"AT&T\\\" : \\\"-50.00%\\\", \\\"Comcast\\\" : \\\"-71.43%\\\"}\""
    }
  },
  {
    "location_wise_change.location": {
      "value": "Texas"
    },
    "location_wise_change.metric_diff": {
      "value": 0.192129666667,
      "rendered": "19.21%"
    },
    "location_wise_change.client_wise_changes": {
      "value": "{\"AT&T\" : \"-31.25%\", \"Spectrum\" : \"100.00%\", \"T-Mobile\" : \"-11.11%\"}",
      "filterable_value": "\"{\\\"AT&T\\\" : \\\"-31.25%\\\", \\\"Spectrum\\\" : \\\"100.00%\\\", \\\"T-Mobile\\\" : \\\"-11.11%\\\"}\""
    }
  },
  {
    "location_wise_change.location": {
      "value": "Virginia"
    },
    "location_wise_change.metric_diff": {
      "value": -0.1875,
      "rendered": "-18.75%"
    },
    "location_wise_change.client_wise_changes": {
      "value": "{\"AT&T\" : \"-62.50%\", \"T-Mobile\" : \"25.00%\"}",
      "filterable_value": "\"{\\\"AT&T\\\" : \\\"-62.50%\\\", \\\"T-Mobile\\\" : \\\"25.00%\\\"}\""
    }
  },
  {
    "location_wise_change.location": {
      "value": "North Carolina"
    },
    "location_wise_change.metric_diff": {
      "value": -0.142857,
      "rendered": "-14.29%"
    },
    "location_wise_change.client_wise_changes": {
      "value": "{\"Spectrum\" : \"-14.29%\"}",
      "filterable_value": "\"{\\\"Spectrum\\\" : \\\"-14.29%\\\"}\""
    }
  },
  {
    "location_wise_change.location": {
      "value": "California"
    },
    "location_wise_change.metric_diff": {
      "value": -0.133333333333,
      "rendered": "-13.33%"
    },
    "location_wise_change.client_wise_changes": {
      "value": "{\"T-Mobile\" : \"50.00%\", \"AT&T\" : \"-40.00%\", \"Comcast\" : \"-50.00%\"}",
      "filterable_value": "\"{\\\"T-Mobile\\\" : \\\"50.00%\\\", \\\"AT&T\\\" : \\\"-40.00%\\\", \\\"Comcast\\\" : \\\"-50.00%\\\"}\""
    }
  }
]