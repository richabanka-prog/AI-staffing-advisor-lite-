export const LOCATION_WISE_CHANGE_CONFIG = {
  showTitle: true,
  title: "Location wise change",
  optionSelection: true,
  xAxisTargetKey: "location_wise_change.location",
  xAxisValueKey: "value",
  yAxisTargetKey: "location_wise_change.metric_diff",
  yAxisValueKey: "value",
  yAxisType: "percentage",
  tooltipTargetKey: "location_wise_change.client_wise_changes",
  tooltipValueKey: "value",
  showDataLabels: false,
  "filters": [
    {
      "name": "jobPostings",
      "isTrigger": true,
      "getOptionsFromFilters": true,
      "optionsTargetKey": "campaigns",
      "updateKey": "career_site_events.utm_campaign",
      "optionIdKey": "key",
      "optionValueKey": "display",
      "defaultOption": {
        "display": "All campaigns",
        "key": "-NULL"
      }
    },
    {
      "name": "visitors",
      "isTrigger": true,
      "updateKey": "career_site_events.visitors_by_campaign_param",
      "optionIdKey": "key",
      "optionValueKey": "display",
      "options": [
        {
          "key": "unique^_visitors",
          "display": "Unique visitors"
        },
        {
          "key": "total^_visitors",
          "display": "Total visitors"
        },
        {
          "key": "new^_visitors",
          "display": "New visitors"
        },
        {
          "key": "returning^_visitors",
          "display": "Returning visitors"
        }
      ]
    }
  ],
  "filterTargets": [
    {
      "name": "visitors",
      "target": "career_site_events.visitors_by_campaign_param",
      "value": "value"
    },
    {
      "name": "campaign",
      "target": "career_site_events.utm_campaign",
      "value": "value"
    },
    {
      "name": "campaigns",
      "target": "career_site_events.campaigns",
      "value": "value"
    }
  ],
  colors: [
    "#7681E8",
    "#649EF5",
    "#59CEE0",
    "#C5E08C",
    "#9FA6B2"
  ],
  chartHeight: 300,
}

export const LOCATION_WISE_CHANGE_DATA = [
  {
    "location_wise_change.location": {
      "value": "Arizona"
    },
    "location_wise_change.metric_diff": {
      "value": -0.5,
      "rendered": "-50.00%"
    },
    "location_wise_change.client_wise_changes": {
      "value": "{\"T-Mobile\" : \"0.00%\", \"Vitalia UK\" : \"-100.00%\"}",
      "filterable_value": "\"{\\\"T-Mobile\\\" : 0.00%}, {\\\"Vitalia UK\\\" : -100.00%}\""
    }
  },
  {
    "location_wise_change.location": {
      "value": "Arkansas"
    },
    "location_wise_change.metric_diff": {
      "value": 0.5,
      "rendered": "50.00%"
    },
    "location_wise_change.client_wise_changes": {
      "value": "{\"Vitalia UK\" : \"50.00%\"}",
      "filterable_value": "\"{\\\"Vitalia UK\\\" : 50.00%}\""
    }
  },
  {
    "location_wise_change.location": {
      "value": "California"
    },
    "location_wise_change.metric_diff": {
      "value": -1.984375,
      "rendered": "-198.44%"
    },
    "location_wise_change.client_wise_changes": {
      "value": "{\"Comcast\" : \"-500.00%\", \"Spectrum\" : \"0.00%\", \"T-Mobile\" : \"-300.00%\", \"Vitalia UK\" : \"6.25%\"}",
      "filterable_value": "\"{\\\"Comcast\\\" : -500.00%}, {\\\"Spectrum\\\" : 0.00%}, {\\\"T-Mobile\\\" : -300.00%}, {\\\"Vitalia UK\\\" : 6.25%}\""
    }
  },
  {
    "location_wise_change.location": {
      "value": "Colorado"
    },
    "location_wise_change.metric_diff": {
      "value": -1.22916675,
      "rendered": "-122.92%"
    },
    "location_wise_change.client_wise_changes": {
      "value": "{\"Comcast\" : \"50.00%\", \"Spectrum\" : \"-600.00%\", \"T-Mobile\" : \"25.00%\", \"Vitalia UK\" : \"33.33%\", \"Comcast1\" : \"50.00%\", \"Comcast2\" : \"50.00%\", \"Comcast3\" : \"50.00%\"}",
      "filterable_value": "\"{\\\"Comcast\\\" : 50.00%}, {\\\"Spectrum\\\" : -600.00%}, {\\\"T-Mobile\\\" : 25.00%}, {\\\"Vitalia UK\\\" : 33.33%}\""
    }
  },
  {
    "location_wise_change.location": {
      "value": "Connecticut"
    },
    "location_wise_change.metric_diff": {
      "value": 0.142857,
      "rendered": "14.29%"
    },
    "location_wise_change.client_wise_changes": {
      "value": "{\"Spectrum\" : \"14.29%\"}",
      "filterable_value": "\"{\\\"Spectrum\\\" : 14.29%}\""
    }
  },
  {
    "location_wise_change.location": {
      "value": "Delaware"
    },
    "location_wise_change.metric_diff": {
      "value": 0.5,
      "rendered": "50.00%"
    },
    "location_wise_change.client_wise_changes": {
      "value": "{\"AT&T\" : \"50.00%\"}",
      "filterable_value": "\"{\\\"AT&T\\\" : 50.00%}\""
    }
  },
  {
    "location_wise_change.location": {
      "value": "Florida"
    },
    "location_wise_change.metric_diff": {
      "value": 0.3416665,
      "rendered": "34.17%"
    },
    "location_wise_change.client_wise_changes": {
      "value": "{\"Spectrum\" : 83.33%, \"Vitalia UK\" : -15.00%}",
      "filterable_value": "\"{\\\"Spectrum\\\" : 83.33%}, {\\\"Vitalia UK\\\" : -15.00%}\""
    }
  },
  {
    "location_wise_change.location": {
      "value": "Georgia"
    },
    "location_wise_change.metric_diff": {
      "value": -2.0095236,
      "rendered": "-200.95%"
    },
    "location_wise_change.client_wise_changes": {
      "value": "{\"AT&T\" : -1100.00%, \"Comcast\" : 66.67%, \"Spectrum\" : 0.00%, \"T-Mobile\" : 66.67%, \"Vitalia UK\" : -38.10%}",
      "filterable_value": "\"{\\\"AT&T\\\" : -1100.00%}, {\\\"Comcast\\\" : 66.67%}, {\\\"Spectrum\\\" : 0.00%}, {\\\"T-Mobile\\\" : 66.67%}, {\\\"Vitalia UK\\\" : -38.10%}\""
    }
  },
  {
    "location_wise_change.location": {
      "value": "Illinois"
    },
    "location_wise_change.metric_diff": {
      "value": -0.1153845,
      "rendered": "-11.54%"
    },
    "location_wise_change.client_wise_changes": {
      "value": "{\"T-Mobile\" : 0.00%, \"Vitalia UK\" : -23.08%}",
      "filterable_value": "\"{\\\"T-Mobile\\\" : 0.00%}, {\\\"Vitalia UK\\\" : -23.08%}\""
    }
  },
  {
    "location_wise_change.location": {
      "value": "Kansas"
    },
    "location_wise_change.metric_diff": {
      "value": -7,
      "rendered": "-700.00%",
      "filterable_value": "-7.0"
    },
    "location_wise_change.client_wise_changes": {
      "value": "{\"T-Mobile\" : -700.00%}",
      "filterable_value": "\"{\\\"T-Mobile\\\" : -700.00%}\""
    }
  },
  {
    "location_wise_change.location": {
      "value": "Maryland"
    },
    "location_wise_change.metric_diff": {
      "value": 0.285714,
      "rendered": "28.57%"
    },
    "location_wise_change.client_wise_changes": {
      "value": "{\"Vitalia UK\" : 28.57%}",
      "filterable_value": "\"{\\\"Vitalia UK\\\" : 28.57%}\""
    }
  },
  {
    "location_wise_change.location": {
      "value": "Massachusetts"
    },
    "location_wise_change.metric_diff": {
      "value": 0.181818,
      "rendered": "18.18%"
    },
    "location_wise_change.client_wise_changes": {
      "value": "{\"Spectrum\" : 0.00%, \"Vitalia UK\" : 36.36%}",
      "filterable_value": "\"{\\\"Spectrum\\\" : 0.00%}, {\\\"Vitalia UK\\\" : 36.36%}\""
    }
  },
  {
    "location_wise_change.location": {
      "value": "Michigan"
    },
    "location_wise_change.metric_diff": {
      "value": 0,
      "rendered": "0.00%"
    },
    "location_wise_change.client_wise_changes": {
      "value": "{\"Comcast\" : 0.00%, \"Spectrum\" : 0.00%}",
      "filterable_value": "\"{\\\"Comcast\\\" : 0.00%}, {\\\"Spectrum\\\" : 0.00%}\""
    }
  },
  {
    "location_wise_change.location": {
      "value": "Missouri"
    },
    "location_wise_change.metric_diff": {
      "value": -2,
      "rendered": "-200.00%",
      "filterable_value": "-2.0"
    },
    "location_wise_change.client_wise_changes": {
      "value": "{\"Spectrum\" : -200.00%}",
      "filterable_value": "\"{\\\"Spectrum\\\" : -200.00%}\""
    }
  },
  {
    "location_wise_change.location": {
      "value": "New Jersey"
    },
    "location_wise_change.metric_diff": {
      "value": 0.160130666667,
      "rendered": "16.01%"
    },
    "location_wise_change.client_wise_changes": {
      "value": "{\"AT&T\" : 83.33%, \"Comcast\" : 0.00%, \"Vitalia UK\" : -35.29%}",
      "filterable_value": "\"{\\\"AT&T\\\" : 83.33%}, {\\\"Comcast\\\" : 0.00%}, {\\\"Vitalia UK\\\" : -35.29%}\""
    }
  },
  {
    "location_wise_change.location": {
      "value": "New York"
    },
    "location_wise_change.metric_diff": {
      "value": -1.30587125,
      "rendered": "-130.59%"
    },
    "location_wise_change.client_wise_changes": {
      "value": "{\"Comcast\" : -600.00%, \"Spectrum\" : 33.33%, \"T-Mobile\" : 62.50%, \"Vitalia UK\" : -18.18%}",
      "filterable_value": "\"{\\\"Comcast\\\" : -600.00%}, {\\\"Spectrum\\\" : 33.33%}, {\\\"T-Mobile\\\" : 62.50%}, {\\\"Vitalia UK\\\" : -18.18%}\""
    }
  },
  {
    "location_wise_change.location": {
      "value": "North Carolina"
    },
    "location_wise_change.metric_diff": {
      "value": 0.4166665,
      "rendered": "41.67%"
    },
    "location_wise_change.client_wise_changes": {
      "value": "{\"Spectrum\" : 50.00%, \"Vitalia UK\" : 33.33%}",
      "filterable_value": "\"{\\\"Spectrum\\\" : 50.00%}, {\\\"Vitalia UK\\\" : 33.33%}\""
    }
  },
  {
    "location_wise_change.location": {
      "value": "North Dakota"
    },
    "location_wise_change.metric_diff": {
      "value": 0.833333,
      "rendered": "83.33%"
    },
    "location_wise_change.client_wise_changes": {
      "value": "{\"Vitalia UK\" : 83.33%}",
      "filterable_value": "\"{\\\"Vitalia UK\\\" : 83.33%}\""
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
      "value": "{\"Spectrum\" : 0.00%}",
      "filterable_value": "\"{\\\"Spectrum\\\" : 0.00%}\""
    }
  },
  {
    "location_wise_change.location": {
      "value": "Oklahoma"
    },
    "location_wise_change.metric_diff": {
      "value": -1,
      "rendered": "-100.00%",
      "filterable_value": "-1.0"
    },
    "location_wise_change.client_wise_changes": {
      "value": "{\"Vitalia UK\" : -100.00%}",
      "filterable_value": "\"{\\\"Vitalia UK\\\" : -100.00%}\""
    }
  },
  {
    "location_wise_change.location": {
      "value": "Pennsylvania"
    },
    "location_wise_change.metric_diff": {
      "value": -0.142857,
      "rendered": "-14.29%"
    },
    "location_wise_change.client_wise_changes": {
      "value": "{\"AT&T\" : 50.00%, \"Comcast\" : -142.86%, \"Vitalia UK\" : 50.00%}",
      "filterable_value": "\"{\\\"AT&T\\\" : 50.00%}, {\\\"Comcast\\\" : -142.86%}, {\\\"Vitalia UK\\\" : 50.00%}\""
    }
  },
  {
    "location_wise_change.location": {
      "value": "Tennessee"
    },
    "location_wise_change.metric_diff": {
      "value": 0.77451,
      "rendered": "77.45%"
    },
    "location_wise_change.client_wise_changes": {
      "value": "{\"Comcast\" : 88.24%, \"T-Mobile\" : 66.67%}",
      "filterable_value": "\"{\\\"Comcast\\\" : 88.24%}, {\\\"T-Mobile\\\" : 66.67%}\""
    }
  },
  {
    "location_wise_change.location": {
      "value": "Texas"
    },
    "location_wise_change.metric_diff": {
      "value": -9.02272725,
      "rendered": "-902.27%"
    },
    "location_wise_change.client_wise_changes": {
      "value": "{\"AT&T\" : -2200.00%, \"Spectrum\" : 0.00%, \"T-Mobile\" : -1400.00%, \"Vitalia UK\" : -9.09%}",
      "filterable_value": "\"{\\\"AT&T\\\" : -2200.00%}, {\\\"Spectrum\\\" : 0.00%}, {\\\"T-Mobile\\\" : -1400.00%}, {\\\"Vitalia UK\\\" : -9.09%}\""
    }
  },
  {
    "location_wise_change.location": {
      "value": "Virginia"
    },
    "location_wise_change.metric_diff": {
      "value": 0.363285333333,
      "rendered": "36.33%"
    },
    "location_wise_change.client_wise_changes": {
      "value": "{\"AT&T\" : 95.65%, \"T-Mobile\" : 46.67%, \"Vitalia UK\" : -33.33%}",
      "filterable_value": "\"{\\\"AT&T\\\" : 95.65%}, {\\\"T-Mobile\\\" : 46.67%}, {\\\"Vitalia UK\\\" : -33.33%}\""
    }
  },
  {
    "location_wise_change.location": {
      "value": "Washington"
    },
    "location_wise_change.metric_diff": {
      "value": -1.541666666667,
      "rendered": "-154.17%"
    },
    "location_wise_change.client_wise_changes": {
      "value": "{\"AT&T\" : -200.00%, \"Comcast\" : 50.00%, \"T-Mobile\" : -312.50%}",
      "filterable_value": "\"{\\\"AT&T\\\" : -200.00%}, {\\\"Comcast\\\" : 50.00%}, {\\\"T-Mobile\\\" : -312.50%}\""
    }
  },
  {
    "location_wise_change.location": {
      "value": "Washington, D.C.",
      "filterable_value": "\"Washington, D.C.\""
    },
    "location_wise_change.metric_diff": {
      "value": 0.666667,
      "rendered": "66.67%"
    },
    "location_wise_change.client_wise_changes": {
      "value": "{\"AT&T\" : 66.67%}",
      "filterable_value": "\"{\\\"AT&T\\\" : 66.67%}\""
    }
  }
]