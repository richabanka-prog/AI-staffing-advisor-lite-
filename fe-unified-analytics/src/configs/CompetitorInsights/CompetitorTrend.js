export const COMPETITOR_TREND_CONFIG = {
  "showTitle": false,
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
      "trend": 250
    }
  },
  "marketShare": {
    "showTitle": false,
    "labelTargetKey": "trend_view.client_name",
    "labelValueKey": "value",
    "valueTargetKey": "trend_view.metric",
    "valueValueKey": "value",
    "dateTargetKey": "trend_view.month",
    "dateValueKey": "value",
    "valueType": "percentage",
    "colors": [
      "#525DC2",
      "#649EF5",
      "#59CEE0",
      "#ED8C8C",
      "#A7A7A7"
    ],
    "isTriggerLocalFilterRequired": false,
    "chartHeight": {
      "comparison": 350,
      "trend": 250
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
      "trend": 250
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
      "value": "Dec"
    },
    "trend_view.month": {
      "value": "2024-12-01",
      "filterable_value": "\"2024-12-01\""
    },
    "trend_view.metric": {
      "value": 9844.92,
      "rendered": "9,844.92"
    },
    "trend_view.currency": {
      "value": "$"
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
    "trend_view.month": {
      "value": "2025-01-01",
      "filterable_value": "\"2025-01-01\""
    },
    "trend_view.metric": {
      "value": 5297.55,
      "rendered": "5,297.55"
    },
    "trend_view.currency": {
      "value": "$"
    }
  },
  {
    "trend_view.client_name": {
      "value": "Comcast"
    },
    "trend_view.month_name": {
      "value": "Dec"
    },
    "trend_view.month": {
      "value": "2024-12-01",
      "filterable_value": "\"2024-12-01\""
    },
    "trend_view.metric": {
      "value": 3597.18,
      "rendered": "3,597.18"
    },
    "trend_view.currency": {
      "value": "$"
    }
  },
  {
    "trend_view.client_name": {
      "value": "Comcast"
    },
    "trend_view.month_name": {
      "value": "Jan"
    },
    "trend_view.month": {
      "value": "2025-01-01",
      "filterable_value": "\"2025-01-01\""
    },
    "trend_view.metric": {
      "value": 696.73,
      "rendered": "696.73"
    },
    "trend_view.currency": {
      "value": "$"
    }
  },
  {
    "trend_view.client_name": {
      "value": "Spectrum"
    },
    "trend_view.month_name": {
      "value": "Dec"
    },
    "trend_view.month": {
      "value": "2024-12-01",
      "filterable_value": "\"2024-12-01\""
    },
    "trend_view.metric": {
      "value": 8393.43,
      "rendered": "8,393.43"
    },
    "trend_view.currency": {
      "value": "$"
    }
  },
  {
    "trend_view.client_name": {
      "value": "Spectrum"
    },
    "trend_view.month_name": {
      "value": "Jan"
    },
    "trend_view.month": {
      "value": "2025-01-01",
      "filterable_value": "\"2025-01-01\""
    },
    "trend_view.metric": {
      "value": 4612.83,
      "rendered": "4,612.83"
    },
    "trend_view.currency": {
      "value": "$"
    }
  },
  {
    "trend_view.client_name": {
      "value": "T-Mobile",
      "filterable_value": "\"T-Mobile\""
    },
    "trend_view.month_name": {
      "value": "Dec"
    },
    "trend_view.month": {
      "value": "2024-12-01",
      "filterable_value": "\"2024-12-01\""
    },
    "trend_view.metric": {
      "value": 3139.65,
      "rendered": "3,139.65"
    },
    "trend_view.currency": {
      "value": "$"
    }
  }
]