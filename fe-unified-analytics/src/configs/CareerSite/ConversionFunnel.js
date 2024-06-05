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
      "target": "career_site_events.sources",
      "value": "value"
    },
    {
      "name": "selection",
      "target": "career_site_events.utm_source",
      "value": "value"
    }
  ],
  "filterUpdateKey": "career_site_events.utm_source",
  "optionsListKey": "sources",
  "selectionKey": "source",
  "optionIdKey": "key",
  "optionValueKey": "display",
  "defaultOptionKey": "",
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
      "value": 44446,
      "rendered": "44,446",
      "filterable_value": "44446.0"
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
      "value": 29412,
      "rendered": "29,412",
      "filterable_value": "29412.0"
    },
    "conversion_funnel.conversion_from_previous_state": {
      "value": 0.6617468388606399,
      "rendered": "66.17%"
    },
    "conversion_funnel.drop_from_prev_state": {
      "value": "33.83%",
      "filterable_value": "\"33.83%\""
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
      "value": 1282,
      "rendered": "1,282",
      "filterable_value": "1282.0"
    },
    "conversion_funnel.conversion_from_previous_state": {
      "value": 0.04358765129878961,
      "rendered": "4.36%"
    },
    "conversion_funnel.drop_from_prev_state": {
      "value": "95.64%",
      "filterable_value": "\"95.64%\""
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
      "value": 1,
      "filterable_value": "1.0"
    },
    "conversion_funnel.conversion_from_previous_state": {
      "value": 0.00078003120124805,
      "rendered": "0.08%"
    },
    "conversion_funnel.drop_from_prev_state": {
      "value": "99.92%",
      "filterable_value": "\"99.92%\""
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
      "value": 0,
      "rendered": "0.00%",
      "filterable_value": "0.0"
    },
    "conversion_funnel.drop_from_prev_state": {
      "value": "100%",
      "filterable_value": "\"100%\""
    }
  }
]
