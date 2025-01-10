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
  "chartHeight": 300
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
      "value": "Alabama"
    },
    "location_wise_change.metric_diff": {
      "value": -0.261029333333,
      "rendered": "-26.10%"
    },
    "location_wise_change.client_wise_changes": {
      "value": "{\"AT&T\" : \"-47.06%\", \"Comcast\" : \"-50.00%\", \"Spectrum\" : \"18.75%\"}",
      "filterable_value": "\"{\\\"AT&T\\\" : \\\"-47.06%\\\", \\\"Comcast\\\" : \\\"-50.00%\\\", \\\"Spectrum\\\" : \\\"18.75%\\\"}\""
    }
  },
  {
    "location_wise_change.location": {
      "value": "Arizona"
    },
    "location_wise_change.metric_diff": {
      "value": -0.666667,
      "rendered": "-66.67%"
    },
    "location_wise_change.client_wise_changes": {
      "value": "{\"AT&T\" : \"-66.67%\"}",
      "filterable_value": "\"{\\\"AT&T\\\" : \\\"-66.67%\\\"}\""
    }
  },
  {
    "location_wise_change.location": {
      "value": "Arkansas"
    },
    "location_wise_change.metric_diff": {
      "value": -0.8,
      "rendered": "-80.00%"
    },
    "location_wise_change.client_wise_changes": {
      "value": "{\"AT&T\" : \"-80.00%\"}",
      "filterable_value": "\"{\\\"AT&T\\\" : \\\"-80.00%\\\"}\""
    }
  },
  {
    "location_wise_change.location": {
      "value": "California"
    },
    "location_wise_change.metric_diff": {
      "value": -0.505977666667,
      "rendered": "-50.60%"
    },
    "location_wise_change.client_wise_changes": {
      "value": "{\"AT&T\" : \"-32.39%\", \"Comcast\" : \"-83.33%\", \"Spectrum\" : \"-36.07%\"}",
      "filterable_value": "\"{\\\"AT&T\\\" : \\\"-32.39%\\\", \\\"Comcast\\\" : \\\"-83.33%\\\", \\\"Spectrum\\\" : \\\"-36.07%\\\"}\""
    }
  },
  {
    "location_wise_change.location": {
      "value": "Colorado"
    },
    "location_wise_change.metric_diff": {
      "value": -0.4666665,
      "rendered": "-46.67%"
    },
    "location_wise_change.client_wise_changes": {
      "value": "{\"AT&T\" : \"-60.00%\", \"Spectrum\" : \"-33.33%\"}",
      "filterable_value": "\"{\\\"AT&T\\\" : \\\"-60.00%\\\", \\\"Spectrum\\\" : \\\"-33.33%\\\"}\""
    }
  },
  {
    "location_wise_change.location": {
      "value": "Connecticut"
    },
    "location_wise_change.metric_diff": {
      "value": -0.388888666667,
      "rendered": "-38.89%"
    },
    "location_wise_change.client_wise_changes": {
      "value": "{\"AT&T\" : \"-50.00%\", \"Comcast\" : \"-33.33%\", \"Spectrum\" : \"-33.33%\"}",
      "filterable_value": "\"{\\\"AT&T\\\" : \\\"-50.00%\\\", \\\"Comcast\\\" : \\\"-33.33%\\\", \\\"Spectrum\\\" : \\\"-33.33%\\\"}\""
    }
  },
  {
    "location_wise_change.location": {
      "value": "Delaware"
    },
    "location_wise_change.metric_diff": {
      "value": 0,
      "rendered": "0.00%"
    },
    "location_wise_change.client_wise_changes": {
      "value": "{\"Comcast\" : \"0.00%\"}",
      "filterable_value": "\"{\\\"Comcast\\\" : \\\"0.00%\\\"}\""
    }
  },
  {
    "location_wise_change.location": {
      "value": "Florida"
    },
    "location_wise_change.metric_diff": {
      "value": -0.584599,
      "rendered": "-58.46%"
    },
    "location_wise_change.client_wise_changes": {
      "value": "{\"AT&T\" : \"-33.90%\", \"Comcast\" : \"-93.33%\", \"Spectrum\" : \"-48.15%\"}",
      "filterable_value": "\"{\\\"AT&T\\\" : \\\"-33.90%\\\", \\\"Comcast\\\" : \\\"-93.33%\\\", \\\"Spectrum\\\" : \\\"-48.15%\\\"}\""
    }
  },
  {
    "location_wise_change.location": {
      "value": "Georgia"
    },
    "location_wise_change.metric_diff": {
      "value": -0.318274333333,
      "rendered": "-31.83%"
    },
    "location_wise_change.client_wise_changes": {
      "value": "{\"AT&T\" : \"-14.29%\", \"Comcast\" : \"-88.89%\", \"Spectrum\" : \"7.69%\"}",
      "filterable_value": "\"{\\\"AT&T\\\" : \\\"-14.29%\\\", \\\"Comcast\\\" : \\\"-88.89%\\\", \\\"Spectrum\\\" : \\\"7.69%\\\"}\""
    }
  },
  {
    "location_wise_change.location": {
      "value": "Hawaii"
    },
    "location_wise_change.metric_diff": {
      "value": -0.3,
      "rendered": "-30.00%"
    },
    "location_wise_change.client_wise_changes": {
      "value": "{\"AT&T\" : \"0.00%\", \"Spectrum\" : \"-60.00%\"}",
      "filterable_value": "\"{\\\"AT&T\\\" : \\\"0.00%\\\", \\\"Spectrum\\\" : \\\"-60.00%\\\"}\""
    }
  },
  {
    "location_wise_change.location": {
      "value": "Idaho"
    },
    "location_wise_change.metric_diff": {
      "value": -0.75,
      "rendered": "-75.00%"
    },
    "location_wise_change.client_wise_changes": {
      "value": "{\"Spectrum\" : \"-75.00%\"}",
      "filterable_value": "\"{\\\"Spectrum\\\" : \\\"-75.00%\\\"}\""
    }
  },
  {
    "location_wise_change.location": {
      "value": "Illinois"
    },
    "location_wise_change.metric_diff": {
      "value": -0.223601,
      "rendered": "-22.36%"
    },
    "location_wise_change.client_wise_changes": {
      "value": "{\"AT&T\" : \"-31.18%\", \"Comcast\" : \"-69.23%\", \"Spectrum\" : \"33.33%\"}",
      "filterable_value": "\"{\\\"AT&T\\\" : \\\"-31.18%\\\", \\\"Comcast\\\" : \\\"-69.23%\\\", \\\"Spectrum\\\" : \\\"33.33%\\\"}\""
    }
  },
  {
    "location_wise_change.location": {
      "value": "Indiana"
    },
    "location_wise_change.metric_diff": {
      "value": 0.233333333333,
      "rendered": "23.33%"
    },
    "location_wise_change.client_wise_changes": {
      "value": "{\"AT&T\" : \"150.00%\", \"Comcast\" : \"-80.00%\", \"Spectrum\" : \"0.00%\"}",
      "filterable_value": "\"{\\\"AT&T\\\" : \\\"150.00%\\\", \\\"Comcast\\\" : \\\"-80.00%\\\", \\\"Spectrum\\\" : \\\"0.00%\\\"}\""
    }
  },
  {
    "location_wise_change.location": {
      "value": "Iowa"
    },
    "location_wise_change.metric_diff": {
      "value": -0.333333,
      "rendered": "-33.33%"
    },
    "location_wise_change.client_wise_changes": {
      "value": "{\"AT&T\" : \"-33.33%\"}",
      "filterable_value": "\"{\\\"AT&T\\\" : \\\"-33.33%\\\"}\""
    }
  },
  {
    "location_wise_change.location": {
      "value": "Kansas"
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
      "value": "Kentucky"
    },
    "location_wise_change.metric_diff": {
      "value": -0.453297,
      "rendered": "-45.33%"
    },
    "location_wise_change.client_wise_changes": {
      "value": "{\"AT&T\" : \"-69.23%\", \"Spectrum\" : \"-21.43%\"}",
      "filterable_value": "\"{\\\"AT&T\\\" : \\\"-69.23%\\\", \\\"Spectrum\\\" : \\\"-21.43%\\\"}\""
    }
  },
  {
    "location_wise_change.location": {
      "value": "Louisiana"
    },
    "location_wise_change.metric_diff": {
      "value": -0.359375,
      "rendered": "-35.94%"
    },
    "location_wise_change.client_wise_changes": {
      "value": "{\"AT&T\" : \"-21.88%\", \"Spectrum\" : \"-50.00%\"}",
      "filterable_value": "\"{\\\"AT&T\\\" : \\\"-21.88%\\\", \\\"Spectrum\\\" : \\\"-50.00%\\\"}\""
    }
  },
  {
    "location_wise_change.location": {
      "value": "Maine"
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
      "value": "Maryland"
    },
    "location_wise_change.metric_diff": {
      "value": -0.742353,
      "rendered": "-74.24%"
    },
    "location_wise_change.client_wise_changes": {
      "value": "{\"AT&T\" : \"-72.00%\", \"Comcast\" : \"-76.47%\"}",
      "filterable_value": "\"{\\\"AT&T\\\" : \\\"-72.00%\\\", \\\"Comcast\\\" : \\\"-76.47%\\\"}\""
    }
  },
  {
    "location_wise_change.location": {
      "value": "Massachusetts"
    },
    "location_wise_change.metric_diff": {
      "value": 0.642857,
      "rendered": "64.29%"
    },
    "location_wise_change.client_wise_changes": {
      "value": "{\"AT&T\" : \"-50.00%\", \"Comcast\" : \"-57.14%\", \"Spectrum\" : \"300.00%\"}",
      "filterable_value": "\"{\\\"AT&T\\\" : \\\"-50.00%\\\", \\\"Comcast\\\" : \\\"-57.14%\\\", \\\"Spectrum\\\" : \\\"300.00%\\\"}\""
    }
  },
  {
    "location_wise_change.location": {
      "value": "Michigan"
    },
    "location_wise_change.metric_diff": {
      "value": -0.3653845,
      "rendered": "-36.54%"
    },
    "location_wise_change.client_wise_changes": {
      "value": "{\"AT&T\" : \"-23.08%\", \"Spectrum\" : \"-50.00%\"}",
      "filterable_value": "\"{\\\"AT&T\\\" : \\\"-23.08%\\\", \\\"Spectrum\\\" : \\\"-50.00%\\\"}\""
    }
  },
  {
    "location_wise_change.location": {
      "value": "Minnesota"
    },
    "location_wise_change.metric_diff": {
      "value": -0.123809666667,
      "rendered": "-12.38%"
    },
    "location_wise_change.client_wise_changes": {
      "value": "{\"AT&T\" : \"50.00%\", \"Comcast\" : \"-80.00%\", \"Spectrum\" : \"-7.14%\"}",
      "filterable_value": "\"{\\\"AT&T\\\" : \\\"50.00%\\\", \\\"Comcast\\\" : \\\"-80.00%\\\", \\\"Spectrum\\\" : \\\"-7.14%\\\"}\""
    }
  },
  {
    "location_wise_change.location": {
      "value": "Mississippi"
    },
    "location_wise_change.metric_diff": {
      "value": 0.4,
      "rendered": "40.00%"
    },
    "location_wise_change.client_wise_changes": {
      "value": "{\"AT&T\" : \"40.00%\"}",
      "filterable_value": "\"{\\\"AT&T\\\" : \\\"40.00%\\\"}\""
    }
  },
  {
    "location_wise_change.location": {
      "value": "Missouri"
    },
    "location_wise_change.metric_diff": {
      "value": -0.255639,
      "rendered": "-25.56%"
    },
    "location_wise_change.client_wise_changes": {
      "value": "{\"AT&T\" : \"-14.29%\", \"Spectrum\" : \"-36.84%\"}",
      "filterable_value": "\"{\\\"AT&T\\\" : \\\"-14.29%\\\", \\\"Spectrum\\\" : \\\"-36.84%\\\"}\""
    }
  },
  {
    "location_wise_change.location": {
      "value": "Montana"
    },
    "location_wise_change.metric_diff": {
      "value": -0.1666665,
      "rendered": "-16.67%"
    },
    "location_wise_change.client_wise_changes": {
      "value": "{\"AT&T\" : \"0.00%\", \"Spectrum\" : \"-33.33%\"}",
      "filterable_value": "\"{\\\"AT&T\\\" : \\\"0.00%\\\", \\\"Spectrum\\\" : \\\"-33.33%\\\"}\""
    }
  },
  {
    "location_wise_change.location": {
      "value": "Nebraska"
    },
    "location_wise_change.metric_diff": {
      "value": 0,
      "rendered": "0.00%"
    },
    "location_wise_change.client_wise_changes": {
      "value": "{\"AT&T\" : \"0.00%\", \"Spectrum\" : \"0.00%\"}",
      "filterable_value": "\"{\\\"AT&T\\\" : \\\"0.00%\\\", \\\"Spectrum\\\" : \\\"0.00%\\\"}\""
    }
  },
  {
    "location_wise_change.location": {
      "value": "Nevada"
    },
    "location_wise_change.metric_diff": {
      "value": -0.666667,
      "rendered": "-66.67%"
    },
    "location_wise_change.client_wise_changes": {
      "value": "{\"Spectrum\" : \"-66.67%\"}",
      "filterable_value": "\"{\\\"Spectrum\\\" : \\\"-66.67%\\\"}\""
    }
  },
  {
    "location_wise_change.location": {
      "value": "New Hampshire"
    },
    "location_wise_change.metric_diff": {
      "value": 0,
      "rendered": "0.00%"
    },
    "location_wise_change.client_wise_changes": {
      "value": "{\"Spectrum\" : \"0.00%\"}",
      "filterable_value": "\"{\\\"Spectrum\\\" : \\\"0.00%\\\"}\""
    }
  },
  {
    "location_wise_change.location": {
      "value": "New Jersey"
    },
    "location_wise_change.metric_diff": {
      "value": -0.088889,
      "rendered": "-8.89%"
    },
    "location_wise_change.client_wise_changes": {
      "value": "{\"AT&T\" : \"-66.67%\", \"Comcast\" : \"-60.00%\", \"Spectrum\" : \"100.00%\"}",
      "filterable_value": "\"{\\\"AT&T\\\" : \\\"-66.67%\\\", \\\"Comcast\\\" : \\\"-60.00%\\\", \\\"Spectrum\\\" : \\\"100.00%\\\"}\""
    }
  },
  {
    "location_wise_change.location": {
      "value": "New Mexico"
    },
    "location_wise_change.metric_diff": {
      "value": -0.5,
      "rendered": "-50.00%"
    },
    "location_wise_change.client_wise_changes": {
      "value": "{\"Comcast\" : \"-50.00%\"}",
      "filterable_value": "\"{\\\"Comcast\\\" : \\\"-50.00%\\\"}\""
    }
  },
  {
    "location_wise_change.location": {
      "value": "New York"
    },
    "location_wise_change.metric_diff": {
      "value": -0.3846155,
      "rendered": "-38.46%"
    },
    "location_wise_change.client_wise_changes": {
      "value": "{\"AT&T\" : \"-40.00%\", \"Spectrum\" : \"-36.92%\"}",
      "filterable_value": "\"{\\\"AT&T\\\" : \\\"-40.00%\\\", \\\"Spectrum\\\" : \\\"-36.92%\\\"}\""
    }
  },
  {
    "location_wise_change.location": {
      "value": "North Carolina"
    },
    "location_wise_change.metric_diff": {
      "value": -0.244737,
      "rendered": "-24.47%"
    },
    "location_wise_change.client_wise_changes": {
      "value": "{\"AT&T\" : \"-28.95%\", \"Spectrum\" : \"-20.00%\"}",
      "filterable_value": "\"{\\\"AT&T\\\" : \\\"-28.95%\\\", \\\"Spectrum\\\" : \\\"-20.00%\\\"}\""
    }
  },
  {
    "location_wise_change.location": {
      "value": "Ohio"
    },
    "location_wise_change.metric_diff": {
      "value": -0.1190475,
      "rendered": "-11.90%"
    },
    "location_wise_change.client_wise_changes": {
      "value": "{\"AT&T\" : \"-23.81%\", \"Spectrum\" : \"0.00%\"}",
      "filterable_value": "\"{\\\"AT&T\\\" : \\\"-23.81%\\\", \\\"Spectrum\\\" : \\\"0.00%\\\"}\""
    }
  },
  {
    "location_wise_change.location": {
      "value": "Oklahoma"
    },
    "location_wise_change.metric_diff": {
      "value": 0,
      "rendered": "0.00%"
    },
    "location_wise_change.client_wise_changes": {
      "value": "{\"AT&T\" : \"0.00%\"}",
      "filterable_value": "\"{\\\"AT&T\\\" : \\\"0.00%\\\"}\""
    }
  },
  {
    "location_wise_change.location": {
      "value": "Oregon"
    },
    "location_wise_change.metric_diff": {
      "value": -0.266666666667,
      "rendered": "-26.67%"
    },
    "location_wise_change.client_wise_changes": {
      "value": "{\"AT&T\" : \"0.00%\", \"Comcast\" : \"-20.00%\", \"Spectrum\" : \"-60.00%\"}",
      "filterable_value": "\"{\\\"AT&T\\\" : \\\"0.00%\\\", \\\"Comcast\\\" : \\\"-20.00%\\\", \\\"Spectrum\\\" : \\\"-60.00%\\\"}\""
    }
  },
  {
    "location_wise_change.location": {
      "value": "Pennsylvania"
    },
    "location_wise_change.metric_diff": {
      "value": -0.1985295,
      "rendered": "-19.85%"
    },
    "location_wise_change.client_wise_changes": {
      "value": "{\"AT&T\" : \"25.00%\", \"Comcast\" : \"-64.71%\"}",
      "filterable_value": "\"{\\\"AT&T\\\" : \\\"25.00%\\\", \\\"Comcast\\\" : \\\"-64.71%\\\"}\""
    }
  },
  {
    "location_wise_change.location": {
      "value": "South Carolina"
    },
    "location_wise_change.metric_diff": {
      "value": -0.3879595,
      "rendered": "-38.80%"
    },
    "location_wise_change.client_wise_changes": {
      "value": "{\"AT&T\" : \"-39.13%\", \"Spectrum\" : \"-38.46%\"}",
      "filterable_value": "\"{\\\"AT&T\\\" : \\\"-39.13%\\\", \\\"Spectrum\\\" : \\\"-38.46%\\\"}\""
    }
  },
  {
    "location_wise_change.location": {
      "value": "Tennessee"
    },
    "location_wise_change.metric_diff": {
      "value": -0.210227333333,
      "rendered": "-21.02%"
    },
    "location_wise_change.client_wise_changes": {
      "value": "{\"AT&T\" : \"18.75%\", \"Comcast\" : \"-81.82%\", \"Spectrum\" : \"0.00%\"}",
      "filterable_value": "\"{\\\"AT&T\\\" : \\\"18.75%\\\", \\\"Comcast\\\" : \\\"-81.82%\\\", \\\"Spectrum\\\" : \\\"0.00%\\\"}\""
    }
  },
  {
    "location_wise_change.location": {
      "value": "Texas"
    },
    "location_wise_change.metric_diff": {
      "value": -0.506453666667,
      "rendered": "-50.65%"
    },
    "location_wise_change.client_wise_changes": {
      "value": "{\"AT&T\" : \"-44.93%\", \"Comcast\" : \"-77.78%\", \"Spectrum\" : \"-29.23%\"}",
      "filterable_value": "\"{\\\"AT&T\\\" : \\\"-44.93%\\\", \\\"Comcast\\\" : \\\"-77.78%\\\", \\\"Spectrum\\\" : \\\"-29.23%\\\"}\""
    }
  },
  {
    "location_wise_change.location": {
      "value": "Utah"
    },
    "location_wise_change.metric_diff": {
      "value": 1,
      "rendered": "100.00%",
      "filterable_value": "1.0"
    },
    "location_wise_change.client_wise_changes": {
      "value": "{\"AT&T\" : \"100.00%\"}",
      "filterable_value": "\"{\\\"AT&T\\\" : \\\"100.00%\\\"}\""
    }
  },
  {
    "location_wise_change.location": {
      "value": "Virginia"
    },
    "location_wise_change.metric_diff": {
      "value": -0.542424333333,
      "rendered": "-54.24%"
    },
    "location_wise_change.client_wise_changes": {
      "value": "{\"AT&T\" : \"-72.73%\", \"Comcast\" : \"-40.00%\", \"Spectrum\" : \"-50.00%\"}",
      "filterable_value": "\"{\\\"AT&T\\\" : \\\"-72.73%\\\", \\\"Comcast\\\" : \\\"-40.00%\\\", \\\"Spectrum\\\" : \\\"-50.00%\\\"}\""
    }
  },
  {
    "location_wise_change.location": {
      "value": "Washington"
    },
    "location_wise_change.metric_diff": {
      "value": -0.390476333333,
      "rendered": "-39.05%"
    },
    "location_wise_change.client_wise_changes": {
      "value": "{\"AT&T\" : \"0.00%\", \"Comcast\" : \"-60.00%\", \"Spectrum\" : \"-57.14%\"}",
      "filterable_value": "\"{\\\"AT&T\\\" : \\\"0.00%\\\", \\\"Comcast\\\" : \\\"-60.00%\\\", \\\"Spectrum\\\" : \\\"-57.14%\\\"}\""
    }
  },
  {
    "location_wise_change.location": {
      "value": "Washington, D.C.",
      "filterable_value": "\"Washington, D.C.\""
    },
    "location_wise_change.metric_diff": {
      "value": 0,
      "rendered": "0.00%"
    },
    "location_wise_change.client_wise_changes": {
      "value": "{\"AT&T\" : \"0.00%\"}",
      "filterable_value": "\"{\\\"AT&T\\\" : \\\"0.00%\\\"}\""
    }
  },
  {
    "location_wise_change.location": {
      "value": "Wisconsin"
    },
    "location_wise_change.metric_diff": {
      "value": -0.3205125,
      "rendered": "-32.05%"
    },
    "location_wise_change.client_wise_changes": {
      "value": "{\"AT&T\" : \"-15.38%\", \"Spectrum\" : \"-48.72%\"}",
      "filterable_value": "\"{\\\"AT&T\\\" : \\\"-15.38%\\\", \\\"Spectrum\\\" : \\\"-48.72%\\\"}\""
    }
  },
  {
    "location_wise_change.location": {
      "value": "Wyoming"
    },
    "location_wise_change.metric_diff": {
      "value": 0,
      "rendered": "0.00%"
    },
    "location_wise_change.client_wise_changes": {
      "value": "{\"Spectrum\" : \"0.00%\"}",
      "filterable_value": "\"{\\\"Spectrum\\\" : \\\"0.00%\\\"}\""
    }
  }
]