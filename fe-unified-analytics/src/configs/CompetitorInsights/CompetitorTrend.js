export const COMPETITOR_TREND_CONFIG = {
  "showTitle": false,
  "title": "Comparison by",
  "filterTargets": [
    {
      "name": "tab",
      "target": "trend_view.trend_view",
      "value": "value",
      "updateKey": "trend_view.trend_view"
    }
  ],
  "recruitmentSpend": {
    "title": "Recruitment Spend",
    "xAxisTargetKey": "trend_view.client_name",
    "xAxisValueKey": "value",
    "yAxisTargetKey": "trend_view.metric",
    "yAxisValueKey": "value",
    "dateTargetKey": "trend_view.month",
    "dateValueKey": "value",
    "yAxisValueType": "currency",
    "colors": [
      "#525DC2",
      "#649EF5",
      "#59CEE0",
      "#ED8C8C",
      "#A7A7A7"
    ],
    "chartHeight": {
      "comparison": 300,
      "trend": 300
    }
  },
  "marketShare": {
    "showTitle": false,
    "xAxisTargetKey": "trend_view.client_name",
    "xAxisValueKey": "value",
    "yAxisTargetKey": "trend_view.metric",
    "yAxisValueKey": "value",
    "yAxisTitle": "Market share",
    "dateTargetKey": "trend_view.month",
    "dateValueKey": "value",
    "yAxisType": "percentage",
    "showDataLabels": false,
    colors: [
      "#525DC2",
      "#7CE0F0",
      "#82B2F9",
      "#7681E8",
      "#649EF5"
    ],
    "chartHeight": {
      "comparison": 350,
      "trend": 300
    }
  },
  "salary": {
    "title": "Salary",
    "xAxisTargetKey": "trend_view.client_name",
    "xAxisValueKey": "value",
    "yAxisTargetKey": "trend_view.metric",
    "yAxisValueKey": "value",
    "dateTargetKey": "trend_view.month",
    "dateValueKey": "value",
    "yAxisValueType": "currency",
    "colors": [
      "#525DC2",
      "#649EF5",
      "#59CEE0",
      "#ED8C8C",
      "#A7A7A7"
    ],
    "chartHeight": {
      "comparison": 350,
      "trend": 300
    }
  },
}

export const COMPETITOR_TREND_DATA = [
  {
    "trend_view.client_name": {
      "value": "AT&T",
      "filterable_value": "\"AT&T\""
    },
    "trend_view.month_name": {
      "value": "Jul"
    },
    "trend_view.currency": {
      "value": "$"
    },
    "trend_view.month": {
      "value": "2024-07-01",
      "filterable_value": "\"2024-07-01\""
    },
    "trend_view.metric": {
      "value": 8.62,
      "rendered": "8.62"
    },
    "trend_view.metric_report": {
      "value": "$ 8.62",
      "rendered": "$ 8.62"
    }
  },
  {
    "trend_view.client_name": {
      "value": "Comcast"
    },
    "trend_view.month_name": {
      "value": "Jul"
    },
    "trend_view.currency": {
      "value": "$"
    },
    "trend_view.month": {
      "value": "2024-07-01",
      "filterable_value": "\"2024-07-01\""
    },
    "trend_view.metric": {
      "value": 8.62,
      "rendered": "8.62"
    },
    "trend_view.metric_report": {
      "value": "$ 8.62",
      "rendered": "$ 8.62"
    }
  },
  {
    "trend_view.client_name": {
      "value": "Verizon - Exchange",
      "filterable_value": "\"Verizon - Exchange\""
    },
    "trend_view.month_name": {
      "value": "Jul"
    },
    "trend_view.currency": {
      "value": "$"
    },
    "trend_view.month": {
      "value": "2024-07-01",
      "filterable_value": "\"2024-07-01\""
    },
    "trend_view.metric": {
      "value": 43.09,
      "rendered": "43.09"
    },
    "trend_view.metric_report": {
      "value": "$ 43.09",
      "rendered": "$ 43.09"
    }
  },
  {
    "trend_view.client_name": {
      "value": "AT&T",
      "filterable_value": "\"AT&T\""
    },
    "trend_view.month_name": {
      "value": "Aug"
    },
    "trend_view.currency": {
      "value": "$"
    },
    "trend_view.month": {
      "value": "2024-08-01",
      "filterable_value": "\"2024-08-01\""
    },
    "trend_view.metric": {
      "value": 8.66,
      "rendered": "8.66"
    },
    "trend_view.metric_report": {
      "value": "$ 8.66",
      "rendered": "$ 8.66"
    }
  },
  {
    "trend_view.client_name": {
      "value": "Comcast"
    },
    "trend_view.month_name": {
      "value": "Aug"
    },
    "trend_view.currency": {
      "value": "$"
    },
    "trend_view.month": {
      "value": "2024-08-01",
      "filterable_value": "\"2024-08-01\""
    },
    "trend_view.metric": {
      "value": 8.66,
      "rendered": "8.66"
    },
    "trend_view.metric_report": {
      "value": "$ 8.66",
      "rendered": "$ 8.66"
    }
  },
  {
    "trend_view.client_name": {
      "value": "Verizon - Exchange",
      "filterable_value": "\"Verizon - Exchange\""
    },
    "trend_view.month_name": {
      "value": "Aug"
    },
    "trend_view.currency": {
      "value": "$"
    },
    "trend_view.month": {
      "value": "2024-08-01",
      "filterable_value": "\"2024-08-01\""
    },
    "trend_view.metric": {
      "value": 43.32,
      "rendered": "43.32"
    },
    "trend_view.metric_report": {
      "value": "$ 43.32",
      "rendered": "$ 43.32"
    }
  },
  {
    "trend_view.client_name": {
      "value": "AT&T",
      "filterable_value": "\"AT&T\""
    },
    "trend_view.month_name": {
      "value": "Sep"
    },
    "trend_view.currency": {
      "value": "$"
    },
    "trend_view.month": {
      "value": "2024-09-01",
      "filterable_value": "\"2024-09-01\""
    },
    "trend_view.metric": {
      "value": 3.91,
      "rendered": "3.91"
    },
    "trend_view.metric_report": {
      "value": "$ 3.91",
      "rendered": "$ 3.91"
    }
  },
  {
    "trend_view.client_name": {
      "value": "Comcast"
    },
    "trend_view.month_name": {
      "value": "Sep"
    },
    "trend_view.currency": {
      "value": "$"
    },
    "trend_view.month": {
      "value": "2024-09-01",
      "filterable_value": "\"2024-09-01\""
    },
    "trend_view.metric": {
      "value": 3.91,
      "rendered": "3.91"
    },
    "trend_view.metric_report": {
      "value": "$ 3.91",
      "rendered": "$ 3.91"
    }
  },
  {
    "trend_view.client_name": {
      "value": "Verizon - Exchange",
      "filterable_value": "\"Verizon - Exchange\""
    },
    "trend_view.month_name": {
      "value": "Sep"
    },
    "trend_view.currency": {
      "value": "$"
    },
    "trend_view.month": {
      "value": "2024-09-01",
      "filterable_value": "\"2024-09-01\""
    },
    "trend_view.metric": {
      "value": 19.55,
      "rendered": "19.55"
    },
    "trend_view.metric_report": {
      "value": "$ 19.55",
      "rendered": "$ 19.55"
    }
  },
  {
    "trend_view.client_name": {
      "value": "AT&T",
      "filterable_value": "\"AT&T\""
    },
    "trend_view.month_name": {
      "value": "Oct"
    },
    "trend_view.currency": {
      "value": "$"
    },
    "trend_view.month": {
      "value": "2024-10-01",
      "filterable_value": "\"2024-10-01\""
    },
    "trend_view.metric": {
      "value": 3.27,
      "rendered": "3.27"
    },
    "trend_view.metric_report": {
      "value": "$ 3.27",
      "rendered": "$ 3.27"
    }
  },
  {
    "trend_view.client_name": {
      "value": "Comcast"
    },
    "trend_view.month_name": {
      "value": "Oct"
    },
    "trend_view.currency": {
      "value": "$"
    },
    "trend_view.month": {
      "value": "2024-10-01",
      "filterable_value": "\"2024-10-01\""
    },
    "trend_view.metric": {
      "value": 3.27,
      "rendered": "3.27"
    },
    "trend_view.metric_report": {
      "value": "$ 3.27",
      "rendered": "$ 3.27"
    }
  },
  {
    "trend_view.client_name": {
      "value": "Verizon - Exchange",
      "filterable_value": "\"Verizon - Exchange\""
    },
    "trend_view.month_name": {
      "value": "Oct"
    },
    "trend_view.currency": {
      "value": "$"
    },
    "trend_view.month": {
      "value": "2024-10-01",
      "filterable_value": "\"2024-10-01\""
    },
    "trend_view.metric": {
      "value": 16.35,
      "rendered": "16.35"
    },
    "trend_view.metric_report": {
      "value": "$ 16.35",
      "rendered": "$ 16.35"
    }
  },
  {
    "trend_view.client_name": {
      "value": "AT&T",
      "filterable_value": "\"AT&T\""
    },
    "trend_view.month_name": {
      "value": "Nov"
    },
    "trend_view.currency": {
      "value": "$"
    },
    "trend_view.month": {
      "value": "2024-11-01",
      "filterable_value": "\"2024-11-01\""
    },
    "trend_view.metric": {
      "value": 4.39,
      "rendered": "4.39"
    },
    "trend_view.metric_report": {
      "value": "$ 4.39",
      "rendered": "$ 4.39"
    }
  },
  {
    "trend_view.client_name": {
      "value": "Comcast"
    },
    "trend_view.month_name": {
      "value": "Nov"
    },
    "trend_view.currency": {
      "value": "$"
    },
    "trend_view.month": {
      "value": "2024-11-01",
      "filterable_value": "\"2024-11-01\""
    },
    "trend_view.metric": {
      "value": 4.39,
      "rendered": "4.39"
    },
    "trend_view.metric_report": {
      "value": "$ 4.39",
      "rendered": "$ 4.39"
    }
  },
  {
    "trend_view.client_name": {
      "value": "Verizon - Exchange",
      "filterable_value": "\"Verizon - Exchange\""
    },
    "trend_view.month_name": {
      "value": "Nov"
    },
    "trend_view.currency": {
      "value": "$"
    },
    "trend_view.month": {
      "value": "2024-11-01",
      "filterable_value": "\"2024-11-01\""
    },
    "trend_view.metric": {
      "value": 21.97,
      "rendered": "21.97"
    },
    "trend_view.metric_report": {
      "value": "$ 21.97",
      "rendered": "$ 21.97"
    }
  },
  {
    "trend_view.client_name": {
      "value": "AT&T",
      "filterable_value": "\"Verizon - Exchange\""
    },
    "trend_view.month_name": {
      "value": "Dec"
    },
    "trend_view.currency": {
      "value": "$"
    },
    "trend_view.month": {
      "value": "2024-12-01",
      "filterable_value": "\"2024-12-01\""
    },
    "trend_view.metric": {
      "value": 4.87,
      "rendered": "4.87"
    },
    "trend_view.metric_report": {
      "value": "$ 4.87",
      "rendered": "$ 4.87"
    }
  },
  {
    "trend_view.client_name": {
      "value": "AT&T",
      "filterable_value": "\"AT&T\""
    },
    "trend_view.month_name": {
      "value": "Jan"
    },
    "trend_view.currency": {
      "value": "$"
    },
    "trend_view.month": {
      "value": "2025-01-01",
      "filterable_value": "\"2025-01-01\""
    },
    "trend_view.metric": {
      "value": 0.32,
      "rendered": "0.32"
    },
    "trend_view.metric_report": {
      "value": "$ 0.32",
      "rendered": "$ 0.32"
    }
  },
  {
    "trend_view.client_name": {
      "value": "Comcast"
    },
    "trend_view.month_name": {
      "value": "Jan"
    },
    "trend_view.currency": {
      "value": "$"
    },
    "trend_view.month": {
      "value": "2025-01-01",
      "filterable_value": "\"2025-01-01\""
    },
    "trend_view.metric": {
      "value": 0.32,
      "rendered": "0.32"
    },
    "trend_view.metric_report": {
      "value": "$ 0.32",
      "rendered": "$ 0.32"
    }
  }
]