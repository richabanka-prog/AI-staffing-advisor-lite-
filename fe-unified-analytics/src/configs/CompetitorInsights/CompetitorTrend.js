import { VISITORS_COMING_FROM_CONFIG, VISITORS_COMING_FROM_DATA } from "../CareerSite/VisitorsComingFrom"

export const COMPETITOR_TREND_CONFIG = {
  "showTitle": false,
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
  "marketShare": VISITORS_COMING_FROM_CONFIG,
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

export const COMPETITOR_TREND_DATA = {
  "recruitmentSpend": [
    {
      "trend_view.client_name": {
        "value": "AT&T",
        "filterable_value": "\"AT&T\""
      },
      "trend_view.prev_current": {
        "value": "CURRENT"
      },
      "trend_view.metric": {
        "value": 1637.89,
        "rendered": "1,637.89"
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
        "value": 1388.64,
        "rendered": "1,388.64"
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
        "value": 925.76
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
        "value": 2777.29,
        "rendered": "2,777.29"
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
        "value": 6699.25,
        "rendered": "6,699.25"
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
        "value": 8260.65,
        "rendered": "8,260.65"
      },
      "trend_view.currency": {
        "value": "$"
      }
    }
  ],
  "marketShare": VISITORS_COMING_FROM_DATA,
  "salary": [
    {
      "trend_view.client_name": {
        "value": "AT&T",
        "filterable_value": "\"AT&T\""
      },
      "trend_view.prev_current": {
        "value": "CURRENT"
      },
      "trend_view.metric": {
        "value": 1637.89,
        "rendered": "1,637.89"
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
        "value": 1388.64,
        "rendered": "1,388.64"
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
        "value": 925.76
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
        "value": 2777.29,
        "rendered": "2,777.29"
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
        "value": 6699.25,
        "rendered": "6,699.25"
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
        "value": 8260.65,
        "rendered": "8,260.65"
      },
      "trend_view.currency": {
        "value": "$"
      }
    }
  ]
}