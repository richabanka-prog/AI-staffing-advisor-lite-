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
    "prevCurrentTargetKey": "trend_view.prev_current",
    "prevCurrentValueKey": "value",
    "yAxisValueType": "currency",
    "colors": ["#525DC2", "#82B2F9"],
    "chartHeight": 250
  },
  "marketShare": {
    "showTitle": true,
    "title": "Visitors coming from",
    "labelTargetKey": "career_site_events.event_source",
    "labelValueKey": "value",
    "valueTargetKey": "career_site_events.total_users",
    "valueValueKey": "value",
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
    "prevCurrentTargetKey": "trend_view.prev_current",
    "prevCurrentValueKey": "value",
    "yAxisValueType": "currency",
    "colors": ["#525DC2", "#82B2F9"],
    "chartHeight": 250
  },
}

export const COMPETITOR_TREND_DATA = [
  {
    "trend_view.client_name": {
      "value": "AT&T",
      "filterable_value": "\"AT&T\""
    },
    "trend_view.prev_current": {
      "value": "PREVIOUS"
    },
    "trend_view.metric": {
      "value": 0,
      "filterable_value": "0.0"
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
    "trend_view.prev_current": {
      "value": "CURRENT"
    },
    "trend_view.metric": {
      "value": 0,
      "filterable_value": "0.0"
    },
    "trend_view.currency": {
      "value": "$"
    }
  },
  {
    "trend_view.client_name": {
      "value": "Comcast"
    },
    "trend_view.prev_current": {
      "value": "PREVIOUS"
    },
    "trend_view.metric": {
      "value": 0,
      "filterable_value": "0.0"
    },
    "trend_view.currency": {
      "value": "$"
    }
  },
  {
    "trend_view.client_name": {
      "value": "Comcast"
    },
    "trend_view.prev_current": {
      "value": "CURRENT"
    },
    "trend_view.metric": {
      "value": 0,
      "filterable_value": "0.0"
    },
    "trend_view.currency": {
      "value": "$"
    }
  },
  {
    "trend_view.client_name": {
      "value": "Spectrum"
    },
    "trend_view.prev_current": {
      "value": "PREVIOUS"
    },
    "trend_view.metric": {
      "value": 0,
      "filterable_value": "0.0"
    },
    "trend_view.currency": {
      "value": "$"
    }
  },
  {
    "trend_view.client_name": {
      "value": "Spectrum"
    },
    "trend_view.prev_current": {
      "value": "CURRENT"
    },
    "trend_view.metric": {
      "value": 0,
      "filterable_value": "0.0"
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
    "trend_view.prev_current": {
      "value": "PREVIOUS"
    },
    "trend_view.metric": {
      "value": 0,
      "filterable_value": "0.0"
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
    "trend_view.prev_current": {
      "value": "CURRENT"
    },
    "trend_view.metric": {
      "value": 0,
      "filterable_value": "0.0"
    },
    "trend_view.currency": {
      "value": "$"
    }
  },
  {
    "trend_view.client_name": {
      "value": "Vitalia UK"
    },
    "trend_view.prev_current": {
      "value": "PREVIOUS"
    },
    "trend_view.metric": {
      "value": 231967.74,
      "rendered": "231,967.74"
    },
    "trend_view.currency": {
      "value": "$"
    }
  },
  {
    "trend_view.client_name": {
      "value": "Vitalia UK"
    },
    "trend_view.prev_current": {
      "value": "CURRENT"
    },
    "trend_view.metric": {
      "value": 223454.55,
      "rendered": "223,454.55"
    },
    "trend_view.currency": {
      "value": "$"
    }
  }
]