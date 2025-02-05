export const BREAKDOWN_BY_CONFIG = {
  showTitle: true,
  title: "Breakdown by",
  optionSelection: true,
  xAxisTargetKey: "breakdown_by.medium",
  xAxisValueKey: "value",
  yAxisValueKey: "value",
  "filters": [
    {
      "name": "medium",
      "isTrigger": true,
      "updateKey": "breakdown_by.medium_param",
      "optionIdKey": "key",
      "optionValueKey": "display",
      "options": [
        {
          "display": "Device",
          "key": "device^_type"
        },
        {
          "display": "Browser",
          "key": "browser^_type"
        }
      ]
    },
    {
      "name": "metrics",
      "updateKey": "location_wise_change.client_name",
      "optionIdKey": "key",
      "optionValueKey": "display",
      "options": [
        {
          "targetKey": "breakdown_by.unique_visitors",
          "valueKey": "value",
          "display": "Unique visitors",
        },
        {
          "targetKey": "breakdown_by.session_duration",
          "valueKey": "value",
          "display": "Session duration",
          "type": "time"
        },
        {
          "targetKey": "breakdown_by.bounce_rate",
          "valueKey": "value",
          "display": "Bounce rate",
          "type": "percentage",
          "convertToPercentage": true
        },
        {
          "targetKey": "breakdown_by.total_conversions",
          "valueKey": "value",
          "display": "Total conversions"
        },
      ],
    }
  ],
  "filterTargets": [
    {
      "name": "medium",
      "target": "breakdown_by.medium_param",
      "value": "value"
    },
  ],
  colors: [
    "#525DC2",
  ],
  chartHeight: 300,
}

export const BREAKDOWN_BY_DATA = [
  {
    "breakdown_by.medium": {
      "value": "COMPUTER"
    },
    "breakdown_by.unique_visitors": {
      "value": 223
    },
    "breakdown_by.total_conversions": {
      "value": 59
    },
    "breakdown_by.bounce_rate": {
      "value": 0.472675833333,
      "rendered": "47.27%"
    },
    "breakdown_by.session_duration": {
      "value": 335.953126627505,
      "rendered": "336"
    }
  },
  {
    "breakdown_by.medium": {
      "value": "MOBILE"
    },
    "breakdown_by.unique_visitors": {
      "value": 953
    },
    "breakdown_by.total_conversions": {
      "value": 316
    },
    "breakdown_by.bounce_rate": {
      "value": 1.4119256,
      "rendered": "41.19%"
    },
    "breakdown_by.session_duration": {
      "value": 95.299796808745,
      "rendered": "95"
    }
  },
  {
    "breakdown_by.medium": {
      "value": "UNKNOWN"
    },
    "breakdown_by.unique_visitors": {
      "value": 16
    },
    "breakdown_by.total_conversions": {
      "value": 4
    },
    "breakdown_by.bounce_rate": {
      "value": 0.5,
      "rendered": "50.00%"
    },
    "breakdown_by.session_duration": {
      "value": 281.535479166667,
      "rendered": "282"
    }
  }
]