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
    "dropValueKey": "rendered"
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
      "value": "CS Visit"
    },
    "conversion_funnel.value": {
      "value": 20206,
      "rendered": "20,206",
      "filterable_value": "20206.0"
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
      "value": "Job Page Visit"
    },
    "conversion_funnel.value": {
      "value": 11677,
      "rendered": "11,677",
      "filterable_value": "11677.0"
    },
    "conversion_funnel.conversion_from_previous_state": {
      "value": 0.57789765416213,
      "rendered": "57.79%"
    },
    "conversion_funnel.drop_from_prev_state": {
      "value": "42.21%",
      "filterable_value": "\"42.21%\""
    }
  },
  {
    "conversion_funnel.sortBy": {
      "value": 2
    },
    "conversion_funnel.metric": {
      "value": "Apply Started"
    },
    "conversion_funnel.value": {
      "value": 25,
      "filterable_value": "25.0"
    },
    "conversion_funnel.conversion_from_previous_state": {
      "value": 0.00214096086323542,
      "rendered": "0.21%"
    },
    "conversion_funnel.drop_from_prev_state": {
      "value": "99.79%",
      "filterable_value": "\"99.79%\""
    }
  },
  {
    "conversion_funnel.sortBy": {
      "value": 3
    },
    "conversion_funnel.metric": {
      "value": "Apply Finish"
    },
    "conversion_funnel.value": {
      "value": 0,
      "filterable_value": "0.0"
    },
    "conversion_funnel.conversion_from_previous_state": {
      "value": 0,
      "rendered": "0.00%",
      "filterable_value": "0.0"
    },
    "conversion_funnel.drop_from_prev_state": {
      "value": "100%",
      "filterable_value": "\"100%\""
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
      "value": 0,
      "filterable_value": "0.0"
    },
    "conversion_funnel.conversion_from_previous_state": {
      "value": null,
      "filterable_value": "NULL"
    },
    "conversion_funnel.drop_from_prev_state": {
      "value": "No Drop"
    }
  }
]