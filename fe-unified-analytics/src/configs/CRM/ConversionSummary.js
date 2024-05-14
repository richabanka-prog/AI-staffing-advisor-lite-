export const CONVERSION_SUMMARY_CONFIG = {
  showTitle: true,
  title: "Conversion summary",
  valueKey: "value",
  renderedKey: "rendered",
  orientation: "vertical",
  descriptionSuffix: " from previous period",
  iconHeight: 24,
  iconWidth: 24,
  labelIconMap: [
    {
      countTargetKey: "crm_funnel_grouped.outreach_to_apply",
      countValueKey: "rendered",
      descriptionTargetKey: "outreach_to_apply_diff_from_last_month",
      descriptionValueKey: "rendered",
      title: "Outreach to apply",
      icon: "CRM__outreachToApply",
    },
    {
      countTargetKey: "crm_funnel_grouped.apply_to_hire",
      countValueKey: "rendered",
      descriptionTargetKey: "apply_to_hire_diff_from_last_month",
      descriptionValueKey: "rendered",
      title: "Apply to hire",
      icon: "CRM__applyToHire",
    },
    {
      countTargetKey: "crm_funnel_grouped.apply",
      countValueKey: "rendered",
      descriptionTargetKey: "apply_diff_from_last_month",
      descriptionValueKey: "rendered",
      title: "Apply",
      icon: "CRM__apply",
    },
    {
      countTargetKey: "crm_funnel_grouped.hire",
      countValueKey: "rendered",
      descriptionTargetKey: "hire_diff_from_last_month",
      descriptionValueKey: "rendered",
      title: "Hire",
      icon: "CRM__hire",
    },
  ],
};

export const CONVERSION_SUMMARY_DATA = [
  {
      "crm_funnel_grouped.prev_current": {
          "value": "Previous"
      },
      "crm_funnel_grouped.outreach_to_apply": {
          "value": 0.99959,
          "rendered": "99.96%"
      },
      "crm_funnel_grouped.apply_to_hire": {
          "value": 0.041231,
          "rendered": "4.12%"
      },
      "crm_funnel_grouped.apply": {
          "value": 4875,
          "rendered": "4,875"
      },
      "crm_funnel_grouped.hire": {
          "value": 201
      },
      "outreach_to_apply_diff_from_last_month": {
          "value": null,
          "rendered": "null"
      },
      "apply_to_hire_diff_from_last_month": {
          "value": null,
          "rendered": "null"
      },
      "apply_diff_from_last_month": {
          "value": null,
          "rendered": "null"
      },
      "hire_diff_from_last_month": {
          "value": null,
          "rendered": "null"
      }
  },
  {
      "crm_funnel_grouped.prev_current": {
          "value": "Current"
      },
      "crm_funnel_grouped.outreach_to_apply": {
          "value": 0.997669,
          "rendered": "99.77%"
      },
      "crm_funnel_grouped.apply_to_hire": {
          "value": 0.014998,
          "rendered": "1.50%"
      },
      "crm_funnel_grouped.apply": {
          "value": 18402,
          "rendered": "18,402"
      },
      "crm_funnel_grouped.hire": {
          "value": 276
      },
      "outreach_to_apply_diff_from_last_month": {
          "value": -0.0019217879330525021,
          "rendered": "-0.19%"
      },
      "apply_to_hire_diff_from_last_month": {
          "value": -0.6362445732579856,
          "rendered": "-63.62%"
      },
      "apply_diff_from_last_month": {
          "value": 2.774769230769231,
          "rendered": "277.48%"
      },
      "hire_diff_from_last_month": {
          "value": 0.373134328358209,
          "rendered": "37.31%"
      }
  }
];
