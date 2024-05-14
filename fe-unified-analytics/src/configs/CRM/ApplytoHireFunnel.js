export const APPLY_TO_HIRE_FUNNEL_CONFIG = {
  "showTitle": true,
  "title": "Apply to hire",
  "viewMore": false,
  "dataConfig": {
    "titleTargetKey": "crm_funnel_data.application_stage",
    "titleValueKey": "value",
    "statTargetKey": "crm_funnel_data.count",
    "statValueKey": "value",
    "dropTargetKey": "conversion_from_previous_stage",
    "dropValueKey": "rendered"
  },
  "viewMoreDisabled": false
}

export const APPLY_TO_HIRE_FUNNEL_DATA = [
  {
      "crm_funnel_data.application_stage": {
          "value": "Application"
      },
      "crm_funnel_data.sort_by": {
          "value": 1
      },
      "crm_funnel_data.count": {
          "value": 16393,
          "rendered": "16,393"
      },
      "conversion_from_previous_stage": {
          "value": null,
          "rendered": "null"
      }
  },
  {
      "crm_funnel_data.application_stage": {
          "value": "Shortlisted"
      },
      "crm_funnel_data.sort_by": {
          "value": 2
      },
      "crm_funnel_data.count": {
          "value": 2627,
          "rendered": "2,627"
      },
      "conversion_from_previous_stage": {
          "value": 0.8397486732141768,
          "rendered": "83.97%"
      }
  },
  {
      "crm_funnel_data.application_stage": {
          "value": "Call screened"
      },
      "crm_funnel_data.sort_by": {
          "value": 3
      },
      "crm_funnel_data.count": {
          "value": 487
      },
      "conversion_from_previous_stage": {
          "value": 0.8146174343357442,
          "rendered": "81.46%"
      }
  },
  {
      "crm_funnel_data.application_stage": {
          "value": "Hires"
      },
      "crm_funnel_data.sort_by": {
          "value": 4
      },
      "crm_funnel_data.count": {
          "value": 301
      },
      "conversion_from_previous_stage": {
          "value": 0.38193018480492813,
          "rendered": "38.19%"
      }
  }
]
