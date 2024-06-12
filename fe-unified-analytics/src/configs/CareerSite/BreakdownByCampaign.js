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
  "userCountTargetKey": "career_site_events.visitors",
  "userCountValueKey": "value",
  "prevCurrentTargetKey": "career_site_events.prev_current",
  "prevCurrentValueKey": "value",
  "campaignUpdateFilterKey": "career_site_events.utm_campaign",
  "visitorsUpdateFilterKey": "career_site_events.visitors_param",
  "filterTargets": [
    {
      "name": "campaign",
      "target": "career_site_events.utm_campaign",
      "value": "value"
    },
    {
      "name": "visitors",
      "target": "career_site_events.visitors_param",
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
      "yAxisTargetKey": "career_site_events.visitors",
      "yAxisValueKey": "value",
      "xAxisTargetKey": "career_site_events.event_date",
      "xAxisValueKey": "value",
      "lineChartColor": "#5C6BC0",
      "descriptionSuffix": " from previous period",
      "iconHeight": 24,
      "iconWidth": 24,
      "isDiffIconRequired": true,
      "descriptionDefaultText": "No change from previous period",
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
      "value": "2024-06-12"
    },
    "employer_branding_budget.currency": {
      "value": "$"
    },
    "career_site_events.utm_source": {
      "value": "Others"
    },
    "career_site_events.visitors": {
      "value": 13,
      "filterable_value": "13.0"
    },
    "engagement_conversion_events.completed_applications": {
      "value": 63,
      "filterable_value": "63.0"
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
      "value": 7678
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
      "value": 63,
      "filterable_value": "63.0"
    },
    "conversion_impact.completed_applications": {
      "value": 63,
      "filterable_value": "63.0"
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
      "value": "2024-06-11"
    },
    "employer_branding_budget.currency": {
      "value": "$"
    },
    "career_site_events.utm_source": {
      "value": "Others"
    },
    "career_site_events.visitors": {
      "value": 100,
      "filterable_value": "100.0"
    },
    "engagement_conversion_events.completed_applications": {
      "value": 355,
      "filterable_value": "355.0"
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
      "value": 362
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
      "value": 355,
      "filterable_value": "355.0"
    },
    "conversion_impact.completed_applications": {
      "value": 355,
      "filterable_value": "355.0"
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
      "value": "2024-06-10"
    },
    "employer_branding_budget.currency": {
      "value": "$"
    },
    "career_site_events.utm_source": {
      "value": "QR"
    },
    "career_site_events.visitors": {
      "value": 396,
      "filterable_value": "0.0"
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
      "value": 22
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
      "value": "2024-06-10"
    },
    "employer_branding_budget.currency": {
      "value": "$"
    },
    "career_site_events.utm_source": {
      "value": "Others"
    },
    "career_site_events.visitors": {
      "value": 132,
      "filterable_value": "132.0"
    },
    "engagement_conversion_events.completed_applications": {
      "value": 245,
      "filterable_value": "245.0"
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
      "value": 337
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
      "value": 245,
      "filterable_value": "245.0"
    },
    "conversion_impact.completed_applications": {
      "value": 245,
      "filterable_value": "245.0"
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
      "value": "2024-06-09"
    },
    "employer_branding_budget.currency": {
      "value": "$"
    },
    "career_site_events.utm_source": {
      "value": "QR"
    },
    "career_site_events.visitors": {
      "value": 16,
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
      "value": 1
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
      "value": "2024-06-09"
    },
    "employer_branding_budget.currency": {
      "value": "$"
    },
    "career_site_events.utm_source": {
      "value": "Others"
    },
    "career_site_events.visitors": {
      "value": 5,
      "filterable_value": "5.0"
    },
    "engagement_conversion_events.completed_applications": {
      "value": 56,
      "filterable_value": "56.0"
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
      "value": 53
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
      "value": 56,
      "filterable_value": "56.0"
    },
    "conversion_impact.completed_applications": {
      "value": 56,
      "filterable_value": "56.0"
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
      "value": "2024-06-08"
    },
    "employer_branding_budget.currency": {
      "value": "$"
    },
    "career_site_events.utm_source": {
      "value": "Others"
    },
    "career_site_events.visitors": {
      "value": 25,
      "filterable_value": "25.0"
    },
    "engagement_conversion_events.completed_applications": {
      "value": 103,
      "filterable_value": "103.0"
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
      "value": 111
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
      "value": 103,
      "filterable_value": "103.0"
    },
    "conversion_impact.completed_applications": {
      "value": 103,
      "filterable_value": "103.0"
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
      "value": "2024-06-07"
    },
    "employer_branding_budget.currency": {
      "value": "$"
    },
    "career_site_events.utm_source": {
      "value": "Others"
    },
    "career_site_events.visitors": {
      "value": 66,
      "filterable_value": "66.0"
    },
    "engagement_conversion_events.completed_applications": {
      "value": 269,
      "filterable_value": "269.0"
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
      "value": 283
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
      "value": 269,
      "filterable_value": "269.0"
    },
    "conversion_impact.completed_applications": {
      "value": 269,
      "filterable_value": "269.0"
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
      "value": "2024-06-06"
    },
    "employer_branding_budget.currency": {
      "value": "$"
    },
    "career_site_events.utm_source": {
      "value": "Others"
    },
    "career_site_events.visitors": {
      "value": 63,
      "filterable_value": "63.0"
    },
    "engagement_conversion_events.completed_applications": {
      "value": 522,
      "filterable_value": "522.0"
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
      "value": 522,
      "filterable_value": "522.0"
    },
    "conversion_impact.completed_applications": {
      "value": 522,
      "filterable_value": "522.0"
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
      "value": "2024-06-05"
    },
    "employer_branding_budget.currency": {
      "value": "$"
    },
    "career_site_events.utm_source": {
      "value": "Others"
    },
    "career_site_events.visitors": {
      "value": 81,
      "filterable_value": "81.0"
    },
    "engagement_conversion_events.completed_applications": {
      "value": 102,
      "filterable_value": "102.0"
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
      "value": 339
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
      "value": 102,
      "filterable_value": "102.0"
    },
    "conversion_impact.completed_applications": {
      "value": 102,
      "filterable_value": "102.0"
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
      "value": "2024-06-04"
    },
    "employer_branding_budget.currency": {
      "value": "$"
    },
    "career_site_events.utm_source": {
      "value": "Others"
    },
    "career_site_events.visitors": {
      "value": 67,
      "filterable_value": "67.0"
    },
    "engagement_conversion_events.completed_applications": {
      "value": 152,
      "filterable_value": "152.0"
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
      "value": 265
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
      "value": 152,
      "filterable_value": "152.0"
    },
    "conversion_impact.completed_applications": {
      "value": 152,
      "filterable_value": "152.0"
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
      "value": "2024-06-03"
    },
    "employer_branding_budget.currency": {
      "value": "$"
    },
    "career_site_events.utm_source": {
      "value": "Others"
    },
    "career_site_events.visitors": {
      "value": 68,
      "filterable_value": "62.0"
    },
    "engagement_conversion_events.completed_applications": {
      "value": 250,
      "filterable_value": "250.0"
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
      "value": 226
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
      "value": 250,
      "filterable_value": "250.0"
    },
    "conversion_impact.completed_applications": {
      "value": 250,
      "filterable_value": "250.0"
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
      "value": "2024-06-03"
    },
    "employer_branding_budget.currency": {
      "value": "$"
    },
    "career_site_events.utm_source": {
      "value": "QR"
    },
    "career_site_events.visitors": {
      "value": 2,
      "filterable_value": "2.0"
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
      "value": 2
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
      "value": "2024-06-02"
    },
    "employer_branding_budget.currency": {
      "value": "$"
    },
    "career_site_events.utm_source": {
      "value": "Others"
    },
    "career_site_events.visitors": {
      "value": 41,
      "filterable_value": "32.0"
    },
    "engagement_conversion_events.completed_applications": {
      "value": 248,
      "filterable_value": "248.0"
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
      "value": 133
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
      "value": 248,
      "filterable_value": "248.0"
    },
    "conversion_impact.completed_applications": {
      "value": 248,
      "filterable_value": "248.0"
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
      "value": "2024-06-02"
    },
    "employer_branding_budget.currency": {
      "value": "$"
    },
    "career_site_events.utm_source": {
      "value": "QR"
    },
    "career_site_events.visitors": {
      "value": 3,
      "filterable_value": "3.0"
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
      "value": "2024-06-01"
    },
    "employer_branding_budget.currency": {
      "value": "$"
    },
    "career_site_events.utm_source": {
      "value": "Others"
    },
    "career_site_events.visitors": {
      "value": 55,
      "filterable_value": "52.0"
    },
    "engagement_conversion_events.completed_applications": {
      "value": 109,
      "filterable_value": "109.0"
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
      "value": 128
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
      "value": 109,
      "filterable_value": "109.0"
    },
    "conversion_impact.completed_applications": {
      "value": 109,
      "filterable_value": "109.0"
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
      "value": "2024-06-01"
    },
    "employer_branding_budget.currency": {
      "value": "$"
    },
    "career_site_events.utm_source": {
      "value": "QR"
    },
    "career_site_events.visitors": {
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
      "value": 1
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
      "value": "Previous"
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
    "career_site_events.visitors": {
      "value": 2,
      "filterable_value": "2.0"
    },
    "engagement_conversion_events.completed_applications": {
      "value": 2,
      "filterable_value": "2.0"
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
      "value": 2,
      "filterable_value": "2.0"
    },
    "conversion_impact.completed_applications": {
      "value": 2,
      "filterable_value": "2.0"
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
      "value": "Previous"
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
    "career_site_events.visitors": {
      "value": 55,
      "filterable_value": "55.0"
    },
    "engagement_conversion_events.completed_applications": {
      "value": 434,
      "filterable_value": "434.0"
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
      "value": 434,
      "filterable_value": "434.0"
    },
    "conversion_impact.completed_applications": {
      "value": 434,
      "filterable_value": "434.0"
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
      "value": "Previous"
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
    "career_site_events.visitors": {
      "value": 63,
      "filterable_value": "63.0"
    },
    "engagement_conversion_events.completed_applications": {
      "value": 316,
      "filterable_value": "316.0"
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
      "value": 316,
      "filterable_value": "316.0"
    },
    "conversion_impact.completed_applications": {
      "value": 316,
      "filterable_value": "316.0"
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
      "value": "Previous"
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
    "career_site_events.visitors": {
      "value": 93,
      "filterable_value": "93.0"
    },
    "engagement_conversion_events.completed_applications": {
      "value": 172,
      "filterable_value": "172.0"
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
      "value": 172,
      "filterable_value": "172.0"
    },
    "conversion_impact.completed_applications": {
      "value": 172,
      "filterable_value": "172.0"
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
      "value": "Previous"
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
    "career_site_events.visitors": {
      "value": 36,
      "filterable_value": "36.0"
    },
    "engagement_conversion_events.completed_applications": {
      "value": 196,
      "filterable_value": "196.0"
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
      "value": 196,
      "filterable_value": "196.0"
    },
    "conversion_impact.completed_applications": {
      "value": 196,
      "filterable_value": "196.0"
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
      "value": "Previous"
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
    "career_site_events.visitors": {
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
      "value": "Previous"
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
    "career_site_events.visitors": {
      "value": 15,
      "filterable_value": "15.0"
    },
    "engagement_conversion_events.completed_applications": {
      "value": 17,
      "filterable_value": "17.0"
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
      "value": 17,
      "filterable_value": "17.0"
    },
    "conversion_impact.completed_applications": {
      "value": 17,
      "filterable_value": "17.0"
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
      "value": "Previous"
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
    "career_site_events.visitors": {
      "value": 46,
      "filterable_value": "46.0"
    },
    "engagement_conversion_events.completed_applications": {
      "value": 292,
      "filterable_value": "292.0"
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
      "value": 292,
      "filterable_value": "292.0"
    },
    "conversion_impact.completed_applications": {
      "value": 292,
      "filterable_value": "292.0"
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
      "value": "Previous"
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
    "career_site_events.visitors": {
      "value": 36,
      "filterable_value": "36.0"
    },
    "engagement_conversion_events.completed_applications": {
      "value": 64,
      "filterable_value": "64.0"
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
      "value": 64,
      "filterable_value": "64.0"
    },
    "conversion_impact.completed_applications": {
      "value": 64,
      "filterable_value": "64.0"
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