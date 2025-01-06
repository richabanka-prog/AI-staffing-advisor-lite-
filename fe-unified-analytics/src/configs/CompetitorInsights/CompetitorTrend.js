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
    "chartHeight": 250
  },
  "marketShare": {
    "showTitle": true,
    "title": "Visitors coming from",
    "labelTargetKey": "trend_view.client_name",
    "labelValueKey": "value",
    "valueTargetKey": "trend_view.metric",
    "valueValueKey": "value",
    "dateTargetKey": "trend_view.month",
    "dateValueKey": "value",
    "colors": [
      "#525DC2",
      "#649EF5",
      "#59CEE0",
      "#ED8C8C",
      "#A7A7A7"
    ],
    "isTriggerLocalFilterRequired": false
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
    "chartHeight": 250
  },
}

export const COMPETITOR_TREND_DATA = [
  {
    "trend_view.client_name": {
      "value": "Vitalia UK"
    },
    "trend_view.month": {
      "value": "2024-06-01",
      "filterable_value": "\"2024-06-01\""
    },
    "trend_view.metric": {
      "value": 1.200831
    },
    "trend_view.currency": {
      "value": "$"
    }
  },
  {
    "trend_view.client_name": {
      "value": "Vitalia UK"
    },
    "trend_view.month": {
      "value": "2024-07-01",
      "filterable_value": "\"2024-07-01\""
    },
    "trend_view.metric": {
      "value": 1.182664
    },
    "trend_view.currency": {
      "value": "$"
    }
  },
  {
    "trend_view.client_name": {
      "value": "Vitalia UK"
    },
    "trend_view.month": {
      "value": "2024-08-01",
      "filterable_value": "\"2024-08-01\""
    },
    "trend_view.metric": {
      "value": 0.782665
    },
    "trend_view.currency": {
      "value": "$"
    }
  },
  {
    "trend_view.client_name": {
      "value": "Vitalia UK"
    },
    "trend_view.month": {
      "value": "2024-09-01",
      "filterable_value": "\"2024-09-01\""
    },
    "trend_view.metric": {
      "value": 0.720758
    },
    "trend_view.currency": {
      "value": "$"
    }
  },
  {
    "trend_view.client_name": {
      "value": "Vitalia UK"
    },
    "trend_view.month": {
      "value": "2024-10-01",
      "filterable_value": "\"2024-10-01\""
    },
    "trend_view.metric": {
      "value": 1.000468
    },
    "trend_view.currency": {
      "value": "$"
    }
  },
  {
    "trend_view.client_name": {
      "value": "Vitalia UK"
    },
    "trend_view.month": {
      "value": "2024-11-01",
      "filterable_value": "\"2024-11-01\""
    },
    "trend_view.metric": {
      "value": 0.633925
    },
    "trend_view.currency": {
      "value": "$"
    }
  }
]