export const SOURCE_BREAKDOWN_CONFIG = {
  "showTitle": true,
  "title": "Source breakdown",
  "optionSelection": true,
  "colors": [
    "#7681E8",
    "#649EF5",
    "#59CEE0",
    "#C5E08C",
    "#9FA6B2"
  ],
  "labelTargetKey": "source_breakdown.event_source",
  "labelValueKey": "value",
  optionIdKey: "display",
  optionValueKey: "display",
  orientation: "vertical",
  "options": [
    {
      "targetKey": "source_breakdown.unique_visitors",
      "valueKey": "value",
      "display": "Unique visitors"
    },
    {
      "targetKey": "source_breakdown.total_applies",
      "valueKey": "value",
      "display": "Total applies"
    },
    {
      "targetKey": "source_breakdown.total_hires",
      "valueKey": "value",
      "display": "Total hires"
    },
  ]
}

export const SOURCE_BREAKDOWN_DATA = [
  {
    "source_breakdown.event_source": {
      "value": "ORGANIC"
    },
    "source_breakdown.unique_visitors": {
      "value": 19457,
      "rendered": "19,457"
    },
    "source_breakdown.total_applies": {
      "value": 7631,
      "rendered": "7,631"
    },
    "source_breakdown.total_hires": {
      "value": 12
    }
  },
  {
    "source_breakdown.event_source": {
      "value": "CRM"
    },
    "source_breakdown.unique_visitors": {
      "value": 566
    },
    "source_breakdown.total_applies": {
      "value": 124
    },
    "source_breakdown.total_hires": {
      "value": 4
    }
  }
]
