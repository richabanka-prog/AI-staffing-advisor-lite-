export const CONVERSION_FUNNEL_CONFIG = {
  "showTitle": true,
  "title": "Conversion funnel",
  "viewMore": false,
  "optionSelection": true,
  "dataConfig": {
    "titleTargetKey": "conversion_funnel.metric",
    "titleValueKey": "value",
    "statTargetKey": "conversion_funnel.value",
    "statValueKey": "value",
    "dropTargetKey": "conversion_funnel.drop_from_prev_state",
    "dropValueKey": "value"
  },
  "filterTargets": [
    {
      "name": "options",
      "target": "conversion_funnel.sources",
      "value": "value"
    },
    {
      "name": "selection",
      "target": "conversion_funnel.utm_source",
      "value": "value"
    }
  ],
  "filterUpdateKey": "conversion_funnel.utm_source",
  "optionsListKey": "options",
  "selectionKey": "selection",
  "optionIdKey": "key",
  "optionValueKey": "display",
  "defaultOptionKey": "-NULL",
  "defaultOptionDisplay": "All sources"
}
export const CONVERSION_FUNNEL_DATA = [
  {
    "conversion_funnel.sortBy": {
      "value": 0
    },
    "conversion_funnel.metric": {
      "value": "Unique Career Site Visit"
    },
    "conversion_funnel.value": {
      "value": 23262,
      "rendered": "23,262"
    },
    "conversion_funnel.conversion_from_previous_state": {
      "value": null,
      "filterable_value": "NULL"
    },
    "conversion_funnel.drop_from_prev_state": {
      "value": null,
      "filterable_value": "NULL"
    }
  },
  {
    "conversion_funnel.sortBy": {
      "value": 1
    },
    "conversion_funnel.metric": {
      "value": "Unique Job Page Visit"
    },
    "conversion_funnel.value": {
      "value": 16053,
      "rendered": "16,053"
    },
    "conversion_funnel.conversion_from_previous_state": {
      "value": 0.690095,
      "rendered": "69.01%"
    },
    "conversion_funnel.drop_from_prev_state": {
      "value": "30.99%",
      "filterable_value": "\"30.99%\""
    }
  },
  {
    "conversion_funnel.sortBy": {
      "value": 2
    },
    "conversion_funnel.metric": {
      "value": "Unique Visitors Started Apply"
    },
    "conversion_funnel.value": {
      "value": 6926,
      "rendered": "6,926"
    },
    "conversion_funnel.conversion_from_previous_state": {
      "value": 0.431446,
      "rendered": "43.14%"
    },
    "conversion_funnel.drop_from_prev_state": {
      "value": "56.86%",
      "filterable_value": "\"56.86%\""
    }
  },
  {
    "conversion_funnel.sortBy": {
      "value": 3
    },
    "conversion_funnel.metric": {
      "value": "Unique Visitors Finished Apply"
    },
    "conversion_funnel.value": {
      "value": 5030,
      "rendered": "5,030"
    },
    "conversion_funnel.conversion_from_previous_state": {
      "value": 0.726249,
      "rendered": "72.62%"
    },
    "conversion_funnel.drop_from_prev_state": {
      "value": "27.38%",
      "filterable_value": "\"27.38%\""
    }
  },
  {
    "conversion_funnel.sortBy": {
      "value": 4
    },
    "conversion_funnel.metric": {
      "value": "Hired"
    },
    "conversion_funnel.value": {
      "value": 0
    },
    "conversion_funnel.conversion_from_previous_state": {
      "value": 0,
      "rendered": "0.00%"
    },
    "conversion_funnel.drop_from_prev_state": {
      "value": "100.00%",
      "filterable_value": "\"100.00%\""
    }
  }
]