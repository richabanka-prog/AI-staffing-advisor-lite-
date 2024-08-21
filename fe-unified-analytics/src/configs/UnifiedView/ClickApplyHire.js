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
      "value": "APPLY"
    },
    "click_apply_hire.programmatic_conversion": {
      "value": 3060,
      "rendered": "3,060"
    },
    "click_apply_hire.organic_conversion": {
      "value": 8871,
      "rendered": "8,871"
    },
    "click_apply_hire.crm_conversion": {
      "value": 1026,
      "rendered": "1,026"
    },
    "click_apply_hire.ats_conversion": {
      "value": 1
    }
  },
  {
    "click_apply_hire.conversion_type": {
      "value": "Click"
    },
    "click_apply_hire.programmatic_conversion": {
      "value": 218
    },
    "click_apply_hire.organic_conversion": {
      "value": 0
    },
    "click_apply_hire.crm_conversion": {
      "value": 4149,
      "rendered": "4,149"
    },
    "click_apply_hire.ats_conversion": {
      "value": 3
    }
  },
  {
    "click_apply_hire.conversion_type": {
      "value": "Hire"
    },
    "click_apply_hire.programmatic_conversion": {
      "value": 74
    },
    "click_apply_hire.organic_conversion": {
      "value": 115
    },
    "click_apply_hire.crm_conversion": {
      "value": 452
    },
    "click_apply_hire.ats_conversion": {
      "value": 0
    }
  }
]