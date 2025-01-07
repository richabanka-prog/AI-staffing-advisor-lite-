export const LOCATION_WISE_CHANGE_CONFIG = {
  "showTitle": true,
  "title": "Location wise change",
  "optionSelection": true,
  "xAxisTargetKey": "location_wise_change.location",
  "xAxisValueKey": "value",
  "yAxisTargetKey": "location_wise_change.metric_diff",
  "yAxisValueKey": "value",
  "yAxisType": "percentage",
  "tooltipTargetKey": "location_wise_change.client_wise_changes",
  "tooltipValueKey": "value",
  "showDataLabels": true,
  "filters": [
    {
      "name": "metric",
      "isTrigger": true,
      "updateKey": "location_wise_change.location_wise_changes",
      "optionIdKey": "key",
      "optionValueKey": "display",
      "options": [
        {
          "display": "% changes in job postings",
          "key": "job-postings"
        },
        {
          "display": "% changes in average salary",
          "key": "avg-salary"
        }
      ]
    },
    {
      "name": "competitor",
      "isTrigger": true,
      "getOptionsFromFilters": true,
      "optionsTargetKey": "competitors",
      "updateKey": "location_wise_change.client_name",
      "optionIdKey": "key",
      "optionValueKey": "display",
      "defaultOption": {
        "display": "All competitors",
        "key": "-NULL"
      }
    }
  ],
  "filterTargets": [
    {
      "name": "metric",
      "target": "location_wise_change.location_wise_changes",
      "value": "value"
    },
    {
      "name": "competitors",
      "target": "location_wise_change.competitors",
      "value": "value"
    },
    {
      "name": "competitor",
      "target": "location_wise_change.client_name",
      "value": "value"
    }
  ],
  "colors": [
    "#7681E8",
    "#649EF5",
    "#59CEE0",
    "#C5E08C",
    "#9FA6B2"
  ],
  "chartHeight": 300
}

export const LOCATION_WISE_CHANGE_DATA = [
  {
    "location_wise_change.location": {
      "value": "",
      "filterable_value": "EMPTY"
    },
    "location_wise_change.metric_diff": {
      "value": null,
      "filterable_value": "NULL"
    },
    "location_wise_change.client_wise_changes": {
      "value": "{}"
    }
  }
]