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
      "value": "Previous"
    },
    "career_site_events.event_date": {
      "value": "2024-06-13"
    },
    "employer_branding_budget.currency": {
      "value": "$"
    },
    "career_site_events.utm_source": {
      "value": "Others"
    },
    "career_site_events.visitors_by_campaign": {
      "value": 15,
      "filterable_value": "15.0"
    },
    "engagement_conversion_events.completed_applications": {
      "value": 16,
      "filterable_value": "16.0"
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
      "value": 42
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
      "value": 16,
      "filterable_value": "16.0"
    },
    "conversion_impact.completed_applications": {
      "value": 0,
      "filterable_value": "0.0"
    },
    "application_impact_percent": {
      "rendered": "0%",
      "value": 0
    },
    "hire_impact_percent": {
      "rendered": "",
      "value": null
    }
  }
]