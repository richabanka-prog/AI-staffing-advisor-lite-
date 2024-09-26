export const CLICK_APPLY_HIRE_CONFIG = {
  showTitle: true,
  title: "Applies vs Hires",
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
      "name": "ATS",
      "dataTargetKey": "click_apply_hire.ats_conversion",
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
      "value": "Clicks"
    },
    "click_apply_hire.programmatic_conversion": {
      "value": 16987,
      "rendered": "16,987"
    },
    "click_apply_hire.organic_conversion": {
      "value": 0
    },
    "click_apply_hire.crm_conversion": {
      "value": 204
    },
    "click_apply_hire.ats_conversion": {
      "value": 0
    }
  },
  {
    "click_apply_hire.conversion_type": {
      "value": "Applies"
    },
    "click_apply_hire.programmatic_conversion": {
      "value": 5407,
      "rendered": "5,407"
    },
    "click_apply_hire.organic_conversion": {
      "value": 19384,
      "rendered": "19,384"
    },
    "click_apply_hire.crm_conversion": {
      "value": 168
    },
    "click_apply_hire.ats_conversion": {
      "value": 0
    }
  },
  {
    "click_apply_hire.conversion_type": {
      "value": "Hires"
    },
    "click_apply_hire.programmatic_conversion": {
      "value": 151
    },
    "click_apply_hire.organic_conversion": {
      "value": 509
    },
    "click_apply_hire.crm_conversion": {
      "value": 234
    },
    "click_apply_hire.ats_conversion": {
      "value": 0
    }
  }
]