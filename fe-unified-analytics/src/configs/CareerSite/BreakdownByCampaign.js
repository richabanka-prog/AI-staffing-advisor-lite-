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
  "userCountTargetKey": "career_site_events.users",
  "userCountValueKey": "value",

  "campaignUpdateFilterKey": "career_site_events.utm_campaign",
  "visitorsUpdateFilterKeys": [
    "career_site_events.users_param",
    "career_site_events.users_diff_param",
    "career_site_events.all_users_param"
  ],
  "filterTargets": [
    {
      "name": "campaign",
      "target": "career_site_events.utm_campaign",
      "value": "value"
    },
    {
      "name": "visitors",
      "target": "career_site_events.users_param",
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
      "key": "unique^_users",
      "display": "Unique visitors"
    },
    {
      "key": "total^_users",
      "display": "Total visitors"
    },
    {
      "key": "new^_users",
      "display": "New visitors"
    },
    {
      "key": "returning^_users",
      "display": "Returning visitors"
    }
  ],
  "widgetConfigs": {
    "traffic": {
      "showTitle": false,
      "optionSelection": false,
      "singleRecord": true,
      "recordPosition": "first",
      "statTargetKey": "career_site_events.all_users",
      "statValueKey": "value",
      "diffTargetKey": "career_site_events.users_diff",
      "diffValueKey": "value",
      "yAxisTargetKey": "career_site_events.users",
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
      "applicationsTargetKey": "engagement_conversion_events.applications_impacted",
      "applicationsValueKey": "value",
      "hiresTargetKey": "engagement_conversion_events.hires_impacted",
      "hiresValueKey": "value"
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
    "career_site_events.event_date": {
      "value": "2024-06-01"
    },
    "all_users_info.event_month": {
      "value": "2024-06"
    },
    "employer_branding_budget.currency": {
      "value": "$"
    },
    "career_site_events.utm_source": {
      "value": "QR"
    },
    "career_site_events.users": {
      "value": 106
    },
    "career_site_events.all_users": {
      "value": 196,
      "filterable_value": "196.0"
    },
    "career_site_events.users_diff": {
      "value": 0,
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
      "value": 80
    }
  },
  {
    "career_site_events.event_date": {
      "value": "2024-06-01"
    },
    "all_users_info.event_month": {
      "value": "2024-06"
    },
    "employer_branding_budget.currency": {
      "value": "$"
    },
    "career_site_events.utm_source": {
      "value": "Others"
    },
    "career_site_events.users": {
      "value": 35
    },
    "career_site_events.all_users": {
      "value": 196,
      "filterable_value": "196.0"
    },
    "career_site_events.users_diff": {
      "value": 0,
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
      "value": 10870
    }
  },
  {
    "career_site_events.event_date": {
      "value": "2024-06-02"
    },
    "all_users_info.event_month": {
      "value": "2024-06"
    },
    "employer_branding_budget.currency": {
      "value": "$"
    },
    "career_site_events.utm_source": {
      "value": "Others"
    },
    "career_site_events.users": {
      "value": 35
    },
    "career_site_events.all_users": {
      "value": 196,
      "filterable_value": "196.0"
    },
    "career_site_events.users_diff": {
      "value": 0,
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
      "value": 665
    }
  },
  {
    "career_site_events.event_date": {
      "value": "2024-06-02"
    },
    "all_users_info.event_month": {
      "value": "2024-06"
    },
    "employer_branding_budget.currency": {
      "value": "$"
    },
    "career_site_events.utm_source": {
      "value": "QR"
    },
    "career_site_events.users": {
      "value": 3
    },
    "career_site_events.all_users": {
      "value": 196,
      "filterable_value": "196.0"
    },
    "career_site_events.users_diff": {
      "value": 0,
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
      "value": 15
    }
  },
  {
    "career_site_events.event_date": {
      "value": "2024-06-03"
    },
    "all_users_info.event_month": {
      "value": "2024-06"
    },
    "employer_branding_budget.currency": {
      "value": "$"
    },
    "career_site_events.utm_source": {
      "value": "Others"
    },
    "career_site_events.users": {
      "value": 59
    },
    "career_site_events.all_users": {
      "value": 196,
      "filterable_value": "196.0"
    },
    "career_site_events.users_diff": {
      "value": 0,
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
      "value": 1130,
      "rendered": "1,130"
    }
  },
  {
    "career_site_events.event_date": {
      "value": "2024-06-03"
    },
    "all_users_info.event_month": {
      "value": "2024-06"
    },
    "employer_branding_budget.currency": {
      "value": "$"
    },
    "career_site_events.utm_source": {
      "value": "QR"
    },
    "career_site_events.users": {
      "value": 2
    },
    "career_site_events.all_users": {
      "value": 196,
      "filterable_value": "196.0"
    },
    "career_site_events.users_diff": {
      "value": 0,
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
      "value": 10
    }
  },
  {
    "career_site_events.event_date": {
      "value": "2024-06-04"
    },
    "all_users_info.event_month": {
      "value": "2024-06"
    },
    "employer_branding_budget.currency": {
      "value": "$"
    },
    "career_site_events.utm_source": {
      "value": "Others"
    },
    "career_site_events.users": {
      "value": 63
    },
    "career_site_events.all_users": {
      "value": 196,
      "filterable_value": "196.0"
    },
    "career_site_events.users_diff": {
      "value": null,
      "filterable_value": "NULL"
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
      "value": 1325,
      "rendered": "1,325"
    }
  },
  {
    "career_site_events.event_date": {
      "value": "2024-06-05"
    },
    "all_users_info.event_month": {
      "value": "2024-06"
    },
    "employer_branding_budget.currency": {
      "value": "$"
    },
    "career_site_events.utm_source": {
      "value": "Others"
    },
    "career_site_events.users": {
      "value": 13
    },
    "career_site_events.all_users": {
      "value": 196,
      "filterable_value": "196.0"
    },
    "career_site_events.users_diff": {
      "value": 0,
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
      "value": 290
    }
  }
]