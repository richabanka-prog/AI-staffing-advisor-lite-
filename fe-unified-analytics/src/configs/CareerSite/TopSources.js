export const TOP_SOURCES_CONFIG = {
  "showTitle": true,
  "title": "Top sources",
  "screenName": "Career site",
  "optionSelection": true,
  "colors": [
    "#7681E8",
    "#649EF5",
    "#59CEE0",
    "#C5E08C",
    "#9FA6B2"
  ],
  "labelTargetKey": "spend_and_impact.utm_source",
  "labelValueKey": "value",
  "valueTargetKey": "spend_and_impact.apply_completed",
  "valueValueKey": "value",
  "optionIdKey": "key",
  "optionValueKey": "display",
  "isTriggerLocalFilterRequired": true,
  "parseOptionsFromFilter": true,
  "defaultOption": {
    "display": "All campaigns",
    "key": "-NULL"
  },
  "optionsListKey": "campaigns",
  "filterTargetKey1": "campaign",
  "pieChartUpdateFilter": "spend_and_impact.utm_campaign",
  "filterTargets": [
    {
      "name": "campaign",
      "target": "spend_and_impact.utm_campaign",
      "value": "value"
    },
    {
      "name": "campaigns",
      "target": "spend_and_impact.campaigns",
      "value": "value"
    }
  ],
  "infoText": "These are lifetime metrics and will not be impacted by date selected in the page",
}

export const TOP_SOURCES_DATA = [
  {
    "spend_and_impact.utm_campaign": {
      "value": null,
      "filterable_value": "NULL"
    },
    "spend_and_impact.utm_source": {
      "value": "Others"
    },
    "spend_and_impact.apply_completed": {
      "value": 250
    }
  },
  {
    "spend_and_impact.utm_campaign": {
      "value": null,
      "filterable_value": "NULL"
    },
    "spend_and_impact.utm_source": {
      "value": "google_jobs_apply",
      "filterable_value": "\"google_jobs_apply\""
    },
    "spend_and_impact.apply_completed": {
      "value": 1
    }
  }
]
