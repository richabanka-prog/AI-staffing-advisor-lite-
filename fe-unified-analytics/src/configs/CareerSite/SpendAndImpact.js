export const SPEND_AND_IMPACT_CONFIG = {
  showTitle: true,
  title: "Spend & impact",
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
      "target": "career_site_events.utm_campaign",
      "value": "value"
    },
    {
      "name": "campaigns",
      "target": "career_site_events.campaigns",
      "value": "value"
    }
  ],
  "campaignUpdateFilterKey": "career_site_events.utm_campaign",
  "defaultOption": {
    display: "All campaigns",
    key: "-NULL"
  },
  optionsListKey: "campaigns",
  optionIdKey: "key",
  optionValueKey: "display",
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
      "value": 10,
      "filterable_value": "0.0"
    },
    "spend_and_impact.apply_completed": {
      "value": 156
    },
    "spend_and_impact.hired": {
      "value": 0
    },
    "conversion_impacted.total_apply_completed": {
      "value": 158,
      "filterable_value": "158.0"
    },
    "conversion_impacted.total_hired": {
      "value": 12,
      "filterable_value": "0.0"
    },
    "application_impact_percent": {
      "value": 0.9873417721518988,
      "rendered": "98.73%"
    },
    "hire_impact_percent": {
      "value": 0.4544,
      "rendered": "null"
    }
  }
]
