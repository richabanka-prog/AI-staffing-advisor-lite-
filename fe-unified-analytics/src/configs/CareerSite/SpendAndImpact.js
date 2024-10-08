export const SPEND_AND_IMPACT_CONFIG = {
  "showTitle": true,
  "title": "Spend & impact",
  "optionSelection": true,
  "spendTargetKey": "employer_branding_budget.total_spend",
  "spendValueKey": "value",
  "applicationsTargetKey": "spend_and_impact.apply_completed",
  "applicationsValueKey": "value",
  "hiresTargetKey": "spend_and_impact.hired",
  "hiresValueKey": "value",
  "campaignTargetKey": "spend_and_impact.utm_campaign",
  "campaignValueKey": "value",
  "filterTargets": [
    {
      "name": "campaigns",
      "target": "spend_and_impact.campaigns",
      "value": "value"
    }
  ],
  "defaultOption": {
    "display": "All campaigns",
    "key": "-NULL"
  },
  "optionsListKey": "campaigns",
  "optionIdKey": "key",
  "optionValueKey": "display",
  "infoText": "These are lifetime metrics and will not be impacted by date selected in the page"
}

export const SPEND_AND_IMPACT_DATA = [
  {
    "spend_and_impact.utm_campaign": {
      "value": "google_jobs_apply",
      "filterable_value": "\"google_jobs_apply\""
    },
    "employer_branding_budget.currency": {
      "value": "$"
    },
    "employer_branding_budget.total_spend": {
      "value": 100,
      "filterable_value": "0.0"
    },
    "spend_and_impact.apply_completed": {
      "value": 1000
    },
    "spend_and_impact.hired": {
      "value": 99
    },
    "conversion_impacted.total_apply_completed": {
      "value": 15614,
      "rendered": "15,614",
      "filterable_value": "15614.0"
    },
    "conversion_impacted.total_hired": {
      "value": 0,
      "filterable_value": "0.0"
    },
    "application_impact_percent": {
      "rendered": "0.01%",
      "value": 0.0000640450877417702
    },
    "hire_impact_percent": {
      "rendered": "",
      "value": null
    }
  },
  {
    "spend_and_impact.utm_campaign": {
      "value": "Others"
    },
    "employer_branding_budget.currency": {
      "value": "$"
    },
    "employer_branding_budget.total_spend": {
      "value": 1000,
      "filterable_value": "0.0"
    },
    "spend_and_impact.apply_completed": {
      "value": 16691,
      "rendered": "16,691"
    },
    "spend_and_impact.hired": {
      "value": 1234
    },
    "conversion_impacted.total_apply_completed": {
      "value": 16986,
      "rendered": "16,986",
      "filterable_value": "16986.0"
    },
    "conversion_impacted.total_hired": {
      "value": 0,
      "filterable_value": "0.0"
    },
    "application_impact_percent": {
      "rendered": "98.26%",
      "value": 0.9826327563876134
    },
    "hire_impact_percent": {
      "rendered": "",
      "value": null
    }
  }
]