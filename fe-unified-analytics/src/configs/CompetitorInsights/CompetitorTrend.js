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
      "value": 21.43,
      "rendered": "21.43"
    },
    "trend_view.metric_report": {
      "value": "$ 21.43",
      "rendered": "$ 21.43"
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
      "value": 299.96,
      "rendered": "299.96"
    },
    "trend_view.metric_report": {
      "value": "$ 299.96",
      "rendered": "$ 299.96"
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
      "value": 41.96,
      "rendered": "41.96"
    },
    "trend_view.metric_report": {
      "value": "$ 41.96",
      "rendered": "$ 41.96"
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
      "value": 587.47,
      "rendered": "587.47"
    },
    "trend_view.metric_report": {
      "value": "$ 587.47",
      "rendered": "$ 587.47"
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
      "value": 18.39,
      "rendered": "18.39"
    },
    "trend_view.metric_report": {
      "value": "$ 18.39",
      "rendered": "$ 18.39"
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
      "value": 257.52,
      "rendered": "257.52"
    },
    "trend_view.metric_report": {
      "value": "$ 257.52",
      "rendered": "$ 257.52"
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
      "value": 17.28,
      "rendered": "17.28"
    },
    "trend_view.metric_report": {
      "value": "$ 17.28",
      "rendered": "$ 17.28"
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
      "value": 241.9,
      "rendered": "241.90"
    },
    "trend_view.metric_report": {
      "value": "$ 241.9",
      "rendered": "$ 241.9"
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
      "value": 115.61,
      "rendered": "115.61"
    },
    "trend_view.metric_report": {
      "value": "$ 115.61",
      "rendered": "$ 115.61"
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
      "value": 1618.6,
      "rendered": "1,618.60"
    },
    "trend_view.metric_report": {
      "value": "$ 1618.6",
      "rendered": "$ 1618.6"
    }
  },
  {
    "trend_view.client_name": {
      "value": "AT&T",
      "filterable_value": "\"AT&T\""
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
      "value": 215.81,
      "rendered": "215.81"
    },
    "trend_view.metric_report": {
      "value": "$ 215.81",
      "rendered": "$ 215.81"
    }
  },
  {
    "trend_view.client_name": {
      "value": "Verizon - Exchange",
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
      "value": 431.62,
      "rendered": "431.62"
    },
    "trend_view.metric_report": {
      "value": "$ 431.62",
      "rendered": "$ 431.62"
    }
  },
  {
    "trend_view.client_name": {
      "value": "Verizon - Exchange",
      "filterable_value": "\"Verizon - Exchange\""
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
      "value": 1648.17,
      "rendered": "1,648.17"
    },
    "trend_view.metric_report": {
      "value": "$ 1648.17",
      "rendered": "$ 1648.17"
    }
  },
  {
    "trend_view.client_name": {
      "value": "Verizon",
      "filterable_value": "\"Verizon - Exchange\""
    },
    "trend_view.month_name": {
      "value": "Jan"
    },
    "trend_view.currency": {
      "value": "$"
    },
    "trend_view.month": {
      "value": "2024-01-01",
      "filterable_value": "\"2025-01-01\""
    },
    "trend_view.metric": {
      "value": 1648.17,
      "rendered": "1,648.17"
    },
    "trend_view.metric_report": {
      "value": "$ 1648.17",
      "rendered": "$ 1648.17"
    }
  }
]