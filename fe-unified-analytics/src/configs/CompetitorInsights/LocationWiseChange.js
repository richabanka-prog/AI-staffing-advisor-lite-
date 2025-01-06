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

export const LOCATION_WISE_CHANGE_DATA = [
  {
    "location_wise_change.location": {
      "value": "Alabama"
    },
    "location_wise_change.metric_diff": {
      "value": 0.251389,
      "rendered": "25.14%"
    },
    "location_wise_change.client_wise_changes": {
      "value": "{\"AT&T\" : \"55.56%\", \"Comcast\" : \"0.00%\", \"Spectrum\" : \"25.00%\", \"Vitalia UK\" : \"20.00%\"}",
      "filterable_value": "\"{\\\"AT&T\\\" : \\\"55.56%\\\", \\\"Comcast\\\" : \\\"0.00%\\\", \\\"Spectrum\\\" : \\\"25.00%\\\", \\\"Vitalia UK\\\" : \\\"20.00%\\\"}\""
    }
  },
  {
    "location_wise_change.location": {
      "value": "Arizona"
    },
    "location_wise_change.metric_diff": {
      "value": 0.666667,
      "rendered": "66.67%"
    },
    "location_wise_change.client_wise_changes": {
      "value": "{\"AT&T\" : \"66.67%\"}",
      "filterable_value": "\"{\\\"AT&T\\\" : \\\"66.67%\\\"}\""
    }
  },
  {
    "location_wise_change.location": {
      "value": "Arkansas"
    },
    "location_wise_change.metric_diff": {
      "value": 0.8,
      "rendered": "80.00%"
    },
    "location_wise_change.client_wise_changes": {
      "value": "{\"AT&T\" : \"80.00%\"}",
      "filterable_value": "\"{\\\"AT&T\\\" : \\\"80.00%\\\"}\""
    }
  },
  {
    "location_wise_change.location": {
      "value": "California"
    },
    "location_wise_change.metric_diff": {
      "value": 0.49940375,
      "rendered": "49.94%"
    },
    "location_wise_change.client_wise_changes": {
      "value": "{\"AT&T\" : \"38.36%\", \"Comcast\" : \"69.23%\", \"Spectrum\" : \"40.32%\", \"Vitalia UK\" : \"51.85%\"}",
      "filterable_value": "\"{\\\"AT&T\\\" : \\\"38.36%\\\", \\\"Comcast\\\" : \\\"69.23%\\\", \\\"Spectrum\\\" : \\\"40.32%\\\", \\\"Vitalia UK\\\" : \\\"51.85%\\\"}\""
    }
  },
  {
    "location_wise_change.location": {
      "value": "Colorado"
    },
    "location_wise_change.metric_diff": {
      "value": 0.660317666667,
      "rendered": "66.03%"
    },
    "location_wise_change.client_wise_changes": {
      "value": "{\"AT&T\" : \"60.00%\", \"Comcast\" : \"71.43%\", \"Vitalia UK\" : \"66.67%\"}",
      "filterable_value": "\"{\\\"AT&T\\\" : \\\"60.00%\\\", \\\"Comcast\\\" : \\\"71.43%\\\", \\\"Vitalia UK\\\" : \\\"66.67%\\\"}\""
    }
  },
  {
    "location_wise_change.location": {
      "value": "Connecticut"
    },
    "location_wise_change.metric_diff": {
      "value": 0.527777666667,
      "rendered": "52.78%"
    },
    "location_wise_change.client_wise_changes": {
      "value": "{\"AT&T\" : \"50.00%\", \"Comcast\" : \"33.33%\", \"Spectrum\" : \"75.00%\"}",
      "filterable_value": "\"{\\\"AT&T\\\" : \\\"50.00%\\\", \\\"Comcast\\\" : \\\"33.33%\\\", \\\"Spectrum\\\" : \\\"75.00%\\\"}\""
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
      "value": 0.5659625,
      "rendered": "56.60%"
    },
    "location_wise_change.client_wise_changes": {
      "value": "{\"AT&T\" : \"37.29%\", \"Comcast\" : \"73.33%\", \"Spectrum\" : \"58.62%\", \"Vitalia UK\" : \"57.14%\"}",
      "filterable_value": "\"{\\\"AT&T\\\" : \\\"37.29%\\\", \\\"Comcast\\\" : \\\"73.33%\\\", \\\"Spectrum\\\" : \\\"58.62%\\\", \\\"Vitalia UK\\\" : \\\"57.14%\\\"}\""
    }
  },
  {
    "location_wise_change.location": {
      "value": "Georgia"
    },
    "location_wise_change.metric_diff": {
      "value": 0.6064555,
      "rendered": "60.65%"
    },
    "location_wise_change.client_wise_changes": {
      "value": "{\"AT&T\" : \"69.39%\", \"Comcast\" : \"44.44%\", \"Spectrum\" : \"68.75%\", \"Vitalia UK\" : \"60.00%\"}",
      "filterable_value": "\"{\\\"AT&T\\\" : \\\"69.39%\\\", \\\"Comcast\\\" : \\\"44.44%\\\", \\\"Spectrum\\\" : \\\"68.75%\\\", \\\"Vitalia UK\\\" : \\\"60.00%\\\"}\""
    }
  },
  {
    "location_wise_change.location": {
      "value": "Hawaii"
    },
    "location_wise_change.metric_diff": {
      "value": 0.3,
      "rendered": "30.00%"
    },
    "location_wise_change.client_wise_changes": {
      "value": "{\"AT&T\" : \"0.00%\", \"Spectrum\" : \"60.00%\"}",
      "filterable_value": "\"{\\\"AT&T\\\" : \\\"0.00%\\\", \\\"Spectrum\\\" : \\\"60.00%\\\"}\""
    }
  },
  {
    "location_wise_change.location": {
      "value": "Idaho"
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
      "value": "Illinois"
    },
    "location_wise_change.metric_diff": {
      "value": 0.443895,
      "rendered": "44.39%"
    },
    "location_wise_change.client_wise_changes": {
      "value": "{\"AT&T\" : \"56.95%\", \"Comcast\" : \"38.46%\", \"Spectrum\" : \"25.00%\", \"Vitalia UK\" : \"57.14%\"}",
      "filterable_value": "\"{\\\"AT&T\\\" : \\\"56.95%\\\", \\\"Comcast\\\" : \\\"38.46%\\\", \\\"Spectrum\\\" : \\\"25.00%\\\", \\\"Vitalia UK\\\" : \\\"57.14%\\\"}\""
    }
  },
  {
    "location_wise_change.location": {
      "value": "Indiana"
    },
    "location_wise_change.metric_diff": {
      "value": -0.125,
      "rendered": "-12.50%"
    },
    "location_wise_change.client_wise_changes": {
      "value": "{\"AT&T\" : \"-150.00%\", \"Comcast\" : \"60.00%\", \"Spectrum\" : \"0.00%\", \"Vitalia UK\" : \"40.00%\"}",
      "filterable_value": "\"{\\\"AT&T\\\" : \\\"-150.00%\\\", \\\"Comcast\\\" : \\\"60.00%\\\", \\\"Spectrum\\\" : \\\"0.00%\\\", \\\"Vitalia UK\\\" : \\\"40.00%\\\"}\""
    }
  },
  {
    "location_wise_change.location": {
      "value": "Iowa"
    },
    "location_wise_change.metric_diff": {
      "value": 0.333333,
      "rendered": "33.33%"
    },
    "location_wise_change.client_wise_changes": {
      "value": "{\"AT&T\" : \"33.33%\"}",
      "filterable_value": "\"{\\\"AT&T\\\" : \\\"33.33%\\\"}\""
    }
  },
  {
    "location_wise_change.location": {
      "value": "Kansas"
    },
    "location_wise_change.metric_diff": {
      "value": 0.4642855,
      "rendered": "46.43%"
    },
    "location_wise_change.client_wise_changes": {
      "value": "{\"Spectrum\" : \"42.86%\", \"Vitalia UK\" : \"50.00%\"}",
      "filterable_value": "\"{\\\"Spectrum\\\" : \\\"42.86%\\\", \\\"Vitalia UK\\\" : \\\"50.00%\\\"}\""
    }
  },
  {
    "location_wise_change.location": {
      "value": "Kentucky"
    },
    "location_wise_change.metric_diff": {
      "value": 0.427884666667,
      "rendered": "42.79%"
    },
    "location_wise_change.client_wise_changes": {
      "value": "{\"AT&T\" : \"84.62%\", \"Comcast\" : \"0.00%\", \"Spectrum\" : \"43.75%\"}",
      "filterable_value": "\"{\\\"AT&T\\\" : \\\"84.62%\\\", \\\"Comcast\\\" : \\\"0.00%\\\", \\\"Spectrum\\\" : \\\"43.75%\\\"}\""
    }
  },
  {
    "location_wise_change.location": {
      "value": "Louisiana"
    },
    "location_wise_change.metric_diff": {
      "value": 0.295139,
      "rendered": "29.51%"
    },
    "location_wise_change.client_wise_changes": {
      "value": "{\"AT&T\" : \"21.88%\", \"Comcast\" : \"0.00%\", \"Spectrum\" : \"66.67%\"}",
      "filterable_value": "\"{\\\"AT&T\\\" : \\\"21.88%\\\", \\\"Comcast\\\" : \\\"0.00%\\\", \\\"Spectrum\\\" : \\\"66.67%\\\"}\""
    }
  },
  {
    "location_wise_change.location": {
      "value": "Maine"
    },
    "location_wise_change.metric_diff": {
      "value": 0.45,
      "rendered": "45.00%"
    },
    "location_wise_change.client_wise_changes": {
      "value": "{\"Spectrum\" : \"45.00%\"}",
      "filterable_value": "\"{\\\"Spectrum\\\" : \\\"45.00%\\\"}\""
    }
  },
  {
    "location_wise_change.location": {
      "value": "Maryland"
    },
    "location_wise_change.metric_diff": {
      "value": 0.489411666667,
      "rendered": "48.94%"
    },
    "location_wise_change.client_wise_changes": {
      "value": "{\"AT&T\" : \"88.00%\", \"Comcast\" : \"58.82%\", \"Vitalia UK\" : \"0.00%\"}",
      "filterable_value": "\"{\\\"AT&T\\\" : \\\"88.00%\\\", \\\"Comcast\\\" : \\\"58.82%\\\", \\\"Vitalia UK\\\" : \\\"0.00%\\\"}\""
    }
  },
  {
    "location_wise_change.location": {
      "value": "Massachusetts"
    },
    "location_wise_change.metric_diff": {
      "value": 0.33928575,
      "rendered": "33.93%"
    },
    "location_wise_change.client_wise_changes": {
      "value": "{\"AT&T\" : \"50.00%\", \"Comcast\" : \"28.57%\", \"Spectrum\" : \"0.00%\", \"Vitalia UK\" : \"57.14%\"}",
      "filterable_value": "\"{\\\"AT&T\\\" : \\\"50.00%\\\", \\\"Comcast\\\" : \\\"28.57%\\\", \\\"Spectrum\\\" : \\\"0.00%\\\", \\\"Vitalia UK\\\" : \\\"57.14%\\\"}\""
    }
  },
  {
    "location_wise_change.location": {
      "value": "Michigan"
    },
    "location_wise_change.metric_diff": {
      "value": 0.539682333333,
      "rendered": "53.97%"
    },
    "location_wise_change.client_wise_changes": {
      "value": "{\"AT&T\" : \"28.57%\", \"Spectrum\" : \"50.00%\", \"Vitalia UK\" : \"83.33%\"}",
      "filterable_value": "\"{\\\"AT&T\\\" : \\\"28.57%\\\", \\\"Spectrum\\\" : \\\"50.00%\\\", \\\"Vitalia UK\\\" : \\\"83.33%\\\"}\""
    }
  },
  {
    "location_wise_change.location": {
      "value": "Minnesota"
    },
    "location_wise_change.metric_diff": {
      "value": 0.11626975,
      "rendered": "11.63%"
    },
    "location_wise_change.client_wise_changes": {
      "value": "{\"AT&T\" : \"-50.00%\", \"Comcast\" : \"60.00%\", \"Spectrum\" : \"14.29%\", \"Vitalia UK\" : \"22.22%\"}",
      "filterable_value": "\"{\\\"AT&T\\\" : \\\"-50.00%\\\", \\\"Comcast\\\" : \\\"60.00%\\\", \\\"Spectrum\\\" : \\\"14.29%\\\", \\\"Vitalia UK\\\" : \\\"22.22%\\\"}\""
    }
  },
  {
    "location_wise_change.location": {
      "value": "Mississippi"
    },
    "location_wise_change.metric_diff": {
      "value": -0.1,
      "rendered": "-10.00%"
    },
    "location_wise_change.client_wise_changes": {
      "value": "{\"AT&T\" : \"-10.00%\"}",
      "filterable_value": "\"{\\\"AT&T\\\" : \\\"-10.00%\\\"}\""
    }
  },
  {
    "location_wise_change.location": {
      "value": "Missouri"
    },
    "location_wise_change.metric_diff": {
      "value": 0.5357145,
      "rendered": "53.57%"
    },
    "location_wise_change.client_wise_changes": {
      "value": "{\"AT&T\" : \"50.00%\", \"Spectrum\" : \"57.14%\"}",
      "filterable_value": "\"{\\\"AT&T\\\" : \\\"50.00%\\\", \\\"Spectrum\\\" : \\\"57.14%\\\"}\""
    }
  },
  {
    "location_wise_change.location": {
      "value": "Montana"
    },
    "location_wise_change.metric_diff": {
      "value": 0.2142855,
      "rendered": "21.43%"
    },
    "location_wise_change.client_wise_changes": {
      "value": "{\"AT&T\" : \"0.00%\", \"Spectrum\" : \"42.86%\"}",
      "filterable_value": "\"{\\\"AT&T\\\" : \\\"0.00%\\\", \\\"Spectrum\\\" : \\\"42.86%\\\"}\""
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
      "value": "{\"AT&T\" : \"0.00%\", \"Spectrum\" : \"0.00%\", \"Vitalia UK\" : \"0.00%\"}",
      "filterable_value": "\"{\\\"AT&T\\\" : \\\"0.00%\\\", \\\"Spectrum\\\" : \\\"0.00%\\\", \\\"Vitalia UK\\\" : \\\"0.00%\\\"}\""
    }
  },
  {
    "location_wise_change.location": {
      "value": "Nevada"
    },
    "location_wise_change.metric_diff": {
      "value": 0.666667,
      "rendered": "66.67%"
    },
    "location_wise_change.client_wise_changes": {
      "value": "{\"Spectrum\" : \"66.67%\"}",
      "filterable_value": "\"{\\\"Spectrum\\\" : \\\"66.67%\\\"}\""
    }
  },
  {
    "location_wise_change.location": {
      "value": "New Hampshire"
    },
    "location_wise_change.metric_diff": {
      "value": 0.3333335,
      "rendered": "33.33%"
    },
    "location_wise_change.client_wise_changes": {
      "value": "{\"Spectrum\" : \"0.00%\", \"Vitalia UK\" : \"66.67%\"}",
      "filterable_value": "\"{\\\"Spectrum\\\" : \\\"0.00%\\\", \\\"Vitalia UK\\\" : \\\"66.67%\\\"}\""
    }
  },
  {
    "location_wise_change.location": {
      "value": "New Jersey"
    },
    "location_wise_change.metric_diff": {
      "value": 0.01666675,
      "rendered": "1.67%"
    },
    "location_wise_change.client_wise_changes": {
      "value": "{\"AT&T\" : \"66.67%\", \"Comcast\" : \"0.00%\", \"Spectrum\" : \"-100.00%\", \"Vitalia UK\" : \"40.00%\"}",
      "filterable_value": "\"{\\\"AT&T\\\" : \\\"66.67%\\\", \\\"Comcast\\\" : \\\"0.00%\\\", \\\"Spectrum\\\" : \\\"-100.00%\\\", \\\"Vitalia UK\\\" : \\\"40.00%\\\"}\""
    }
  },
  {
    "location_wise_change.location": {
      "value": "New Mexico"
    },
    "location_wise_change.metric_diff": {
      "value": 0.5,
      "rendered": "50.00%"
    },
    "location_wise_change.client_wise_changes": {
      "value": "{\"Comcast\" : \"50.00%\"}",
      "filterable_value": "\"{\\\"Comcast\\\" : \\\"50.00%\\\"}\""
    }
  },
  {
    "location_wise_change.location": {
      "value": "New York"
    },
    "location_wise_change.metric_diff": {
      "value": 0.421118,
      "rendered": "42.11%"
    },
    "location_wise_change.client_wise_changes": {
      "value": "{\"AT&T\" : \"40.00%\", \"Spectrum\" : \"43.48%\", \"Vitalia UK\" : \"42.86%\"}",
      "filterable_value": "\"{\\\"AT&T\\\" : \\\"40.00%\\\", \\\"Spectrum\\\" : \\\"43.48%\\\", \\\"Vitalia UK\\\" : \\\"42.86%\\\"}\""
    }
  },
  {
    "location_wise_change.location": {
      "value": "North Carolina"
    },
    "location_wise_change.metric_diff": {
      "value": 0.594661333333,
      "rendered": "59.47%"
    },
    "location_wise_change.client_wise_changes": {
      "value": "{\"AT&T\" : \"79.66%\", \"Spectrum\" : \"43.18%\", \"Vitalia UK\" : \"55.56%\"}",
      "filterable_value": "\"{\\\"AT&T\\\" : \\\"79.66%\\\", \\\"Spectrum\\\" : \\\"43.18%\\\", \\\"Vitalia UK\\\" : \\\"55.56%\\\"}\""
    }
  },
  {
    "location_wise_change.location": {
      "value": "Ohio"
    },
    "location_wise_change.metric_diff": {
      "value": 0.33333325,
      "rendered": "33.33%"
    },
    "location_wise_change.client_wise_changes": {
      "value": "{\"AT&T\" : \"44.44%\", \"Comcast\" : \"0.00%\", \"Spectrum\" : \"33.33%\", \"Vitalia UK\" : \"55.56%\"}",
      "filterable_value": "\"{\\\"AT&T\\\" : \\\"44.44%\\\", \\\"Comcast\\\" : \\\"0.00%\\\", \\\"Spectrum\\\" : \\\"33.33%\\\", \\\"Vitalia UK\\\" : \\\"55.56%\\\"}\""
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
      "value": 0.375,
      "rendered": "37.50%"
    },
    "location_wise_change.client_wise_changes": {
      "value": "{\"AT&T\" : \"0.00%\", \"Comcast\" : \"16.67%\", \"Spectrum\" : \"83.33%\", \"Vitalia UK\" : \"50.00%\"}",
      "filterable_value": "\"{\\\"AT&T\\\" : \\\"0.00%\\\", \\\"Comcast\\\" : \\\"16.67%\\\", \\\"Spectrum\\\" : \\\"83.33%\\\", \\\"Vitalia UK\\\" : \\\"50.00%\\\"}\""
    }
  },
  {
    "location_wise_change.location": {
      "value": "Pennsylvania"
    },
    "location_wise_change.metric_diff": {
      "value": 0.212885,
      "rendered": "21.29%"
    },
    "location_wise_change.client_wise_changes": {
      "value": "{\"AT&T\" : \"0.00%\", \"Comcast\" : \"35.29%\", \"Vitalia UK\" : \"28.57%\"}",
      "filterable_value": "\"{\\\"AT&T\\\" : \\\"0.00%\\\", \\\"Comcast\\\" : \\\"35.29%\\\", \\\"Vitalia UK\\\" : \\\"28.57%\\\"}\""
    }
  },
  {
    "location_wise_change.location": {
      "value": "South Carolina"
    },
    "location_wise_change.metric_diff": {
      "value": 0.580645,
      "rendered": "58.06%"
    },
    "location_wise_change.client_wise_changes": {
      "value": "{\"AT&T\" : \"74.19%\", \"Comcast\" : \"50.00%\", \"Spectrum\" : \"50.00%\"}",
      "filterable_value": "\"{\\\"AT&T\\\" : \\\"74.19%\\\", \\\"Comcast\\\" : \\\"50.00%\\\", \\\"Spectrum\\\" : \\\"50.00%\\\"}\""
    }
  },
  {
    "location_wise_change.location": {
      "value": "Tennessee"
    },
    "location_wise_change.metric_diff": {
      "value": 0.51755325,
      "rendered": "51.76%"
    },
    "location_wise_change.client_wise_changes": {
      "value": "{\"AT&T\" : \"51.85%\", \"Comcast\" : \"59.09%\", \"Spectrum\" : \"29.41%\", \"Vitalia UK\" : \"66.67%\"}",
      "filterable_value": "\"{\\\"AT&T\\\" : \\\"51.85%\\\", \\\"Comcast\\\" : \\\"59.09%\\\", \\\"Spectrum\\\" : \\\"29.41%\\\", \\\"Vitalia UK\\\" : \\\"66.67%\\\"}\""
    }
  },
  {
    "location_wise_change.location": {
      "value": "Texas"
    },
    "location_wise_change.metric_diff": {
      "value": 0.4588375,
      "rendered": "45.88%"
    },
    "location_wise_change.client_wise_changes": {
      "value": "{\"AT&T\" : \"51.43%\", \"Comcast\" : \"44.44%\", \"Spectrum\" : \"43.66%\", \"Vitalia UK\" : \"44.00%\"}",
      "filterable_value": "\"{\\\"AT&T\\\" : \\\"51.43%\\\", \\\"Comcast\\\" : \\\"44.44%\\\", \\\"Spectrum\\\" : \\\"43.66%\\\", \\\"Vitalia UK\\\" : \\\"44.00%\\\"}\""
    }
  },
  {
    "location_wise_change.location": {
      "value": "Utah"
    },
    "location_wise_change.metric_diff": {
      "value": -0.2,
      "rendered": "-20.00%"
    },
    "location_wise_change.client_wise_changes": {
      "value": "{\"AT&T\" : \"-100.00%\", \"Comcast\" : \"0.00%\", \"Vitalia UK\" : \"40.00%\"}",
      "filterable_value": "\"{\\\"AT&T\\\" : \\\"-100.00%\\\", \\\"Comcast\\\" : \\\"0.00%\\\", \\\"Vitalia UK\\\" : \\\"40.00%\\\"}\""
    }
  },
  {
    "location_wise_change.location": {
      "value": "Vermont"
    },
    "location_wise_change.metric_diff": {
      "value": 0.25,
      "rendered": "25.00%"
    },
    "location_wise_change.client_wise_changes": {
      "value": "{\"AT&T\" : \"0.00%\", \"Comcast\" : \"50.00%\"}",
      "filterable_value": "\"{\\\"AT&T\\\" : \\\"0.00%\\\", \\\"Comcast\\\" : \\\"50.00%\\\"}\""
    }
  },
  {
    "location_wise_change.location": {
      "value": "Virginia"
    },
    "location_wise_change.metric_diff": {
      "value": 0.44284775,
      "rendered": "44.28%"
    },
    "location_wise_change.client_wise_changes": {
      "value": "{\"AT&T\" : \"72.73%\", \"Comcast\" : \"29.41%\", \"Spectrum\" : \"50.00%\", \"Vitalia UK\" : \"25.00%\"}",
      "filterable_value": "\"{\\\"AT&T\\\" : \\\"72.73%\\\", \\\"Comcast\\\" : \\\"29.41%\\\", \\\"Spectrum\\\" : \\\"50.00%\\\", \\\"Vitalia UK\\\" : \\\"25.00%\\\"}\""
    }
  },
  {
    "location_wise_change.location": {
      "value": "Washington"
    },
    "location_wise_change.metric_diff": {
      "value": 0.4396825,
      "rendered": "43.97%"
    },
    "location_wise_change.client_wise_changes": {
      "value": "{\"AT&T\" : \"0.00%\", \"Comcast\" : \"60.00%\", \"Spectrum\" : \"71.43%\", \"Vitalia UK\" : \"44.44%\"}",
      "filterable_value": "\"{\\\"AT&T\\\" : \\\"0.00%\\\", \\\"Comcast\\\" : \\\"60.00%\\\", \\\"Spectrum\\\" : \\\"71.43%\\\", \\\"Vitalia UK\\\" : \\\"44.44%\\\"}\""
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
      "value": "{\"AT&T\" : \"0.00%\", \"Vitalia UK\" : \"0.00%\"}",
      "filterable_value": "\"{\\\"AT&T\\\" : \\\"0.00%\\\", \\\"Vitalia UK\\\" : \\\"0.00%\\\"}\""
    }
  },
  {
    "location_wise_change.location": {
      "value": "Wisconsin"
    },
    "location_wise_change.metric_diff": {
      "value": 0.396011,
      "rendered": "39.60%"
    },
    "location_wise_change.client_wise_changes": {
      "value": "{\"AT&T\" : \"44.44%\", \"Spectrum\" : \"41.03%\", \"Vitalia UK\" : \"33.33%\"}",
      "filterable_value": "\"{\\\"AT&T\\\" : \\\"44.44%\\\", \\\"Spectrum\\\" : \\\"41.03%\\\", \\\"Vitalia UK\\\" : \\\"33.33%\\\"}\""
    }
  },
  {
    "location_wise_change.location": {
      "value": "Wyoming"
    },
    "location_wise_change.metric_diff": {
      "value": -1,
      "rendered": "-100.00%",
      "filterable_value": "-1.0"
    },
    "location_wise_change.client_wise_changes": {
      "value": "{\"Spectrum\" : \"-100.00%\"}",
      "filterable_value": "\"{\\\"Spectrum\\\" : \\\"-100.00%\\\"}\""
    }
  }
]