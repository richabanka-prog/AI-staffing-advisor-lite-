export const CLICK_APPLY_HIRE_CONFIG = {
  "showTitle": true,
  "title": "Applies vs Hires",
  "labelTargetKey": "click_apply_hire.conversion_type",
  "labelValueKey": "value",
  "dataMap": [
    {
      "name": "Programmatic",
      "dataTargetKey": "click_apply_hire.programmatic_conversion",
      "dataValueKey": "value"
    },
    {
      "name": "Organic",
      "dataTargetKey": "click_apply_hire.organic_conversion",
      "dataValueKey": "value"
    },
    {
      "name": "CRM",
      "dataTargetKey": "click_apply_hire.crm_conversion",
      "dataValueKey": "value"
    },
    {
      "name": "Career Site",
      "dataTargetKey": "click_apply_hire.career_site_conversion",
      "dataValueKey": "value"
    },
    {
      "name": "Others",
      "dataTargetKey": "click_apply_hire.other_conversion",
      "dataValueKey": "value"
    }
  ],
  "colors": [
    "#6E78D9",
    "#649EF5"
  ]
}

export const CLICK_APPLY_HIRE_DATA = [
  {
    "click_apply_hire.conversion_type": {
      "value": "Applies"
    },
    "click_apply_hire.programmatic_conversion": {
      "value": 4592,
      "rendered": "4,592"
    },
    "click_apply_hire.career_site_conversion": {
      "value": 0
    },
    "click_apply_hire.organic_conversion": {
      "value": 14383,
      "rendered": "14,383"
    },
    "click_apply_hire.crm_conversion": {
      "value": 786
    },
    "click_apply_hire.other_conversion": {
      "value": 4690,
      "rendered": "4,690"
    }
  },
  {
    "click_apply_hire.conversion_type": {
      "value": "Hires"
    },
    "click_apply_hire.programmatic_conversion": {
      "value": 107
    },
    "click_apply_hire.career_site_conversion": {
      "value": 0
    },
    "click_apply_hire.organic_conversion": {
      "value": 197
    },
    "click_apply_hire.crm_conversion": {
      "value": 641
    },
    "click_apply_hire.other_conversion": {
      "value": 105
    }
  }
]