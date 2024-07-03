export const SPEND_AND_IMPACT_CONFIG = {
  "showTitle": true,
  "title": "Spend & impact",
  "optionSelection": true,
  "spendTargetKey": "employer_branding_budget.total_spend",
  "spendValueKey": "value",
  "applicationsTargetKey": "conversion_impacted.total_apply_completed",
  "applicationsValueKey": "value",
  "applicationsPercentTargetKey": "application_impact_percent",
  "applicationsPercentValueKey": "value",
  "hiresTargetKey": "conversion_impacted.total_hired",
  "hiresValueKey": "value",
  "hiresPercentTargetKey": "hire_impact_percent",
  "hiresPercentValueKey": "value",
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
  "campaignUpdateFilterKey": "spend_and_impact.utm_campaign",
  "defaultOption": {
    "display": "All campaigns",
    "key": "-NULL"
  },
  "optionsListKey": "campaigns",
  "optionIdKey": "key",
  "optionValueKey": "display",
  "infoText": "These are lifetime metrics and will not be impacted by date selected in the page",
}

export const SPEND_AND_IMPACT_DATA = [
  {
    "spend_and_impact.utm_campaign": {
      "value": null,
      "filterable_value": "NULL"
    },
    "employer_branding_budget.currency": {
      "value": "$"
    },
    "employer_branding_budget.total_spend": {
      "value": 0,
      "filterable_value": "0.0"
    },
    "spend_and_impact.apply_completed": {
      "value": 251
    },
    "spend_and_impact.hired": {
      "value": 0
    },
    "conversion_impacted.total_apply_completed": {
      "value": 250,
      "filterable_value": "250.0"
    },
    "conversion_impacted.total_hired": {
      "value": 0,
      "filterable_value": "0.0"
    },
    "application_impact_percent": {
      "rendered": "100.40%",
      "value": 1.004
    },
    "hire_impact_percent": {
      "rendered": "",
      "value": null
    }
  }
]
