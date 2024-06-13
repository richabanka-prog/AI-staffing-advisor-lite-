export const VISITORS_BY_CONFIG = {
  "showTitle": true,
  "title": "Visitors by",
  "colors": [
    "#4FAD53",
    "#C7E473",
    "#FFCC69",
    "#ED8C8C",
    "#E74B4B"
  ],
  "dataMap": [
    {
      "label": "< 30 days",
      "dataTargetKey": "talent_neuron_posting_duration.less_than_30_days",
      "dataValueKey": "value"
    },
    {
      "label": "30 to 90 days",
      "dataTargetKey": "talent_neuron_posting_duration.30_to_90_days",
      "dataValueKey": "value"
    },
    {
      "label": "90 to 180 days",
      "dataTargetKey": "talent_neuron_posting_duration.90_to_180_days",
      "dataValueKey": "value"
    },
    {
      "label": "180 and above",
      "dataTargetKey": "talent_neuron_posting_duration.more_than_180_days",
      "dataValueKey": "value"
    }
  ]
}

export const VISITORS_BY_DATA = [
  {
    "publisher_analysis.publisher": {
      "value": "180 and above"
    },
    "publisher_analysis.value": {
      "value": 43
    }
  },
  {
    "publisher_analysis.publisher": {
      "value": "120 to 180 days"
    },
    "publisher_analysis.value": {
      "value": 4
    }
  },
  {
    "publisher_analysis.publisher": {
      "value": "90 to 120 days"
    },
    "publisher_analysis.value": {
      "value": 62
    }
  },
  {
    "publisher_analysis.publisher": {
      "value": "30 to 90 days"
    },
    "publisher_analysis.value": {
      "value": 8
    }
  },
  {
    "publisher_analysis.publisher": {
      "value": "< 30 days"
    },
    "publisher_analysis.value": {
      "value": 87
    }
  }
]
