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
    },
    "chartHeightMobile": {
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
    "showEntryForEmptyValues": true,
    "emptyValueTooltipText": "No data available",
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
    },
    "chartHeightMobile": {
      "comparison": 300,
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
    },
    "chartHeightMobile": {
      "comparison": 350,
      "trend": 350
    }
  },
}

export const COMPETITOR_TREND_DATA = [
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
      "value": 2.257157,
      "rendered": "2.26"
    },
    "trend_view.metric_report": {
      "value": "2.26",
      "rendered": "2.26"
    }
  },
  {
    "trend_view.client_name": {
      "value": "Spectrum"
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
      "value": 0.742771,
      "rendered": "0.74"
    },
    "trend_view.metric_report": {
      "value": "0.74",
      "rendered": "0.74"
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
      "value": 1.033818,
      "rendered": "1.03"
    },
    "trend_view.metric_report": {
      "value": "1.03",
      "rendered": "1.03"
    }
  },
  {
    "trend_view.client_name": {
      "value": "Spectrum"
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
      "value": 0.52567,
      "rendered": "0.53"
    },
    "trend_view.metric_report": {
      "value": "0.53",
      "rendered": "0.53"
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
      "value": 1.517024,
      "rendered": "1.52"
    },
    "trend_view.metric_report": {
      "value": "1.52",
      "rendered": "1.52"
    }
  },
  {
    "trend_view.client_name": {
      "value": "Spectrum"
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
      "value": 0.665843,
      "rendered": "0.67"
    },
    "trend_view.metric_report": {
      "value": "0.67",
      "rendered": "0.67"
    }
  },
  {
    "trend_view.client_name": {
      "value": "T-Mobile",
      "filterable_value": "\"T-Mobile\""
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
      "value": 0.823723,
      "rendered": "0.82"
    },
    "trend_view.metric_report": {
      "value": "0.82",
      "rendered": "0.82"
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
      "value": 0.901006,
      "rendered": "0.90"
    },
    "trend_view.metric_report": {
      "value": "0.90",
      "rendered": "0.90",
      "filterable_value": "0.9"
    }
  },
  {
    "trend_view.client_name": {
      "value": "Spectrum"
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
      "value": 1.749356,
      "rendered": "1.75"
    },
    "trend_view.metric_report": {
      "value": "1.75",
      "rendered": "1.75"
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
      "value": 1.253918,
      "rendered": "1.25"
    },
    "trend_view.metric_report": {
      "value": "1.25",
      "rendered": "1.25"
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
      "value": 2.967607,
      "rendered": "2.97"
    },
    "trend_view.metric_report": {
      "value": "2.97",
      "rendered": "2.97"
    }
  },
  {
    "trend_view.client_name": {
      "value": "Spectrum"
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
      "value": 2.688959,
      "rendered": "2.69"
    },
    "trend_view.metric_report": {
      "value": "2.69",
      "rendered": "2.69"
    }
  },
  {
    "trend_view.client_name": {
      "value": "T-Mobile",
      "filterable_value": "\"T-Mobile\""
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
      "value": 1.226054,
      "rendered": "1.23"
    },
    "trend_view.metric_report": {
      "value": "1.23",
      "rendered": "1.23"
    }
  },
  {
    "trend_view.client_name": {
      "value": "Comcast"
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
      "value": 2.044378,
      "rendered": "2.04"
    },
    "trend_view.metric_report": {
      "value": "2.04",
      "rendered": "2.04"
    }
  },
  {
    "trend_view.client_name": {
      "value": "Spectrum"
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
      "value": 0.972326,
      "rendered": "0.97"
    },
    "trend_view.metric_report": {
      "value": "0.97",
      "rendered": "0.97"
    }
  }
]