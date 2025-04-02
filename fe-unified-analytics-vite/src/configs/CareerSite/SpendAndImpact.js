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
      "value": "Others"
    },
    "employer_branding_budget.currency": {
      "value": "$"
    },
    "employer_branding_budget.total_spend": {
      "value": 0,
      "filterable_value": "0.0"
    },
    "spend_and_impact.apply_completed": {
      "value": 9745,
      "rendered": "9,745"
    },
    "spend_and_impact.hired": {
      "value": 0
    }
  },
  {
    "spend_and_impact.utm_campaign": {
      "value": "zalo"
    },
    "employer_branding_budget.currency": {
      "value": "$"
    },
    "employer_branding_budget.total_spend": {
      "value": 0,
      "filterable_value": "0.0"
    },
    "spend_and_impact.apply_completed": {
      "value": 0
    },
    "spend_and_impact.hired": {
      "value": 0
    }
  }
]