export const BREAKDOWN_BY_CAMPAIGN_CONFIG = {
  "title": "Breakdown by campaign",
  "showTitle": true,
  "optionSelection": true,
  "dateTargetKey": "career_site_events.event_date",
  "dateValueKey": "value",
  "sourceTargetKey": "career_site_events.utm_source",
  "sourceValueKey": "value",
  "sourceCountTargetKey": "career_site_events.total_event_count",
  "sourceCountValueKey": "value",
  "userCountTargetKey": "career_site_events.visitors_by_campaign",
  "userCountValueKey": "value",
  "prevCurrentTargetKey": "career_site_events.prev_current",
  "prevCurrentValueKey": "value",
  "campaignUpdateFilterKey": "career_site_events.utm_campaign",
  "visitorsUpdateFilterKey": "career_site_events.visitors_by_campaign_param",
  "filterTargets": [
    {
      "name": "campaign",
      "target": "career_site_events.utm_campaign",
      "value": "value"
    },
    {
      "name": "visitors",
      "target": "career_site_events.visitors_by_campaign_param",
      "value": "value"
    },
    {
      "name": "campaigns",
      "target": "career_site_events.campaigns",
      "value": "value"
    }
  ],
  "trafficOptions": [
    {
      "key": "unique^_visitors",
      "display": "Unique visitors"
    },
    {
      "key": "total^_visitors",
      "display": "Total visitors"
    },
    {
      "key": "new^_visitors",
      "display": "New visitors"
    },
    {
      "key": "returning^_visitors",
      "display": "Returning visitors"
    }
  ],
  "widgetConfigs": {
    "traffic": {
      "showTitle": false,
      "optionSelection": false,
      "singleRecord": true,
      "recordPosition": "first",
      "statTargetKey": "career_site_events.all_visitors",
      "statValueKey": "value",
      "diffTargetKey": "career_site_events.visitors_diff",
      "diffValueKey": "value",
      "yAxisTargetKey": "career_site_events.visitors_by_campaign",
      "yAxisValueKey": "value",
      "xAxisTargetKey": "career_site_events.event_date",
      "xAxisValueKey": "value",
      "lineChartColor": "#5C6BC0",
      "descriptionSuffix": " from previous period",
      "iconHeight": 24,
      "iconWidth": 24,
      "isDiffIconRequired": true,
      "descriptionDefaultText": "No change from previous period"
    },
    "spendAndImpact": {
      "showTitle": false,
      "optionSelection": false,
      "spendTargetKey": "employer_branding_budget.total_value",
      "spendValueKey": "value",
      "applicationsTargetKey": "engagement_conversion_events.completed_applications",
      "applicationsValueKey": "value",
      "applicationsPercentTargetKey": "application_impact_percent",
      "applicationsPercentValueKey": "value",
      "hiresTargetKey": "engagement_conversion_events.hires_impacted",
      "hiresValueKey": "value",
      "hiresPercentTargetKey": "hire_impact_percent",
      "hiresPercentValueKey": "value"
    },
    "topSources": {
      "showTitle": false,
      "optionSelection": false,
      "labelTargetKey": "career_site_events.utm_source",
      "labelValueKey": "value",
      "valueTargetKey": "career_site_events.total_event_count",
      "valueValueKey": "value",
      "colors": [
        "#525DC2",
        "#649EF5",
        "#59CEE0",
        "#ED8C8C",
        "#A7A7A7"
      ]
    }
  }
}

export const BREAKDOWN_BY_CAMPAIGN_DATA = [
  {
    "career_site_events.prev_current": {
      "value": "Current"
    },
    "career_site_events.event_date": {
      "value": "2024-05-31"
    },
    "employer_branding_budget.currency": {
      "value": "$"
    },
    "career_site_events.utm_source": {
      "value": "Others"
    },
    "career_site_events.visitors_by_campaign": {
      "value": 52,
      "filterable_value": "52.0"
    },
    "engagement_conversion_events.completed_applications": {
      "value": 441,
      "filterable_value": "441.0"
    },
    "engagement_conversion_events.hires_impacted": {
      "value": 0,
      "filterable_value": "0.0"
    },
    "employer_branding_budget.total_value": {
      "value": 0,
      "filterable_value": "0.0"
    },
    "career_site_events.total_event_count": {
      "value": 277
    },
    "conversion_impact.total_completed_hires": {
      "value": 0,
      "filterable_value": "0.0"
    },
    "conversion_impact.completed_hires": {
      "value": 0,
      "filterable_value": "0.0"
    },
    "conversion_impact.total_completed_applications": {
      "value": 441,
      "filterable_value": "441.0"
    },
    "conversion_impact.completed_applications": {
      "value": 441,
      "filterable_value": "441.0"
    },
    "application_impact_percent": {
      "rendered": "100%",
      "value": 1
    },
    "hire_impact_percent": {
      "rendered": "",
      "value": null
    }
  },
  {
    "career_site_events.prev_current": {
      "value": "Current"
    },
    "career_site_events.event_date": {
      "value": "2024-05-31"
    },
    "employer_branding_budget.currency": {
      "value": "$"
    },
    "career_site_events.utm_source": {
      "value": "QR"
    },
    "career_site_events.visitors_by_campaign": {
      "value": 2,
      "filterable_value": "2.0"
    },
    "engagement_conversion_events.completed_applications": {
      "value": 3,
      "filterable_value": "3.0"
    },
    "engagement_conversion_events.hires_impacted": {
      "value": 0,
      "filterable_value": "0.0"
    },
    "employer_branding_budget.total_value": {
      "value": 0,
      "filterable_value": "0.0"
    },
    "career_site_events.total_event_count": {
      "value": 3
    },
    "conversion_impact.total_completed_hires": {
      "value": 0,
      "filterable_value": "0.0"
    },
    "conversion_impact.completed_hires": {
      "value": 0,
      "filterable_value": "0.0"
    },
    "conversion_impact.total_completed_applications": {
      "value": 3,
      "filterable_value": "3.0"
    },
    "conversion_impact.completed_applications": {
      "value": 3,
      "filterable_value": "3.0"
    },
    "application_impact_percent": {
      "rendered": "100%",
      "value": 1
    },
    "hire_impact_percent": {
      "rendered": "",
      "value": null
    }
  },
  {
    "career_site_events.prev_current": {
      "value": "Current"
    },
    "career_site_events.event_date": {
      "value": "2024-05-30"
    },
    "employer_branding_budget.currency": {
      "value": "$"
    },
    "career_site_events.utm_source": {
      "value": "Others"
    },
    "career_site_events.visitors_by_campaign": {
      "value": 62,
      "filterable_value": "62.0"
    },
    "engagement_conversion_events.completed_applications": {
      "value": 320,
      "filterable_value": "320.0"
    },
    "engagement_conversion_events.hires_impacted": {
      "value": 0,
      "filterable_value": "0.0"
    },
    "employer_branding_budget.total_value": {
      "value": 0,
      "filterable_value": "0.0"
    },
    "career_site_events.total_event_count": {
      "value": 473
    },
    "conversion_impact.total_completed_hires": {
      "value": 0,
      "filterable_value": "0.0"
    },
    "conversion_impact.completed_hires": {
      "value": 0,
      "filterable_value": "0.0"
    },
    "conversion_impact.total_completed_applications": {
      "value": 320,
      "filterable_value": "320.0"
    },
    "conversion_impact.completed_applications": {
      "value": 320,
      "filterable_value": "320.0"
    },
    "application_impact_percent": {
      "rendered": "100%",
      "value": 1
    },
    "hire_impact_percent": {
      "rendered": "",
      "value": null
    }
  },
  {
    "career_site_events.prev_current": {
      "value": "Current"
    },
    "career_site_events.event_date": {
      "value": "2024-05-29"
    },
    "employer_branding_budget.currency": {
      "value": "$"
    },
    "career_site_events.utm_source": {
      "value": "Others"
    },
    "career_site_events.visitors_by_campaign": {
      "value": 93,
      "filterable_value": "93.0"
    },
    "engagement_conversion_events.completed_applications": {
      "value": 176,
      "filterable_value": "176.0"
    },
    "engagement_conversion_events.hires_impacted": {
      "value": 0,
      "filterable_value": "0.0"
    },
    "employer_branding_budget.total_value": {
      "value": 0,
      "filterable_value": "0.0"
    },
    "career_site_events.total_event_count": {
      "value": 504
    },
    "conversion_impact.total_completed_hires": {
      "value": 0,
      "filterable_value": "0.0"
    },
    "conversion_impact.completed_hires": {
      "value": 0,
      "filterable_value": "0.0"
    },
    "conversion_impact.total_completed_applications": {
      "value": 176,
      "filterable_value": "176.0"
    },
    "conversion_impact.completed_applications": {
      "value": 176,
      "filterable_value": "176.0"
    },
    "application_impact_percent": {
      "rendered": "100%",
      "value": 1
    },
    "hire_impact_percent": {
      "rendered": "",
      "value": null
    }
  },
  {
    "career_site_events.prev_current": {
      "value": "Current"
    },
    "career_site_events.event_date": {
      "value": "2024-05-28"
    },
    "employer_branding_budget.currency": {
      "value": "$"
    },
    "career_site_events.utm_source": {
      "value": "Others"
    },
    "career_site_events.visitors_by_campaign": {
      "value": 34,
      "filterable_value": "34.0"
    },
    "engagement_conversion_events.completed_applications": {
      "value": 200,
      "filterable_value": "200.0"
    },
    "engagement_conversion_events.hires_impacted": {
      "value": 0,
      "filterable_value": "0.0"
    },
    "employer_branding_budget.total_value": {
      "value": 0,
      "filterable_value": "0.0"
    },
    "career_site_events.total_event_count": {
      "value": 216
    },
    "conversion_impact.total_completed_hires": {
      "value": 0,
      "filterable_value": "0.0"
    },
    "conversion_impact.completed_hires": {
      "value": 0,
      "filterable_value": "0.0"
    },
    "conversion_impact.total_completed_applications": {
      "value": 200,
      "filterable_value": "200.0"
    },
    "conversion_impact.completed_applications": {
      "value": 200,
      "filterable_value": "200.0"
    },
    "application_impact_percent": {
      "rendered": "100%",
      "value": 1
    },
    "hire_impact_percent": {
      "rendered": "",
      "value": null
    }
  },
  {
    "career_site_events.prev_current": {
      "value": "Current"
    },
    "career_site_events.event_date": {
      "value": "2024-05-27"
    },
    "employer_branding_budget.currency": {
      "value": "$"
    },
    "career_site_events.utm_source": {
      "value": "Others"
    },
    "career_site_events.visitors_by_campaign": {
      "value": 1,
      "filterable_value": "1.0"
    },
    "engagement_conversion_events.completed_applications": {
      "value": 0,
      "filterable_value": "0.0"
    },
    "engagement_conversion_events.hires_impacted": {
      "value": 0,
      "filterable_value": "0.0"
    },
    "employer_branding_budget.total_value": {
      "value": 0,
      "filterable_value": "0.0"
    },
    "career_site_events.total_event_count": {
      "value": 14
    },
    "conversion_impact.total_completed_hires": {
      "value": 0,
      "filterable_value": "0.0"
    },
    "conversion_impact.completed_hires": {
      "value": 0,
      "filterable_value": "0.0"
    },
    "conversion_impact.total_completed_applications": {
      "value": 0,
      "filterable_value": "0.0"
    },
    "conversion_impact.completed_applications": {
      "value": 0,
      "filterable_value": "0.0"
    },
    "application_impact_percent": {
      "rendered": "",
      "value": null
    },
    "hire_impact_percent": {
      "rendered": "",
      "value": null
    }
  },
  {
    "career_site_events.prev_current": {
      "value": "Current"
    },
    "career_site_events.event_date": {
      "value": "2024-05-22"
    },
    "employer_branding_budget.currency": {
      "value": "$"
    },
    "career_site_events.utm_source": {
      "value": "Others"
    },
    "career_site_events.visitors_by_campaign": {
      "value": 13,
      "filterable_value": "13.0"
    },
    "engagement_conversion_events.completed_applications": {
      "value": 18,
      "filterable_value": "18.0"
    },
    "engagement_conversion_events.hires_impacted": {
      "value": 0,
      "filterable_value": "0.0"
    },
    "employer_branding_budget.total_value": {
      "value": 0,
      "filterable_value": "0.0"
    },
    "career_site_events.total_event_count": {
      "value": 93
    },
    "conversion_impact.total_completed_hires": {
      "value": 0,
      "filterable_value": "0.0"
    },
    "conversion_impact.completed_hires": {
      "value": 0,
      "filterable_value": "0.0"
    },
    "conversion_impact.total_completed_applications": {
      "value": 18,
      "filterable_value": "18.0"
    },
    "conversion_impact.completed_applications": {
      "value": 18,
      "filterable_value": "18.0"
    },
    "application_impact_percent": {
      "rendered": "100%",
      "value": 1
    },
    "hire_impact_percent": {
      "rendered": "",
      "value": null
    }
  },
  {
    "career_site_events.prev_current": {
      "value": "Current"
    },
    "career_site_events.event_date": {
      "value": "2024-05-21"
    },
    "employer_branding_budget.currency": {
      "value": "$"
    },
    "career_site_events.utm_source": {
      "value": "Others"
    },
    "career_site_events.visitors_by_campaign": {
      "value": 38,
      "filterable_value": "38.0"
    },
    "engagement_conversion_events.completed_applications": {
      "value": 303,
      "filterable_value": "303.0"
    },
    "engagement_conversion_events.hires_impacted": {
      "value": 0,
      "filterable_value": "0.0"
    },
    "employer_branding_budget.total_value": {
      "value": 0,
      "filterable_value": "0.0"
    },
    "career_site_events.total_event_count": {
      "value": 312
    },
    "conversion_impact.total_completed_hires": {
      "value": 0,
      "filterable_value": "0.0"
    },
    "conversion_impact.completed_hires": {
      "value": 0,
      "filterable_value": "0.0"
    },
    "conversion_impact.total_completed_applications": {
      "value": 303,
      "filterable_value": "303.0"
    },
    "conversion_impact.completed_applications": {
      "value": 303,
      "filterable_value": "303.0"
    },
    "application_impact_percent": {
      "rendered": "100%",
      "value": 1
    },
    "hire_impact_percent": {
      "rendered": "",
      "value": null
    }
  },
  {
    "career_site_events.prev_current": {
      "value": "Current"
    },
    "career_site_events.event_date": {
      "value": "2024-05-20"
    },
    "employer_branding_budget.currency": {
      "value": "$"
    },
    "career_site_events.utm_source": {
      "value": "Others"
    },
    "career_site_events.visitors_by_campaign": {
      "value": 28,
      "filterable_value": "28.0"
    },
    "engagement_conversion_events.completed_applications": {
      "value": 65,
      "filterable_value": "65.0"
    },
    "engagement_conversion_events.hires_impacted": {
      "value": 0,
      "filterable_value": "0.0"
    },
    "employer_branding_budget.total_value": {
      "value": 0,
      "filterable_value": "0.0"
    },
    "career_site_events.total_event_count": {
      "value": 199
    },
    "conversion_impact.total_completed_hires": {
      "value": 0,
      "filterable_value": "0.0"
    },
    "conversion_impact.completed_hires": {
      "value": 0,
      "filterable_value": "0.0"
    },
    "conversion_impact.total_completed_applications": {
      "value": 65,
      "filterable_value": "65.0"
    },
    "conversion_impact.completed_applications": {
      "value": 65,
      "filterable_value": "65.0"
    },
    "application_impact_percent": {
      "rendered": "100%",
      "value": 1
    },
    "hire_impact_percent": {
      "rendered": "",
      "value": null
    }
  },
  {
    "career_site_events.prev_current": {
      "value": "Current"
    },
    "career_site_events.event_date": {
      "value": "2024-05-19"
    },
    "employer_branding_budget.currency": {
      "value": "$"
    },
    "career_site_events.utm_source": {
      "value": "Others"
    },
    "career_site_events.visitors_by_campaign": {
      "value": 18,
      "filterable_value": "18.0"
    },
    "engagement_conversion_events.completed_applications": {
      "value": 77,
      "filterable_value": "77.0"
    },
    "engagement_conversion_events.hires_impacted": {
      "value": 0,
      "filterable_value": "0.0"
    },
    "employer_branding_budget.total_value": {
      "value": 0,
      "filterable_value": "0.0"
    },
    "career_site_events.total_event_count": {
      "value": 156
    },
    "conversion_impact.total_completed_hires": {
      "value": 0,
      "filterable_value": "0.0"
    },
    "conversion_impact.completed_hires": {
      "value": 0,
      "filterable_value": "0.0"
    },
    "conversion_impact.total_completed_applications": {
      "value": 77,
      "filterable_value": "77.0"
    },
    "conversion_impact.completed_applications": {
      "value": 77,
      "filterable_value": "77.0"
    },
    "application_impact_percent": {
      "rendered": "100%",
      "value": 1
    },
    "hire_impact_percent": {
      "rendered": "",
      "value": null
    }
  },
  {
    "career_site_events.prev_current": {
      "value": "Current"
    },
    "career_site_events.event_date": {
      "value": "2024-05-18"
    },
    "employer_branding_budget.currency": {
      "value": "$"
    },
    "career_site_events.utm_source": {
      "value": "Others"
    },
    "career_site_events.visitors_by_campaign": {
      "value": 27,
      "filterable_value": "27.0"
    },
    "engagement_conversion_events.completed_applications": {
      "value": 55,
      "filterable_value": "55.0"
    },
    "engagement_conversion_events.hires_impacted": {
      "value": 0,
      "filterable_value": "0.0"
    },
    "employer_branding_budget.total_value": {
      "value": 0,
      "filterable_value": "0.0"
    },
    "career_site_events.total_event_count": {
      "value": 183
    },
    "conversion_impact.total_completed_hires": {
      "value": 0,
      "filterable_value": "0.0"
    },
    "conversion_impact.completed_hires": {
      "value": 0,
      "filterable_value": "0.0"
    },
    "conversion_impact.total_completed_applications": {
      "value": 55,
      "filterable_value": "55.0"
    },
    "conversion_impact.completed_applications": {
      "value": 55,
      "filterable_value": "55.0"
    },
    "application_impact_percent": {
      "rendered": "100%",
      "value": 1
    },
    "hire_impact_percent": {
      "rendered": "",
      "value": null
    }
  },
  {
    "career_site_events.prev_current": {
      "value": "Current"
    },
    "career_site_events.event_date": {
      "value": "2024-05-17"
    },
    "employer_branding_budget.currency": {
      "value": "$"
    },
    "career_site_events.utm_source": {
      "value": "Others"
    },
    "career_site_events.visitors_by_campaign": {
      "value": 39,
      "filterable_value": "39.0"
    },
    "engagement_conversion_events.completed_applications": {
      "value": 300,
      "filterable_value": "300.0"
    },
    "engagement_conversion_events.hires_impacted": {
      "value": 0,
      "filterable_value": "0.0"
    },
    "employer_branding_budget.total_value": {
      "value": 0,
      "filterable_value": "0.0"
    },
    "career_site_events.total_event_count": {
      "value": 295
    },
    "conversion_impact.total_completed_hires": {
      "value": 0,
      "filterable_value": "0.0"
    },
    "conversion_impact.completed_hires": {
      "value": 0,
      "filterable_value": "0.0"
    },
    "conversion_impact.total_completed_applications": {
      "value": 300,
      "filterable_value": "300.0"
    },
    "conversion_impact.completed_applications": {
      "value": 300,
      "filterable_value": "300.0"
    },
    "application_impact_percent": {
      "rendered": "100%",
      "value": 1
    },
    "hire_impact_percent": {
      "rendered": "",
      "value": null
    }
  },
  {
    "career_site_events.prev_current": {
      "value": "Current"
    },
    "career_site_events.event_date": {
      "value": "2024-05-16"
    },
    "employer_branding_budget.currency": {
      "value": "$"
    },
    "career_site_events.utm_source": {
      "value": "Others"
    },
    "career_site_events.visitors_by_campaign": {
      "value": 36,
      "filterable_value": "36.0"
    },
    "engagement_conversion_events.completed_applications": {
      "value": 133,
      "filterable_value": "133.0"
    },
    "engagement_conversion_events.hires_impacted": {
      "value": 0,
      "filterable_value": "0.0"
    },
    "employer_branding_budget.total_value": {
      "value": 0,
      "filterable_value": "0.0"
    },
    "career_site_events.total_event_count": {
      "value": 186
    },
    "conversion_impact.total_completed_hires": {
      "value": 0,
      "filterable_value": "0.0"
    },
    "conversion_impact.completed_hires": {
      "value": 0,
      "filterable_value": "0.0"
    },
    "conversion_impact.total_completed_applications": {
      "value": 133,
      "filterable_value": "133.0"
    },
    "conversion_impact.completed_applications": {
      "value": 133,
      "filterable_value": "133.0"
    },
    "application_impact_percent": {
      "rendered": "100%",
      "value": 1
    },
    "hire_impact_percent": {
      "rendered": "",
      "value": null
    }
  },
  {
    "career_site_events.prev_current": {
      "value": "Current"
    },
    "career_site_events.event_date": {
      "value": "2024-05-15"
    },
    "employer_branding_budget.currency": {
      "value": "$"
    },
    "career_site_events.utm_source": {
      "value": "Others"
    },
    "career_site_events.visitors_by_campaign": {
      "value": 54,
      "filterable_value": "54.0"
    },
    "engagement_conversion_events.completed_applications": {
      "value": 162,
      "filterable_value": "162.0"
    },
    "engagement_conversion_events.hires_impacted": {
      "value": 0,
      "filterable_value": "0.0"
    },
    "employer_branding_budget.total_value": {
      "value": 0,
      "filterable_value": "0.0"
    },
    "career_site_events.total_event_count": {
      "value": 307
    },
    "conversion_impact.total_completed_hires": {
      "value": 0,
      "filterable_value": "0.0"
    },
    "conversion_impact.completed_hires": {
      "value": 0,
      "filterable_value": "0.0"
    },
    "conversion_impact.total_completed_applications": {
      "value": 162,
      "filterable_value": "162.0"
    },
    "conversion_impact.completed_applications": {
      "value": 162,
      "filterable_value": "162.0"
    },
    "application_impact_percent": {
      "rendered": "100%",
      "value": 1
    },
    "hire_impact_percent": {
      "rendered": "",
      "value": null
    }
  },
  {
    "career_site_events.prev_current": {
      "value": "Current"
    },
    "career_site_events.event_date": {
      "value": "2024-05-14"
    },
    "employer_branding_budget.currency": {
      "value": "$"
    },
    "career_site_events.utm_source": {
      "value": "Others"
    },
    "career_site_events.visitors_by_campaign": {
      "value": 68,
      "filterable_value": "68.0"
    },
    "engagement_conversion_events.completed_applications": {
      "value": 258,
      "filterable_value": "258.0"
    },
    "engagement_conversion_events.hires_impacted": {
      "value": 0,
      "filterable_value": "0.0"
    },
    "employer_branding_budget.total_value": {
      "value": 0,
      "filterable_value": "0.0"
    },
    "career_site_events.total_event_count": {
      "value": 446
    },
    "conversion_impact.total_completed_hires": {
      "value": 0,
      "filterable_value": "0.0"
    },
    "conversion_impact.completed_hires": {
      "value": 0,
      "filterable_value": "0.0"
    },
    "conversion_impact.total_completed_applications": {
      "value": 258,
      "filterable_value": "258.0"
    },
    "conversion_impact.completed_applications": {
      "value": 258,
      "filterable_value": "258.0"
    },
    "application_impact_percent": {
      "rendered": "100%",
      "value": 1
    },
    "hire_impact_percent": {
      "rendered": "",
      "value": null
    }
  },
  {
    "career_site_events.prev_current": {
      "value": "Current"
    },
    "career_site_events.event_date": {
      "value": "2024-05-13"
    },
    "employer_branding_budget.currency": {
      "value": "$"
    },
    "career_site_events.utm_source": {
      "value": "Others"
    },
    "career_site_events.visitors_by_campaign": {
      "value": 51,
      "filterable_value": "51.0"
    },
    "engagement_conversion_events.completed_applications": {
      "value": 166,
      "filterable_value": "166.0"
    },
    "engagement_conversion_events.hires_impacted": {
      "value": 0,
      "filterable_value": "0.0"
    },
    "employer_branding_budget.total_value": {
      "value": 0,
      "filterable_value": "0.0"
    },
    "career_site_events.total_event_count": {
      "value": 338
    },
    "conversion_impact.total_completed_hires": {
      "value": 0,
      "filterable_value": "0.0"
    },
    "conversion_impact.completed_hires": {
      "value": 0,
      "filterable_value": "0.0"
    },
    "conversion_impact.total_completed_applications": {
      "value": 166,
      "filterable_value": "166.0"
    },
    "conversion_impact.completed_applications": {
      "value": 166,
      "filterable_value": "166.0"
    },
    "application_impact_percent": {
      "rendered": "100%",
      "value": 1
    },
    "hire_impact_percent": {
      "rendered": "",
      "value": null
    }
  }
]