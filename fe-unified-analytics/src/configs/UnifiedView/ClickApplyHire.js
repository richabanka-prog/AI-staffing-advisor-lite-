export const CLICK_APPLY_HIRE_CONFIG = {
  labelTargetKey: "click_apply_hire.conversion_type",
  labelValueKey: "value",
  dataMap: [
    {
      name: "Programmatic",
      dataTargetKey: "click_apply_hire.programmatic_conversion",
      dataValueKey: "value",
    },
    {
      name: "Organic",
      dataTargetKey: "click_apply_hire.organic_conversion",
      dataValueKey: "value",
    },
    {
      name: "CRM",
      dataTargetKey: "click_apply_hire.crm_conversion",
      dataValueKey: "value",
    },
    {
      name: "ATS",
      dataTargetKey: "click_apply_hire.ats_conversion",
      dataValueKey: "value",
    }
  ],
  colors: ["#6E78D9", "#649EF5"]
}

export const CLICK_APPLY_HIRE_DATA = [
  {
    "click_apply_hire.conversion_type": {
      "value": "Click"
    },
    "click_apply_hire.programmatic_conversion": {
      "value": 9215,
      "rendered": "9,215"
    },
    "click_apply_hire.organic_conversion": {
      "value": 0
    },
    "click_apply_hire.crm_conversion": {
      "value": 3728,
      "rendered": "3,728"
    },
    "click_apply_hire.ats_conversion": {
      "value": 1200
    }
  },
  {
    "click_apply_hire.conversion_type": {
      "value": "APPLY"
    },
    "click_apply_hire.programmatic_conversion": {
      "value": 2449,
      "rendered": "2,449"
    },
    "click_apply_hire.organic_conversion": {
      "value": 9404,
      "rendered": "9,404"
    },
    "click_apply_hire.crm_conversion": {
      "value": 1250,
      "rendered": "1,250"
    },
    "click_apply_hire.ats_conversion": {
      "value": 3000
    }
  },
  {
    "click_apply_hire.conversion_type": {
      "value": "Hire"
    },
    "click_apply_hire.programmatic_conversion": {
      "value": 102
    },
    "click_apply_hire.organic_conversion": {
      "value": 159
    },
    "click_apply_hire.crm_conversion": {
      "value": 494
    },
    "click_apply_hire.ats_conversion": {
      "value": 10
    }
  }
]