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
    "career_site_events.event_date": {
      "value": "2024-06-01"
    },
    "all_users_info.event_month": {
      "value": "2024-06",
      "links": [
        {
          "label": "by Event Week",
          "label_prefix": "by",
          "label_value": "Event Week",
          "url": "/explore/career-site/career_site_events?fields=career_site_events.event_date,all_users_info.event_week,career_site_events.users,career_site_events.all_users,career_site_events.users_diff,engagement_conversion_events.completed_applications,engagement_conversion_events.hires_impacted,employer_branding_budget.currency,employer_branding_budget.total_value,career_site_events.utm_source,career_site_events.total_event_count,conversion_impact.total_completed_hires,conversion_impact.completed_hires,conversion_impact.total_completed_applications,conversion_impact.completed_applications&f[career_site_events.event_date_filter]=this+month&f[career_site_events.website_id]=&f[career_site_events.users_param]=unique%5E_users&f[career_site_events.all_users_param]=unique%5E_users&f[career_site_events.users_diff_param]=unique%5E_users&f[career_site_events.utm_campaign]=&f[employer_branding_budget.currency_rate]=usd&f[career_site_events.campaigns]=&f[career_site_events.account_id]=&f[career_site_events.sub_account_id]=&f[career_site_events.pixel_config]=&f[all_users_info.event_month]=2024-06&sorts=career_site_events.event_date&limit=5000&column_limit=50&dynamic_fields=%5B%7B%22category%22%3A%22table_calculation%22%2C%22expression%22%3A%22%24%7Bconversion_impact.completed_applications%7D%2F%24%7Bconversion_impact.total_completed_applications%7D%22%2C%22label%22%3A%22Application+impact+percent%22%2C%22value_format%22%3Anull%2C%22value_format_name%22%3A%22percent_0%22%2C%22_kind_hint%22%3A%22measure%22%2C%22table_calculation%22%3A%22application_impact_percent%22%2C%22_type_hint%22%3A%22number%22%7D%2C%7B%22category%22%3A%22table_calculation%22%2C%22expression%22%3A%22%24%7Bconversion_impact.completed_hires%7D%2F%24%7Bconversion_impact.total_completed_hires%7D%22%2C%22label%22%3A%22Hire+impact+percent%22%2C%22value_format%22%3Anull%2C%22value_format_name%22%3A%22percent_0%22%2C%22_kind_hint%22%3A%22measure%22%2C%22table_calculation%22%3A%22hire_impact_percent%22%2C%22_type_hint%22%3A%22number%22%7D%5D&dashboard_id=career-site%3A%3Acareer_site",
          "type": "drill",
          "type_label": "Drill into 2024-06",
          "type_label_prefix": "Drill into",
          "type_label_value": "2024-06"
        },
        {
          "label": "by Event Date",
          "label_prefix": "by",
          "label_value": "Event Date",
          "url": "/explore/career-site/career_site_events?fields=career_site_events.event_date,all_users_info.event_date,career_site_events.users,career_site_events.all_users,career_site_events.users_diff,engagement_conversion_events.completed_applications,engagement_conversion_events.hires_impacted,employer_branding_budget.currency,employer_branding_budget.total_value,career_site_events.utm_source,career_site_events.total_event_count,conversion_impact.total_completed_hires,conversion_impact.completed_hires,conversion_impact.total_completed_applications,conversion_impact.completed_applications&f[career_site_events.event_date_filter]=this+month&f[career_site_events.website_id]=&f[career_site_events.users_param]=unique%5E_users&f[career_site_events.all_users_param]=unique%5E_users&f[career_site_events.users_diff_param]=unique%5E_users&f[career_site_events.utm_campaign]=&f[employer_branding_budget.currency_rate]=usd&f[career_site_events.campaigns]=&f[career_site_events.account_id]=&f[career_site_events.sub_account_id]=&f[career_site_events.pixel_config]=&f[all_users_info.event_month]=2024-06&sorts=career_site_events.event_date&limit=5000&column_limit=50&dynamic_fields=%5B%7B%22category%22%3A%22table_calculation%22%2C%22expression%22%3A%22%24%7Bconversion_impact.completed_applications%7D%2F%24%7Bconversion_impact.total_completed_applications%7D%22%2C%22label%22%3A%22Application+impact+percent%22%2C%22value_format%22%3Anull%2C%22value_format_name%22%3A%22percent_0%22%2C%22_kind_hint%22%3A%22measure%22%2C%22table_calculation%22%3A%22application_impact_percent%22%2C%22_type_hint%22%3A%22number%22%7D%2C%7B%22category%22%3A%22table_calculation%22%2C%22expression%22%3A%22%24%7Bconversion_impact.completed_hires%7D%2F%24%7Bconversion_impact.total_completed_hires%7D%22%2C%22label%22%3A%22Hire+impact+percent%22%2C%22value_format%22%3Anull%2C%22value_format_name%22%3A%22percent_0%22%2C%22_kind_hint%22%3A%22measure%22%2C%22table_calculation%22%3A%22hire_impact_percent%22%2C%22_type_hint%22%3A%22number%22%7D%5D&dashboard_id=career-site%3A%3Acareer_site",
          "type": "drill",
          "type_label": "Drill into 2024-06",
          "type_label_prefix": "Drill into",
          "type_label_value": "2024-06"
        }
      ]
    },
    "employer_branding_budget.currency": {
      "value": "$"
    },
    "career_site_events.utm_source": {
      "value": "QR"
    },
    "career_site_events.users": {
      "value": 105,
      "filterable_value": "1.0"
    },
    "career_site_events.all_users": {
      "value": 458,
      "filterable_value": "458.0"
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
      "value": 10881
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
    "career_site_events.event_date": {
      "value": "2024-06-01"
    },
    "all_users_info.event_month": {
      "value": "2024-06",
      "links": [
        {
          "label": "by Event Week",
          "label_prefix": "by",
          "label_value": "Event Week",
          "url": "/explore/career-site/career_site_events?fields=career_site_events.event_date,all_users_info.event_week,career_site_events.users,career_site_events.all_users,career_site_events.users_diff,engagement_conversion_events.completed_applications,engagement_conversion_events.hires_impacted,employer_branding_budget.currency,employer_branding_budget.total_value,career_site_events.utm_source,career_site_events.total_event_count,conversion_impact.total_completed_hires,conversion_impact.completed_hires,conversion_impact.total_completed_applications,conversion_impact.completed_applications&f[career_site_events.event_date_filter]=this+month&f[career_site_events.website_id]=&f[career_site_events.users_param]=unique%5E_users&f[career_site_events.all_users_param]=unique%5E_users&f[career_site_events.users_diff_param]=unique%5E_users&f[career_site_events.utm_campaign]=&f[employer_branding_budget.currency_rate]=usd&f[career_site_events.campaigns]=&f[career_site_events.account_id]=&f[career_site_events.sub_account_id]=&f[career_site_events.pixel_config]=&f[all_users_info.event_month]=2024-06&sorts=career_site_events.event_date&limit=5000&column_limit=50&dynamic_fields=%5B%7B%22category%22%3A%22table_calculation%22%2C%22expression%22%3A%22%24%7Bconversion_impact.completed_applications%7D%2F%24%7Bconversion_impact.total_completed_applications%7D%22%2C%22label%22%3A%22Application+impact+percent%22%2C%22value_format%22%3Anull%2C%22value_format_name%22%3A%22percent_0%22%2C%22_kind_hint%22%3A%22measure%22%2C%22table_calculation%22%3A%22application_impact_percent%22%2C%22_type_hint%22%3A%22number%22%7D%2C%7B%22category%22%3A%22table_calculation%22%2C%22expression%22%3A%22%24%7Bconversion_impact.completed_hires%7D%2F%24%7Bconversion_impact.total_completed_hires%7D%22%2C%22label%22%3A%22Hire+impact+percent%22%2C%22value_format%22%3Anull%2C%22value_format_name%22%3A%22percent_0%22%2C%22_kind_hint%22%3A%22measure%22%2C%22table_calculation%22%3A%22hire_impact_percent%22%2C%22_type_hint%22%3A%22number%22%7D%5D&dashboard_id=career-site%3A%3Acareer_site",
          "type": "drill",
          "type_label": "Drill into 2024-06",
          "type_label_prefix": "Drill into",
          "type_label_value": "2024-06"
        },
        {
          "label": "by Event Date",
          "label_prefix": "by",
          "label_value": "Event Date",
          "url": "/explore/career-site/career_site_events?fields=career_site_events.event_date,all_users_info.event_date,career_site_events.users,career_site_events.all_users,career_site_events.users_diff,engagement_conversion_events.completed_applications,engagement_conversion_events.hires_impacted,employer_branding_budget.currency,employer_branding_budget.total_value,career_site_events.utm_source,career_site_events.total_event_count,conversion_impact.total_completed_hires,conversion_impact.completed_hires,conversion_impact.total_completed_applications,conversion_impact.completed_applications&f[career_site_events.event_date_filter]=this+month&f[career_site_events.website_id]=&f[career_site_events.users_param]=unique%5E_users&f[career_site_events.all_users_param]=unique%5E_users&f[career_site_events.users_diff_param]=unique%5E_users&f[career_site_events.utm_campaign]=&f[employer_branding_budget.currency_rate]=usd&f[career_site_events.campaigns]=&f[career_site_events.account_id]=&f[career_site_events.sub_account_id]=&f[career_site_events.pixel_config]=&f[all_users_info.event_month]=2024-06&sorts=career_site_events.event_date&limit=5000&column_limit=50&dynamic_fields=%5B%7B%22category%22%3A%22table_calculation%22%2C%22expression%22%3A%22%24%7Bconversion_impact.completed_applications%7D%2F%24%7Bconversion_impact.total_completed_applications%7D%22%2C%22label%22%3A%22Application+impact+percent%22%2C%22value_format%22%3Anull%2C%22value_format_name%22%3A%22percent_0%22%2C%22_kind_hint%22%3A%22measure%22%2C%22table_calculation%22%3A%22application_impact_percent%22%2C%22_type_hint%22%3A%22number%22%7D%2C%7B%22category%22%3A%22table_calculation%22%2C%22expression%22%3A%22%24%7Bconversion_impact.completed_hires%7D%2F%24%7Bconversion_impact.total_completed_hires%7D%22%2C%22label%22%3A%22Hire+impact+percent%22%2C%22value_format%22%3Anull%2C%22value_format_name%22%3A%22percent_0%22%2C%22_kind_hint%22%3A%22measure%22%2C%22table_calculation%22%3A%22hire_impact_percent%22%2C%22_type_hint%22%3A%22number%22%7D%5D&dashboard_id=career-site%3A%3Acareer_site",
          "type": "drill",
          "type_label": "Drill into 2024-06",
          "type_label_prefix": "Drill into",
          "type_label_value": "2024-06"
        }
      ]
    },
    "employer_branding_budget.currency": {
      "value": "$"
    },
    "career_site_events.utm_source": {
      "value": "Others"
    },
    "career_site_events.users": {
      "value": 52,
      "filterable_value": "52.0"
    },
    "career_site_events.all_users": {
      "value": 458,
      "filterable_value": "458.0"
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
      "value": 2961306,
      "rendered": "107,136"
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
    "career_site_events.event_date": {
      "value": "2024-06-02"
    },
    "all_users_info.event_month": {
      "value": "2024-06",
      "links": [
        {
          "label": "by Event Week",
          "label_prefix": "by",
          "label_value": "Event Week",
          "url": "/explore/career-site/career_site_events?fields=career_site_events.event_date,all_users_info.event_week,career_site_events.users,career_site_events.all_users,career_site_events.users_diff,engagement_conversion_events.completed_applications,engagement_conversion_events.hires_impacted,employer_branding_budget.currency,employer_branding_budget.total_value,career_site_events.utm_source,career_site_events.total_event_count,conversion_impact.total_completed_hires,conversion_impact.completed_hires,conversion_impact.total_completed_applications,conversion_impact.completed_applications&f[career_site_events.event_date_filter]=this+month&f[career_site_events.website_id]=&f[career_site_events.users_param]=unique%5E_users&f[career_site_events.all_users_param]=unique%5E_users&f[career_site_events.users_diff_param]=unique%5E_users&f[career_site_events.utm_campaign]=&f[employer_branding_budget.currency_rate]=usd&f[career_site_events.campaigns]=&f[career_site_events.account_id]=&f[career_site_events.sub_account_id]=&f[career_site_events.pixel_config]=&f[all_users_info.event_month]=2024-06&sorts=career_site_events.event_date&limit=5000&column_limit=50&dynamic_fields=%5B%7B%22category%22%3A%22table_calculation%22%2C%22expression%22%3A%22%24%7Bconversion_impact.completed_applications%7D%2F%24%7Bconversion_impact.total_completed_applications%7D%22%2C%22label%22%3A%22Application+impact+percent%22%2C%22value_format%22%3Anull%2C%22value_format_name%22%3A%22percent_0%22%2C%22_kind_hint%22%3A%22measure%22%2C%22table_calculation%22%3A%22application_impact_percent%22%2C%22_type_hint%22%3A%22number%22%7D%2C%7B%22category%22%3A%22table_calculation%22%2C%22expression%22%3A%22%24%7Bconversion_impact.completed_hires%7D%2F%24%7Bconversion_impact.total_completed_hires%7D%22%2C%22label%22%3A%22Hire+impact+percent%22%2C%22value_format%22%3Anull%2C%22value_format_name%22%3A%22percent_0%22%2C%22_kind_hint%22%3A%22measure%22%2C%22table_calculation%22%3A%22hire_impact_percent%22%2C%22_type_hint%22%3A%22number%22%7D%5D&dashboard_id=career-site%3A%3Acareer_site",
          "type": "drill",
          "type_label": "Drill into 2024-06",
          "type_label_prefix": "Drill into",
          "type_label_value": "2024-06"
        },
        {
          "label": "by Event Date",
          "label_prefix": "by",
          "label_value": "Event Date",
          "url": "/explore/career-site/career_site_events?fields=career_site_events.event_date,all_users_info.event_date,career_site_events.users,career_site_events.all_users,career_site_events.users_diff,engagement_conversion_events.completed_applications,engagement_conversion_events.hires_impacted,employer_branding_budget.currency,employer_branding_budget.total_value,career_site_events.utm_source,career_site_events.total_event_count,conversion_impact.total_completed_hires,conversion_impact.completed_hires,conversion_impact.total_completed_applications,conversion_impact.completed_applications&f[career_site_events.event_date_filter]=this+month&f[career_site_events.website_id]=&f[career_site_events.users_param]=unique%5E_users&f[career_site_events.all_users_param]=unique%5E_users&f[career_site_events.users_diff_param]=unique%5E_users&f[career_site_events.utm_campaign]=&f[employer_branding_budget.currency_rate]=usd&f[career_site_events.campaigns]=&f[career_site_events.account_id]=&f[career_site_events.sub_account_id]=&f[career_site_events.pixel_config]=&f[all_users_info.event_month]=2024-06&sorts=career_site_events.event_date&limit=5000&column_limit=50&dynamic_fields=%5B%7B%22category%22%3A%22table_calculation%22%2C%22expression%22%3A%22%24%7Bconversion_impact.completed_applications%7D%2F%24%7Bconversion_impact.total_completed_applications%7D%22%2C%22label%22%3A%22Application+impact+percent%22%2C%22value_format%22%3Anull%2C%22value_format_name%22%3A%22percent_0%22%2C%22_kind_hint%22%3A%22measure%22%2C%22table_calculation%22%3A%22application_impact_percent%22%2C%22_type_hint%22%3A%22number%22%7D%2C%7B%22category%22%3A%22table_calculation%22%2C%22expression%22%3A%22%24%7Bconversion_impact.completed_hires%7D%2F%24%7Bconversion_impact.total_completed_hires%7D%22%2C%22label%22%3A%22Hire+impact+percent%22%2C%22value_format%22%3Anull%2C%22value_format_name%22%3A%22percent_0%22%2C%22_kind_hint%22%3A%22measure%22%2C%22table_calculation%22%3A%22hire_impact_percent%22%2C%22_type_hint%22%3A%22number%22%7D%5D&dashboard_id=career-site%3A%3Acareer_site",
          "type": "drill",
          "type_label": "Drill into 2024-06",
          "type_label_prefix": "Drill into",
          "type_label_value": "2024-06"
        }
      ]
    },
    "employer_branding_budget.currency": {
      "value": "$"
    },
    "career_site_events.utm_source": {
      "value": "QR"
    },
    "career_site_events.users": {
      "value": 67,
      "filterable_value": "3.0"
    },
    "career_site_events.all_users": {
      "value": 458,
      "filterable_value": "458.0"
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
      "value": 2511,
      "rendered": "2,511"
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
    "career_site_events.event_date": {
      "value": "2024-06-02"
    },
    "all_users_info.event_month": {
      "value": "2024-06",
      "links": [
        {
          "label": "by Event Week",
          "label_prefix": "by",
          "label_value": "Event Week",
          "url": "/explore/career-site/career_site_events?fields=career_site_events.event_date,all_users_info.event_week,career_site_events.users,career_site_events.all_users,career_site_events.users_diff,engagement_conversion_events.completed_applications,engagement_conversion_events.hires_impacted,employer_branding_budget.currency,employer_branding_budget.total_value,career_site_events.utm_source,career_site_events.total_event_count,conversion_impact.total_completed_hires,conversion_impact.completed_hires,conversion_impact.total_completed_applications,conversion_impact.completed_applications&f[career_site_events.event_date_filter]=this+month&f[career_site_events.website_id]=&f[career_site_events.users_param]=unique%5E_users&f[career_site_events.all_users_param]=unique%5E_users&f[career_site_events.users_diff_param]=unique%5E_users&f[career_site_events.utm_campaign]=&f[employer_branding_budget.currency_rate]=usd&f[career_site_events.campaigns]=&f[career_site_events.account_id]=&f[career_site_events.sub_account_id]=&f[career_site_events.pixel_config]=&f[all_users_info.event_month]=2024-06&sorts=career_site_events.event_date&limit=5000&column_limit=50&dynamic_fields=%5B%7B%22category%22%3A%22table_calculation%22%2C%22expression%22%3A%22%24%7Bconversion_impact.completed_applications%7D%2F%24%7Bconversion_impact.total_completed_applications%7D%22%2C%22label%22%3A%22Application+impact+percent%22%2C%22value_format%22%3Anull%2C%22value_format_name%22%3A%22percent_0%22%2C%22_kind_hint%22%3A%22measure%22%2C%22table_calculation%22%3A%22application_impact_percent%22%2C%22_type_hint%22%3A%22number%22%7D%2C%7B%22category%22%3A%22table_calculation%22%2C%22expression%22%3A%22%24%7Bconversion_impact.completed_hires%7D%2F%24%7Bconversion_impact.total_completed_hires%7D%22%2C%22label%22%3A%22Hire+impact+percent%22%2C%22value_format%22%3Anull%2C%22value_format_name%22%3A%22percent_0%22%2C%22_kind_hint%22%3A%22measure%22%2C%22table_calculation%22%3A%22hire_impact_percent%22%2C%22_type_hint%22%3A%22number%22%7D%5D&dashboard_id=career-site%3A%3Acareer_site",
          "type": "drill",
          "type_label": "Drill into 2024-06",
          "type_label_prefix": "Drill into",
          "type_label_value": "2024-06"
        },
        {
          "label": "by Event Date",
          "label_prefix": "by",
          "label_value": "Event Date",
          "url": "/explore/career-site/career_site_events?fields=career_site_events.event_date,all_users_info.event_date,career_site_events.users,career_site_events.all_users,career_site_events.users_diff,engagement_conversion_events.completed_applications,engagement_conversion_events.hires_impacted,employer_branding_budget.currency,employer_branding_budget.total_value,career_site_events.utm_source,career_site_events.total_event_count,conversion_impact.total_completed_hires,conversion_impact.completed_hires,conversion_impact.total_completed_applications,conversion_impact.completed_applications&f[career_site_events.event_date_filter]=this+month&f[career_site_events.website_id]=&f[career_site_events.users_param]=unique%5E_users&f[career_site_events.all_users_param]=unique%5E_users&f[career_site_events.users_diff_param]=unique%5E_users&f[career_site_events.utm_campaign]=&f[employer_branding_budget.currency_rate]=usd&f[career_site_events.campaigns]=&f[career_site_events.account_id]=&f[career_site_events.sub_account_id]=&f[career_site_events.pixel_config]=&f[all_users_info.event_month]=2024-06&sorts=career_site_events.event_date&limit=5000&column_limit=50&dynamic_fields=%5B%7B%22category%22%3A%22table_calculation%22%2C%22expression%22%3A%22%24%7Bconversion_impact.completed_applications%7D%2F%24%7Bconversion_impact.total_completed_applications%7D%22%2C%22label%22%3A%22Application+impact+percent%22%2C%22value_format%22%3Anull%2C%22value_format_name%22%3A%22percent_0%22%2C%22_kind_hint%22%3A%22measure%22%2C%22table_calculation%22%3A%22application_impact_percent%22%2C%22_type_hint%22%3A%22number%22%7D%2C%7B%22category%22%3A%22table_calculation%22%2C%22expression%22%3A%22%24%7Bconversion_impact.completed_hires%7D%2F%24%7Bconversion_impact.total_completed_hires%7D%22%2C%22label%22%3A%22Hire+impact+percent%22%2C%22value_format%22%3Anull%2C%22value_format_name%22%3A%22percent_0%22%2C%22_kind_hint%22%3A%22measure%22%2C%22table_calculation%22%3A%22hire_impact_percent%22%2C%22_type_hint%22%3A%22number%22%7D%5D&dashboard_id=career-site%3A%3Acareer_site",
          "type": "drill",
          "type_label": "Drill into 2024-06",
          "type_label_prefix": "Drill into",
          "type_label_value": "2024-06"
        }
      ]
    },
    "employer_branding_budget.currency": {
      "value": "$"
    },
    "career_site_events.utm_source": {
      "value": "Others"
    },
    "career_site_events.users": {
      "value": 32,
      "filterable_value": "32.0"
    },
    "career_site_events.all_users": {
      "value": 458,
      "filterable_value": "458.0"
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
      "value": 111321,
      "rendered": "111,321"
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
    "career_site_events.event_date": {
      "value": "2024-06-03"
    },
    "all_users_info.event_month": {
      "value": "2024-06",
      "links": [
        {
          "label": "by Event Week",
          "label_prefix": "by",
          "label_value": "Event Week",
          "url": "/explore/career-site/career_site_events?fields=career_site_events.event_date,all_users_info.event_week,career_site_events.users,career_site_events.all_users,career_site_events.users_diff,engagement_conversion_events.completed_applications,engagement_conversion_events.hires_impacted,employer_branding_budget.currency,employer_branding_budget.total_value,career_site_events.utm_source,career_site_events.total_event_count,conversion_impact.total_completed_hires,conversion_impact.completed_hires,conversion_impact.total_completed_applications,conversion_impact.completed_applications&f[career_site_events.event_date_filter]=this+month&f[career_site_events.website_id]=&f[career_site_events.users_param]=unique%5E_users&f[career_site_events.all_users_param]=unique%5E_users&f[career_site_events.users_diff_param]=unique%5E_users&f[career_site_events.utm_campaign]=&f[employer_branding_budget.currency_rate]=usd&f[career_site_events.campaigns]=&f[career_site_events.account_id]=&f[career_site_events.sub_account_id]=&f[career_site_events.pixel_config]=&f[all_users_info.event_month]=2024-06&sorts=career_site_events.event_date&limit=5000&column_limit=50&dynamic_fields=%5B%7B%22category%22%3A%22table_calculation%22%2C%22expression%22%3A%22%24%7Bconversion_impact.completed_applications%7D%2F%24%7Bconversion_impact.total_completed_applications%7D%22%2C%22label%22%3A%22Application+impact+percent%22%2C%22value_format%22%3Anull%2C%22value_format_name%22%3A%22percent_0%22%2C%22_kind_hint%22%3A%22measure%22%2C%22table_calculation%22%3A%22application_impact_percent%22%2C%22_type_hint%22%3A%22number%22%7D%2C%7B%22category%22%3A%22table_calculation%22%2C%22expression%22%3A%22%24%7Bconversion_impact.completed_hires%7D%2F%24%7Bconversion_impact.total_completed_hires%7D%22%2C%22label%22%3A%22Hire+impact+percent%22%2C%22value_format%22%3Anull%2C%22value_format_name%22%3A%22percent_0%22%2C%22_kind_hint%22%3A%22measure%22%2C%22table_calculation%22%3A%22hire_impact_percent%22%2C%22_type_hint%22%3A%22number%22%7D%5D&dashboard_id=career-site%3A%3Acareer_site",
          "type": "drill",
          "type_label": "Drill into 2024-06",
          "type_label_prefix": "Drill into",
          "type_label_value": "2024-06"
        },
        {
          "label": "by Event Date",
          "label_prefix": "by",
          "label_value": "Event Date",
          "url": "/explore/career-site/career_site_events?fields=career_site_events.event_date,all_users_info.event_date,career_site_events.users,career_site_events.all_users,career_site_events.users_diff,engagement_conversion_events.completed_applications,engagement_conversion_events.hires_impacted,employer_branding_budget.currency,employer_branding_budget.total_value,career_site_events.utm_source,career_site_events.total_event_count,conversion_impact.total_completed_hires,conversion_impact.completed_hires,conversion_impact.total_completed_applications,conversion_impact.completed_applications&f[career_site_events.event_date_filter]=this+month&f[career_site_events.website_id]=&f[career_site_events.users_param]=unique%5E_users&f[career_site_events.all_users_param]=unique%5E_users&f[career_site_events.users_diff_param]=unique%5E_users&f[career_site_events.utm_campaign]=&f[employer_branding_budget.currency_rate]=usd&f[career_site_events.campaigns]=&f[career_site_events.account_id]=&f[career_site_events.sub_account_id]=&f[career_site_events.pixel_config]=&f[all_users_info.event_month]=2024-06&sorts=career_site_events.event_date&limit=5000&column_limit=50&dynamic_fields=%5B%7B%22category%22%3A%22table_calculation%22%2C%22expression%22%3A%22%24%7Bconversion_impact.completed_applications%7D%2F%24%7Bconversion_impact.total_completed_applications%7D%22%2C%22label%22%3A%22Application+impact+percent%22%2C%22value_format%22%3Anull%2C%22value_format_name%22%3A%22percent_0%22%2C%22_kind_hint%22%3A%22measure%22%2C%22table_calculation%22%3A%22application_impact_percent%22%2C%22_type_hint%22%3A%22number%22%7D%2C%7B%22category%22%3A%22table_calculation%22%2C%22expression%22%3A%22%24%7Bconversion_impact.completed_hires%7D%2F%24%7Bconversion_impact.total_completed_hires%7D%22%2C%22label%22%3A%22Hire+impact+percent%22%2C%22value_format%22%3Anull%2C%22value_format_name%22%3A%22percent_0%22%2C%22_kind_hint%22%3A%22measure%22%2C%22table_calculation%22%3A%22hire_impact_percent%22%2C%22_type_hint%22%3A%22number%22%7D%5D&dashboard_id=career-site%3A%3Acareer_site",
          "type": "drill",
          "type_label": "Drill into 2024-06",
          "type_label_prefix": "Drill into",
          "type_label_value": "2024-06"
        }
      ]
    },
    "employer_branding_budget.currency": {
      "value": "$"
    },
    "career_site_events.utm_source": {
      "value": "QR"
    },
    "career_site_events.users": {
      "value": 126,
      "filterable_value": "2.0"
    },
    "career_site_events.all_users": {
      "value": 458,
      "filterable_value": "458.0"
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
      "value": 1674,
      "rendered": "1,674"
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
    "career_site_events.event_date": {
      "value": "2024-06-03"
    },
    "all_users_info.event_month": {
      "value": "2024-06",
      "links": [
        {
          "label": "by Event Week",
          "label_prefix": "by",
          "label_value": "Event Week",
          "url": "/explore/career-site/career_site_events?fields=career_site_events.event_date,all_users_info.event_week,career_site_events.users,career_site_events.all_users,career_site_events.users_diff,engagement_conversion_events.completed_applications,engagement_conversion_events.hires_impacted,employer_branding_budget.currency,employer_branding_budget.total_value,career_site_events.utm_source,career_site_events.total_event_count,conversion_impact.total_completed_hires,conversion_impact.completed_hires,conversion_impact.total_completed_applications,conversion_impact.completed_applications&f[career_site_events.event_date_filter]=this+month&f[career_site_events.website_id]=&f[career_site_events.users_param]=unique%5E_users&f[career_site_events.all_users_param]=unique%5E_users&f[career_site_events.users_diff_param]=unique%5E_users&f[career_site_events.utm_campaign]=&f[employer_branding_budget.currency_rate]=usd&f[career_site_events.campaigns]=&f[career_site_events.account_id]=&f[career_site_events.sub_account_id]=&f[career_site_events.pixel_config]=&f[all_users_info.event_month]=2024-06&sorts=career_site_events.event_date&limit=5000&column_limit=50&dynamic_fields=%5B%7B%22category%22%3A%22table_calculation%22%2C%22expression%22%3A%22%24%7Bconversion_impact.completed_applications%7D%2F%24%7Bconversion_impact.total_completed_applications%7D%22%2C%22label%22%3A%22Application+impact+percent%22%2C%22value_format%22%3Anull%2C%22value_format_name%22%3A%22percent_0%22%2C%22_kind_hint%22%3A%22measure%22%2C%22table_calculation%22%3A%22application_impact_percent%22%2C%22_type_hint%22%3A%22number%22%7D%2C%7B%22category%22%3A%22table_calculation%22%2C%22expression%22%3A%22%24%7Bconversion_impact.completed_hires%7D%2F%24%7Bconversion_impact.total_completed_hires%7D%22%2C%22label%22%3A%22Hire+impact+percent%22%2C%22value_format%22%3Anull%2C%22value_format_name%22%3A%22percent_0%22%2C%22_kind_hint%22%3A%22measure%22%2C%22table_calculation%22%3A%22hire_impact_percent%22%2C%22_type_hint%22%3A%22number%22%7D%5D&dashboard_id=career-site%3A%3Acareer_site",
          "type": "drill",
          "type_label": "Drill into 2024-06",
          "type_label_prefix": "Drill into",
          "type_label_value": "2024-06"
        },
        {
          "label": "by Event Date",
          "label_prefix": "by",
          "label_value": "Event Date",
          "url": "/explore/career-site/career_site_events?fields=career_site_events.event_date,all_users_info.event_date,career_site_events.users,career_site_events.all_users,career_site_events.users_diff,engagement_conversion_events.completed_applications,engagement_conversion_events.hires_impacted,employer_branding_budget.currency,employer_branding_budget.total_value,career_site_events.utm_source,career_site_events.total_event_count,conversion_impact.total_completed_hires,conversion_impact.completed_hires,conversion_impact.total_completed_applications,conversion_impact.completed_applications&f[career_site_events.event_date_filter]=this+month&f[career_site_events.website_id]=&f[career_site_events.users_param]=unique%5E_users&f[career_site_events.all_users_param]=unique%5E_users&f[career_site_events.users_diff_param]=unique%5E_users&f[career_site_events.utm_campaign]=&f[employer_branding_budget.currency_rate]=usd&f[career_site_events.campaigns]=&f[career_site_events.account_id]=&f[career_site_events.sub_account_id]=&f[career_site_events.pixel_config]=&f[all_users_info.event_month]=2024-06&sorts=career_site_events.event_date&limit=5000&column_limit=50&dynamic_fields=%5B%7B%22category%22%3A%22table_calculation%22%2C%22expression%22%3A%22%24%7Bconversion_impact.completed_applications%7D%2F%24%7Bconversion_impact.total_completed_applications%7D%22%2C%22label%22%3A%22Application+impact+percent%22%2C%22value_format%22%3Anull%2C%22value_format_name%22%3A%22percent_0%22%2C%22_kind_hint%22%3A%22measure%22%2C%22table_calculation%22%3A%22application_impact_percent%22%2C%22_type_hint%22%3A%22number%22%7D%2C%7B%22category%22%3A%22table_calculation%22%2C%22expression%22%3A%22%24%7Bconversion_impact.completed_hires%7D%2F%24%7Bconversion_impact.total_completed_hires%7D%22%2C%22label%22%3A%22Hire+impact+percent%22%2C%22value_format%22%3Anull%2C%22value_format_name%22%3A%22percent_0%22%2C%22_kind_hint%22%3A%22measure%22%2C%22table_calculation%22%3A%22hire_impact_percent%22%2C%22_type_hint%22%3A%22number%22%7D%5D&dashboard_id=career-site%3A%3Acareer_site",
          "type": "drill",
          "type_label": "Drill into 2024-06",
          "type_label_prefix": "Drill into",
          "type_label_value": "2024-06"
        }
      ]
    },
    "employer_branding_budget.currency": {
      "value": "$"
    },
    "career_site_events.utm_source": {
      "value": "Others"
    },
    "career_site_events.users": {
      "value": 62,
      "filterable_value": "62.0"
    },
    "career_site_events.all_users": {
      "value": 458,
      "filterable_value": "458.0"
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
      "value": 189162,
      "rendered": "189,162"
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
    "career_site_events.event_date": {
      "value": "2024-06-04"
    },
    "all_users_info.event_month": {
      "value": "2024-06",
      "links": [
        {
          "label": "by Event Week",
          "label_prefix": "by",
          "label_value": "Event Week",
          "url": "/explore/career-site/career_site_events?fields=career_site_events.event_date,all_users_info.event_week,career_site_events.users,career_site_events.all_users,career_site_events.users_diff,engagement_conversion_events.completed_applications,engagement_conversion_events.hires_impacted,employer_branding_budget.currency,employer_branding_budget.total_value,career_site_events.utm_source,career_site_events.total_event_count,conversion_impact.total_completed_hires,conversion_impact.completed_hires,conversion_impact.total_completed_applications,conversion_impact.completed_applications&f[career_site_events.event_date_filter]=this+month&f[career_site_events.website_id]=&f[career_site_events.users_param]=unique%5E_users&f[career_site_events.all_users_param]=unique%5E_users&f[career_site_events.users_diff_param]=unique%5E_users&f[career_site_events.utm_campaign]=&f[employer_branding_budget.currency_rate]=usd&f[career_site_events.campaigns]=&f[career_site_events.account_id]=&f[career_site_events.sub_account_id]=&f[career_site_events.pixel_config]=&f[all_users_info.event_month]=2024-06&sorts=career_site_events.event_date&limit=5000&column_limit=50&dynamic_fields=%5B%7B%22category%22%3A%22table_calculation%22%2C%22expression%22%3A%22%24%7Bconversion_impact.completed_applications%7D%2F%24%7Bconversion_impact.total_completed_applications%7D%22%2C%22label%22%3A%22Application+impact+percent%22%2C%22value_format%22%3Anull%2C%22value_format_name%22%3A%22percent_0%22%2C%22_kind_hint%22%3A%22measure%22%2C%22table_calculation%22%3A%22application_impact_percent%22%2C%22_type_hint%22%3A%22number%22%7D%2C%7B%22category%22%3A%22table_calculation%22%2C%22expression%22%3A%22%24%7Bconversion_impact.completed_hires%7D%2F%24%7Bconversion_impact.total_completed_hires%7D%22%2C%22label%22%3A%22Hire+impact+percent%22%2C%22value_format%22%3Anull%2C%22value_format_name%22%3A%22percent_0%22%2C%22_kind_hint%22%3A%22measure%22%2C%22table_calculation%22%3A%22hire_impact_percent%22%2C%22_type_hint%22%3A%22number%22%7D%5D&dashboard_id=career-site%3A%3Acareer_site",
          "type": "drill",
          "type_label": "Drill into 2024-06",
          "type_label_prefix": "Drill into",
          "type_label_value": "2024-06"
        },
        {
          "label": "by Event Date",
          "label_prefix": "by",
          "label_value": "Event Date",
          "url": "/explore/career-site/career_site_events?fields=career_site_events.event_date,all_users_info.event_date,career_site_events.users,career_site_events.all_users,career_site_events.users_diff,engagement_conversion_events.completed_applications,engagement_conversion_events.hires_impacted,employer_branding_budget.currency,employer_branding_budget.total_value,career_site_events.utm_source,career_site_events.total_event_count,conversion_impact.total_completed_hires,conversion_impact.completed_hires,conversion_impact.total_completed_applications,conversion_impact.completed_applications&f[career_site_events.event_date_filter]=this+month&f[career_site_events.website_id]=&f[career_site_events.users_param]=unique%5E_users&f[career_site_events.all_users_param]=unique%5E_users&f[career_site_events.users_diff_param]=unique%5E_users&f[career_site_events.utm_campaign]=&f[employer_branding_budget.currency_rate]=usd&f[career_site_events.campaigns]=&f[career_site_events.account_id]=&f[career_site_events.sub_account_id]=&f[career_site_events.pixel_config]=&f[all_users_info.event_month]=2024-06&sorts=career_site_events.event_date&limit=5000&column_limit=50&dynamic_fields=%5B%7B%22category%22%3A%22table_calculation%22%2C%22expression%22%3A%22%24%7Bconversion_impact.completed_applications%7D%2F%24%7Bconversion_impact.total_completed_applications%7D%22%2C%22label%22%3A%22Application+impact+percent%22%2C%22value_format%22%3Anull%2C%22value_format_name%22%3A%22percent_0%22%2C%22_kind_hint%22%3A%22measure%22%2C%22table_calculation%22%3A%22application_impact_percent%22%2C%22_type_hint%22%3A%22number%22%7D%2C%7B%22category%22%3A%22table_calculation%22%2C%22expression%22%3A%22%24%7Bconversion_impact.completed_hires%7D%2F%24%7Bconversion_impact.total_completed_hires%7D%22%2C%22label%22%3A%22Hire+impact+percent%22%2C%22value_format%22%3Anull%2C%22value_format_name%22%3A%22percent_0%22%2C%22_kind_hint%22%3A%22measure%22%2C%22table_calculation%22%3A%22hire_impact_percent%22%2C%22_type_hint%22%3A%22number%22%7D%5D&dashboard_id=career-site%3A%3Acareer_site",
          "type": "drill",
          "type_label": "Drill into 2024-06",
          "type_label_prefix": "Drill into",
          "type_label_value": "2024-06"
        }
      ]
    },
    "employer_branding_budget.currency": {
      "value": "$"
    },
    "career_site_events.utm_source": {
      "value": "Others"
    },
    "career_site_events.users": {
      "value": 67,
      "filterable_value": "67.0"
    },
    "career_site_events.all_users": {
      "value": 458,
      "filterable_value": "458.0"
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
      "value": 221805,
      "rendered": "221,805"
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
    "career_site_events.event_date": {
      "value": "2024-06-05"
    },
    "all_users_info.event_month": {
      "value": "2024-06",
      "links": [
        {
          "label": "by Event Week",
          "label_prefix": "by",
          "label_value": "Event Week",
          "url": "/explore/career-site/career_site_events?fields=career_site_events.event_date,all_users_info.event_week,career_site_events.users,career_site_events.all_users,career_site_events.users_diff,engagement_conversion_events.completed_applications,engagement_conversion_events.hires_impacted,employer_branding_budget.currency,employer_branding_budget.total_value,career_site_events.utm_source,career_site_events.total_event_count,conversion_impact.total_completed_hires,conversion_impact.completed_hires,conversion_impact.total_completed_applications,conversion_impact.completed_applications&f[career_site_events.event_date_filter]=this+month&f[career_site_events.website_id]=&f[career_site_events.users_param]=unique%5E_users&f[career_site_events.all_users_param]=unique%5E_users&f[career_site_events.users_diff_param]=unique%5E_users&f[career_site_events.utm_campaign]=&f[employer_branding_budget.currency_rate]=usd&f[career_site_events.campaigns]=&f[career_site_events.account_id]=&f[career_site_events.sub_account_id]=&f[career_site_events.pixel_config]=&f[all_users_info.event_month]=2024-06&sorts=career_site_events.event_date&limit=5000&column_limit=50&dynamic_fields=%5B%7B%22category%22%3A%22table_calculation%22%2C%22expression%22%3A%22%24%7Bconversion_impact.completed_applications%7D%2F%24%7Bconversion_impact.total_completed_applications%7D%22%2C%22label%22%3A%22Application+impact+percent%22%2C%22value_format%22%3Anull%2C%22value_format_name%22%3A%22percent_0%22%2C%22_kind_hint%22%3A%22measure%22%2C%22table_calculation%22%3A%22application_impact_percent%22%2C%22_type_hint%22%3A%22number%22%7D%2C%7B%22category%22%3A%22table_calculation%22%2C%22expression%22%3A%22%24%7Bconversion_impact.completed_hires%7D%2F%24%7Bconversion_impact.total_completed_hires%7D%22%2C%22label%22%3A%22Hire+impact+percent%22%2C%22value_format%22%3Anull%2C%22value_format_name%22%3A%22percent_0%22%2C%22_kind_hint%22%3A%22measure%22%2C%22table_calculation%22%3A%22hire_impact_percent%22%2C%22_type_hint%22%3A%22number%22%7D%5D&dashboard_id=career-site%3A%3Acareer_site",
          "type": "drill",
          "type_label": "Drill into 2024-06",
          "type_label_prefix": "Drill into",
          "type_label_value": "2024-06"
        },
        {
          "label": "by Event Date",
          "label_prefix": "by",
          "label_value": "Event Date",
          "url": "/explore/career-site/career_site_events?fields=career_site_events.event_date,all_users_info.event_date,career_site_events.users,career_site_events.all_users,career_site_events.users_diff,engagement_conversion_events.completed_applications,engagement_conversion_events.hires_impacted,employer_branding_budget.currency,employer_branding_budget.total_value,career_site_events.utm_source,career_site_events.total_event_count,conversion_impact.total_completed_hires,conversion_impact.completed_hires,conversion_impact.total_completed_applications,conversion_impact.completed_applications&f[career_site_events.event_date_filter]=this+month&f[career_site_events.website_id]=&f[career_site_events.users_param]=unique%5E_users&f[career_site_events.all_users_param]=unique%5E_users&f[career_site_events.users_diff_param]=unique%5E_users&f[career_site_events.utm_campaign]=&f[employer_branding_budget.currency_rate]=usd&f[career_site_events.campaigns]=&f[career_site_events.account_id]=&f[career_site_events.sub_account_id]=&f[career_site_events.pixel_config]=&f[all_users_info.event_month]=2024-06&sorts=career_site_events.event_date&limit=5000&column_limit=50&dynamic_fields=%5B%7B%22category%22%3A%22table_calculation%22%2C%22expression%22%3A%22%24%7Bconversion_impact.completed_applications%7D%2F%24%7Bconversion_impact.total_completed_applications%7D%22%2C%22label%22%3A%22Application+impact+percent%22%2C%22value_format%22%3Anull%2C%22value_format_name%22%3A%22percent_0%22%2C%22_kind_hint%22%3A%22measure%22%2C%22table_calculation%22%3A%22application_impact_percent%22%2C%22_type_hint%22%3A%22number%22%7D%2C%7B%22category%22%3A%22table_calculation%22%2C%22expression%22%3A%22%24%7Bconversion_impact.completed_hires%7D%2F%24%7Bconversion_impact.total_completed_hires%7D%22%2C%22label%22%3A%22Hire+impact+percent%22%2C%22value_format%22%3Anull%2C%22value_format_name%22%3A%22percent_0%22%2C%22_kind_hint%22%3A%22measure%22%2C%22table_calculation%22%3A%22hire_impact_percent%22%2C%22_type_hint%22%3A%22number%22%7D%5D&dashboard_id=career-site%3A%3Acareer_site",
          "type": "drill",
          "type_label": "Drill into 2024-06",
          "type_label_prefix": "Drill into",
          "type_label_value": "2024-06"
        }
      ]
    },
    "employer_branding_budget.currency": {
      "value": "$"
    },
    "career_site_events.utm_source": {
      "value": "Others"
    },
    "career_site_events.users": {
      "value": 81,
      "filterable_value": "81.0"
    },
    "career_site_events.all_users": {
      "value": 458,
      "filterable_value": "458.0"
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
      "value": 283743,
      "rendered": "283,743"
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
    "career_site_events.event_date": {
      "value": "2024-06-06"
    },
    "all_users_info.event_month": {
      "value": "2024-06",
      "links": [
        {
          "label": "by Event Week",
          "label_prefix": "by",
          "label_value": "Event Week",
          "url": "/explore/career-site/career_site_events?fields=career_site_events.event_date,all_users_info.event_week,career_site_events.users,career_site_events.all_users,career_site_events.users_diff,engagement_conversion_events.completed_applications,engagement_conversion_events.hires_impacted,employer_branding_budget.currency,employer_branding_budget.total_value,career_site_events.utm_source,career_site_events.total_event_count,conversion_impact.total_completed_hires,conversion_impact.completed_hires,conversion_impact.total_completed_applications,conversion_impact.completed_applications&f[career_site_events.event_date_filter]=this+month&f[career_site_events.website_id]=&f[career_site_events.users_param]=unique%5E_users&f[career_site_events.all_users_param]=unique%5E_users&f[career_site_events.users_diff_param]=unique%5E_users&f[career_site_events.utm_campaign]=&f[employer_branding_budget.currency_rate]=usd&f[career_site_events.campaigns]=&f[career_site_events.account_id]=&f[career_site_events.sub_account_id]=&f[career_site_events.pixel_config]=&f[all_users_info.event_month]=2024-06&sorts=career_site_events.event_date&limit=5000&column_limit=50&dynamic_fields=%5B%7B%22category%22%3A%22table_calculation%22%2C%22expression%22%3A%22%24%7Bconversion_impact.completed_applications%7D%2F%24%7Bconversion_impact.total_completed_applications%7D%22%2C%22label%22%3A%22Application+impact+percent%22%2C%22value_format%22%3Anull%2C%22value_format_name%22%3A%22percent_0%22%2C%22_kind_hint%22%3A%22measure%22%2C%22table_calculation%22%3A%22application_impact_percent%22%2C%22_type_hint%22%3A%22number%22%7D%2C%7B%22category%22%3A%22table_calculation%22%2C%22expression%22%3A%22%24%7Bconversion_impact.completed_hires%7D%2F%24%7Bconversion_impact.total_completed_hires%7D%22%2C%22label%22%3A%22Hire+impact+percent%22%2C%22value_format%22%3Anull%2C%22value_format_name%22%3A%22percent_0%22%2C%22_kind_hint%22%3A%22measure%22%2C%22table_calculation%22%3A%22hire_impact_percent%22%2C%22_type_hint%22%3A%22number%22%7D%5D&dashboard_id=career-site%3A%3Acareer_site",
          "type": "drill",
          "type_label": "Drill into 2024-06",
          "type_label_prefix": "Drill into",
          "type_label_value": "2024-06"
        },
        {
          "label": "by Event Date",
          "label_prefix": "by",
          "label_value": "Event Date",
          "url": "/explore/career-site/career_site_events?fields=career_site_events.event_date,all_users_info.event_date,career_site_events.users,career_site_events.all_users,career_site_events.users_diff,engagement_conversion_events.completed_applications,engagement_conversion_events.hires_impacted,employer_branding_budget.currency,employer_branding_budget.total_value,career_site_events.utm_source,career_site_events.total_event_count,conversion_impact.total_completed_hires,conversion_impact.completed_hires,conversion_impact.total_completed_applications,conversion_impact.completed_applications&f[career_site_events.event_date_filter]=this+month&f[career_site_events.website_id]=&f[career_site_events.users_param]=unique%5E_users&f[career_site_events.all_users_param]=unique%5E_users&f[career_site_events.users_diff_param]=unique%5E_users&f[career_site_events.utm_campaign]=&f[employer_branding_budget.currency_rate]=usd&f[career_site_events.campaigns]=&f[career_site_events.account_id]=&f[career_site_events.sub_account_id]=&f[career_site_events.pixel_config]=&f[all_users_info.event_month]=2024-06&sorts=career_site_events.event_date&limit=5000&column_limit=50&dynamic_fields=%5B%7B%22category%22%3A%22table_calculation%22%2C%22expression%22%3A%22%24%7Bconversion_impact.completed_applications%7D%2F%24%7Bconversion_impact.total_completed_applications%7D%22%2C%22label%22%3A%22Application+impact+percent%22%2C%22value_format%22%3Anull%2C%22value_format_name%22%3A%22percent_0%22%2C%22_kind_hint%22%3A%22measure%22%2C%22table_calculation%22%3A%22application_impact_percent%22%2C%22_type_hint%22%3A%22number%22%7D%2C%7B%22category%22%3A%22table_calculation%22%2C%22expression%22%3A%22%24%7Bconversion_impact.completed_hires%7D%2F%24%7Bconversion_impact.total_completed_hires%7D%22%2C%22label%22%3A%22Hire+impact+percent%22%2C%22value_format%22%3Anull%2C%22value_format_name%22%3A%22percent_0%22%2C%22_kind_hint%22%3A%22measure%22%2C%22table_calculation%22%3A%22hire_impact_percent%22%2C%22_type_hint%22%3A%22number%22%7D%5D&dashboard_id=career-site%3A%3Acareer_site",
          "type": "drill",
          "type_label": "Drill into 2024-06",
          "type_label_prefix": "Drill into",
          "type_label_value": "2024-06"
        }
      ]
    },
    "employer_branding_budget.currency": {
      "value": "$"
    },
    "career_site_events.utm_source": {
      "value": "Others"
    },
    "career_site_events.users": {
      "value": 63,
      "filterable_value": "63.0"
    },
    "career_site_events.all_users": {
      "value": 458,
      "filterable_value": "458.0"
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
      "value": 246915,
      "rendered": "246,915"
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
    "career_site_events.event_date": {
      "value": "2024-06-07"
    },
    "all_users_info.event_month": {
      "value": "2024-06",
      "links": [
        {
          "label": "by Event Week",
          "label_prefix": "by",
          "label_value": "Event Week",
          "url": "/explore/career-site/career_site_events?fields=career_site_events.event_date,all_users_info.event_week,career_site_events.users,career_site_events.all_users,career_site_events.users_diff,engagement_conversion_events.completed_applications,engagement_conversion_events.hires_impacted,employer_branding_budget.currency,employer_branding_budget.total_value,career_site_events.utm_source,career_site_events.total_event_count,conversion_impact.total_completed_hires,conversion_impact.completed_hires,conversion_impact.total_completed_applications,conversion_impact.completed_applications&f[career_site_events.event_date_filter]=this+month&f[career_site_events.website_id]=&f[career_site_events.users_param]=unique%5E_users&f[career_site_events.all_users_param]=unique%5E_users&f[career_site_events.users_diff_param]=unique%5E_users&f[career_site_events.utm_campaign]=&f[employer_branding_budget.currency_rate]=usd&f[career_site_events.campaigns]=&f[career_site_events.account_id]=&f[career_site_events.sub_account_id]=&f[career_site_events.pixel_config]=&f[all_users_info.event_month]=2024-06&sorts=career_site_events.event_date&limit=5000&column_limit=50&dynamic_fields=%5B%7B%22category%22%3A%22table_calculation%22%2C%22expression%22%3A%22%24%7Bconversion_impact.completed_applications%7D%2F%24%7Bconversion_impact.total_completed_applications%7D%22%2C%22label%22%3A%22Application+impact+percent%22%2C%22value_format%22%3Anull%2C%22value_format_name%22%3A%22percent_0%22%2C%22_kind_hint%22%3A%22measure%22%2C%22table_calculation%22%3A%22application_impact_percent%22%2C%22_type_hint%22%3A%22number%22%7D%2C%7B%22category%22%3A%22table_calculation%22%2C%22expression%22%3A%22%24%7Bconversion_impact.completed_hires%7D%2F%24%7Bconversion_impact.total_completed_hires%7D%22%2C%22label%22%3A%22Hire+impact+percent%22%2C%22value_format%22%3Anull%2C%22value_format_name%22%3A%22percent_0%22%2C%22_kind_hint%22%3A%22measure%22%2C%22table_calculation%22%3A%22hire_impact_percent%22%2C%22_type_hint%22%3A%22number%22%7D%5D&dashboard_id=career-site%3A%3Acareer_site",
          "type": "drill",
          "type_label": "Drill into 2024-06",
          "type_label_prefix": "Drill into",
          "type_label_value": "2024-06"
        },
        {
          "label": "by Event Date",
          "label_prefix": "by",
          "label_value": "Event Date",
          "url": "/explore/career-site/career_site_events?fields=career_site_events.event_date,all_users_info.event_date,career_site_events.users,career_site_events.all_users,career_site_events.users_diff,engagement_conversion_events.completed_applications,engagement_conversion_events.hires_impacted,employer_branding_budget.currency,employer_branding_budget.total_value,career_site_events.utm_source,career_site_events.total_event_count,conversion_impact.total_completed_hires,conversion_impact.completed_hires,conversion_impact.total_completed_applications,conversion_impact.completed_applications&f[career_site_events.event_date_filter]=this+month&f[career_site_events.website_id]=&f[career_site_events.users_param]=unique%5E_users&f[career_site_events.all_users_param]=unique%5E_users&f[career_site_events.users_diff_param]=unique%5E_users&f[career_site_events.utm_campaign]=&f[employer_branding_budget.currency_rate]=usd&f[career_site_events.campaigns]=&f[career_site_events.account_id]=&f[career_site_events.sub_account_id]=&f[career_site_events.pixel_config]=&f[all_users_info.event_month]=2024-06&sorts=career_site_events.event_date&limit=5000&column_limit=50&dynamic_fields=%5B%7B%22category%22%3A%22table_calculation%22%2C%22expression%22%3A%22%24%7Bconversion_impact.completed_applications%7D%2F%24%7Bconversion_impact.total_completed_applications%7D%22%2C%22label%22%3A%22Application+impact+percent%22%2C%22value_format%22%3Anull%2C%22value_format_name%22%3A%22percent_0%22%2C%22_kind_hint%22%3A%22measure%22%2C%22table_calculation%22%3A%22application_impact_percent%22%2C%22_type_hint%22%3A%22number%22%7D%2C%7B%22category%22%3A%22table_calculation%22%2C%22expression%22%3A%22%24%7Bconversion_impact.completed_hires%7D%2F%24%7Bconversion_impact.total_completed_hires%7D%22%2C%22label%22%3A%22Hire+impact+percent%22%2C%22value_format%22%3Anull%2C%22value_format_name%22%3A%22percent_0%22%2C%22_kind_hint%22%3A%22measure%22%2C%22table_calculation%22%3A%22hire_impact_percent%22%2C%22_type_hint%22%3A%22number%22%7D%5D&dashboard_id=career-site%3A%3Acareer_site",
          "type": "drill",
          "type_label": "Drill into 2024-06",
          "type_label_prefix": "Drill into",
          "type_label_value": "2024-06"
        }
      ]
    },
    "employer_branding_budget.currency": {
      "value": "$"
    },
    "career_site_events.utm_source": {
      "value": "Others"
    },
    "career_site_events.users": {
      "value": 66,
      "filterable_value": "66.0"
    },
    "career_site_events.all_users": {
      "value": 458,
      "filterable_value": "458.0"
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
      "value": 236871,
      "rendered": "236,871"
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
    "career_site_events.event_date": {
      "value": "2024-06-08"
    },
    "all_users_info.event_month": {
      "value": "2024-06",
      "links": [
        {
          "label": "by Event Week",
          "label_prefix": "by",
          "label_value": "Event Week",
          "url": "/explore/career-site/career_site_events?fields=career_site_events.event_date,all_users_info.event_week,career_site_events.users,career_site_events.all_users,career_site_events.users_diff,engagement_conversion_events.completed_applications,engagement_conversion_events.hires_impacted,employer_branding_budget.currency,employer_branding_budget.total_value,career_site_events.utm_source,career_site_events.total_event_count,conversion_impact.total_completed_hires,conversion_impact.completed_hires,conversion_impact.total_completed_applications,conversion_impact.completed_applications&f[career_site_events.event_date_filter]=this+month&f[career_site_events.website_id]=&f[career_site_events.users_param]=unique%5E_users&f[career_site_events.all_users_param]=unique%5E_users&f[career_site_events.users_diff_param]=unique%5E_users&f[career_site_events.utm_campaign]=&f[employer_branding_budget.currency_rate]=usd&f[career_site_events.campaigns]=&f[career_site_events.account_id]=&f[career_site_events.sub_account_id]=&f[career_site_events.pixel_config]=&f[all_users_info.event_month]=2024-06&sorts=career_site_events.event_date&limit=5000&column_limit=50&dynamic_fields=%5B%7B%22category%22%3A%22table_calculation%22%2C%22expression%22%3A%22%24%7Bconversion_impact.completed_applications%7D%2F%24%7Bconversion_impact.total_completed_applications%7D%22%2C%22label%22%3A%22Application+impact+percent%22%2C%22value_format%22%3Anull%2C%22value_format_name%22%3A%22percent_0%22%2C%22_kind_hint%22%3A%22measure%22%2C%22table_calculation%22%3A%22application_impact_percent%22%2C%22_type_hint%22%3A%22number%22%7D%2C%7B%22category%22%3A%22table_calculation%22%2C%22expression%22%3A%22%24%7Bconversion_impact.completed_hires%7D%2F%24%7Bconversion_impact.total_completed_hires%7D%22%2C%22label%22%3A%22Hire+impact+percent%22%2C%22value_format%22%3Anull%2C%22value_format_name%22%3A%22percent_0%22%2C%22_kind_hint%22%3A%22measure%22%2C%22table_calculation%22%3A%22hire_impact_percent%22%2C%22_type_hint%22%3A%22number%22%7D%5D&dashboard_id=career-site%3A%3Acareer_site",
          "type": "drill",
          "type_label": "Drill into 2024-06",
          "type_label_prefix": "Drill into",
          "type_label_value": "2024-06"
        },
        {
          "label": "by Event Date",
          "label_prefix": "by",
          "label_value": "Event Date",
          "url": "/explore/career-site/career_site_events?fields=career_site_events.event_date,all_users_info.event_date,career_site_events.users,career_site_events.all_users,career_site_events.users_diff,engagement_conversion_events.completed_applications,engagement_conversion_events.hires_impacted,employer_branding_budget.currency,employer_branding_budget.total_value,career_site_events.utm_source,career_site_events.total_event_count,conversion_impact.total_completed_hires,conversion_impact.completed_hires,conversion_impact.total_completed_applications,conversion_impact.completed_applications&f[career_site_events.event_date_filter]=this+month&f[career_site_events.website_id]=&f[career_site_events.users_param]=unique%5E_users&f[career_site_events.all_users_param]=unique%5E_users&f[career_site_events.users_diff_param]=unique%5E_users&f[career_site_events.utm_campaign]=&f[employer_branding_budget.currency_rate]=usd&f[career_site_events.campaigns]=&f[career_site_events.account_id]=&f[career_site_events.sub_account_id]=&f[career_site_events.pixel_config]=&f[all_users_info.event_month]=2024-06&sorts=career_site_events.event_date&limit=5000&column_limit=50&dynamic_fields=%5B%7B%22category%22%3A%22table_calculation%22%2C%22expression%22%3A%22%24%7Bconversion_impact.completed_applications%7D%2F%24%7Bconversion_impact.total_completed_applications%7D%22%2C%22label%22%3A%22Application+impact+percent%22%2C%22value_format%22%3Anull%2C%22value_format_name%22%3A%22percent_0%22%2C%22_kind_hint%22%3A%22measure%22%2C%22table_calculation%22%3A%22application_impact_percent%22%2C%22_type_hint%22%3A%22number%22%7D%2C%7B%22category%22%3A%22table_calculation%22%2C%22expression%22%3A%22%24%7Bconversion_impact.completed_hires%7D%2F%24%7Bconversion_impact.total_completed_hires%7D%22%2C%22label%22%3A%22Hire+impact+percent%22%2C%22value_format%22%3Anull%2C%22value_format_name%22%3A%22percent_0%22%2C%22_kind_hint%22%3A%22measure%22%2C%22table_calculation%22%3A%22hire_impact_percent%22%2C%22_type_hint%22%3A%22number%22%7D%5D&dashboard_id=career-site%3A%3Acareer_site",
          "type": "drill",
          "type_label": "Drill into 2024-06",
          "type_label_prefix": "Drill into",
          "type_label_value": "2024-06"
        }
      ]
    },
    "employer_branding_budget.currency": {
      "value": "$"
    },
    "career_site_events.utm_source": {
      "value": "Others"
    },
    "career_site_events.users": {
      "value": 25,
      "filterable_value": "25.0"
    },
    "career_site_events.all_users": {
      "value": 458,
      "filterable_value": "458.0"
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
      "value": 92907,
      "rendered": "92,907"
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
    "career_site_events.event_date": {
      "value": "2024-06-09"
    },
    "all_users_info.event_month": {
      "value": "2024-06",
      "links": [
        {
          "label": "by Event Week",
          "label_prefix": "by",
          "label_value": "Event Week",
          "url": "/explore/career-site/career_site_events?fields=career_site_events.event_date,all_users_info.event_week,career_site_events.users,career_site_events.all_users,career_site_events.users_diff,engagement_conversion_events.completed_applications,engagement_conversion_events.hires_impacted,employer_branding_budget.currency,employer_branding_budget.total_value,career_site_events.utm_source,career_site_events.total_event_count,conversion_impact.total_completed_hires,conversion_impact.completed_hires,conversion_impact.total_completed_applications,conversion_impact.completed_applications&f[career_site_events.event_date_filter]=this+month&f[career_site_events.website_id]=&f[career_site_events.users_param]=unique%5E_users&f[career_site_events.all_users_param]=unique%5E_users&f[career_site_events.users_diff_param]=unique%5E_users&f[career_site_events.utm_campaign]=&f[employer_branding_budget.currency_rate]=usd&f[career_site_events.campaigns]=&f[career_site_events.account_id]=&f[career_site_events.sub_account_id]=&f[career_site_events.pixel_config]=&f[all_users_info.event_month]=2024-06&sorts=career_site_events.event_date&limit=5000&column_limit=50&dynamic_fields=%5B%7B%22category%22%3A%22table_calculation%22%2C%22expression%22%3A%22%24%7Bconversion_impact.completed_applications%7D%2F%24%7Bconversion_impact.total_completed_applications%7D%22%2C%22label%22%3A%22Application+impact+percent%22%2C%22value_format%22%3Anull%2C%22value_format_name%22%3A%22percent_0%22%2C%22_kind_hint%22%3A%22measure%22%2C%22table_calculation%22%3A%22application_impact_percent%22%2C%22_type_hint%22%3A%22number%22%7D%2C%7B%22category%22%3A%22table_calculation%22%2C%22expression%22%3A%22%24%7Bconversion_impact.completed_hires%7D%2F%24%7Bconversion_impact.total_completed_hires%7D%22%2C%22label%22%3A%22Hire+impact+percent%22%2C%22value_format%22%3Anull%2C%22value_format_name%22%3A%22percent_0%22%2C%22_kind_hint%22%3A%22measure%22%2C%22table_calculation%22%3A%22hire_impact_percent%22%2C%22_type_hint%22%3A%22number%22%7D%5D&dashboard_id=career-site%3A%3Acareer_site",
          "type": "drill",
          "type_label": "Drill into 2024-06",
          "type_label_prefix": "Drill into",
          "type_label_value": "2024-06"
        },
        {
          "label": "by Event Date",
          "label_prefix": "by",
          "label_value": "Event Date",
          "url": "/explore/career-site/career_site_events?fields=career_site_events.event_date,all_users_info.event_date,career_site_events.users,career_site_events.all_users,career_site_events.users_diff,engagement_conversion_events.completed_applications,engagement_conversion_events.hires_impacted,employer_branding_budget.currency,employer_branding_budget.total_value,career_site_events.utm_source,career_site_events.total_event_count,conversion_impact.total_completed_hires,conversion_impact.completed_hires,conversion_impact.total_completed_applications,conversion_impact.completed_applications&f[career_site_events.event_date_filter]=this+month&f[career_site_events.website_id]=&f[career_site_events.users_param]=unique%5E_users&f[career_site_events.all_users_param]=unique%5E_users&f[career_site_events.users_diff_param]=unique%5E_users&f[career_site_events.utm_campaign]=&f[employer_branding_budget.currency_rate]=usd&f[career_site_events.campaigns]=&f[career_site_events.account_id]=&f[career_site_events.sub_account_id]=&f[career_site_events.pixel_config]=&f[all_users_info.event_month]=2024-06&sorts=career_site_events.event_date&limit=5000&column_limit=50&dynamic_fields=%5B%7B%22category%22%3A%22table_calculation%22%2C%22expression%22%3A%22%24%7Bconversion_impact.completed_applications%7D%2F%24%7Bconversion_impact.total_completed_applications%7D%22%2C%22label%22%3A%22Application+impact+percent%22%2C%22value_format%22%3Anull%2C%22value_format_name%22%3A%22percent_0%22%2C%22_kind_hint%22%3A%22measure%22%2C%22table_calculation%22%3A%22application_impact_percent%22%2C%22_type_hint%22%3A%22number%22%7D%2C%7B%22category%22%3A%22table_calculation%22%2C%22expression%22%3A%22%24%7Bconversion_impact.completed_hires%7D%2F%24%7Bconversion_impact.total_completed_hires%7D%22%2C%22label%22%3A%22Hire+impact+percent%22%2C%22value_format%22%3Anull%2C%22value_format_name%22%3A%22percent_0%22%2C%22_kind_hint%22%3A%22measure%22%2C%22table_calculation%22%3A%22hire_impact_percent%22%2C%22_type_hint%22%3A%22number%22%7D%5D&dashboard_id=career-site%3A%3Acareer_site",
          "type": "drill",
          "type_label": "Drill into 2024-06",
          "type_label_prefix": "Drill into",
          "type_label_value": "2024-06"
        }
      ]
    },
    "employer_branding_budget.currency": {
      "value": "$"
    },
    "career_site_events.utm_source": {
      "value": "Others"
    },
    "career_site_events.users": {
      "value": 7,
      "filterable_value": "5.0"
    },
    "career_site_events.all_users": {
      "value": 458,
      "filterable_value": "458.0"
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
      "value": 44361,
      "rendered": "44,361"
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
    "career_site_events.event_date": {
      "value": "2024-06-09"
    },
    "all_users_info.event_month": {
      "value": "2024-06",
      "links": [
        {
          "label": "by Event Week",
          "label_prefix": "by",
          "label_value": "Event Week",
          "url": "/explore/career-site/career_site_events?fields=career_site_events.event_date,all_users_info.event_week,career_site_events.users,career_site_events.all_users,career_site_events.users_diff,engagement_conversion_events.completed_applications,engagement_conversion_events.hires_impacted,employer_branding_budget.currency,employer_branding_budget.total_value,career_site_events.utm_source,career_site_events.total_event_count,conversion_impact.total_completed_hires,conversion_impact.completed_hires,conversion_impact.total_completed_applications,conversion_impact.completed_applications&f[career_site_events.event_date_filter]=this+month&f[career_site_events.website_id]=&f[career_site_events.users_param]=unique%5E_users&f[career_site_events.all_users_param]=unique%5E_users&f[career_site_events.users_diff_param]=unique%5E_users&f[career_site_events.utm_campaign]=&f[employer_branding_budget.currency_rate]=usd&f[career_site_events.campaigns]=&f[career_site_events.account_id]=&f[career_site_events.sub_account_id]=&f[career_site_events.pixel_config]=&f[all_users_info.event_month]=2024-06&sorts=career_site_events.event_date&limit=5000&column_limit=50&dynamic_fields=%5B%7B%22category%22%3A%22table_calculation%22%2C%22expression%22%3A%22%24%7Bconversion_impact.completed_applications%7D%2F%24%7Bconversion_impact.total_completed_applications%7D%22%2C%22label%22%3A%22Application+impact+percent%22%2C%22value_format%22%3Anull%2C%22value_format_name%22%3A%22percent_0%22%2C%22_kind_hint%22%3A%22measure%22%2C%22table_calculation%22%3A%22application_impact_percent%22%2C%22_type_hint%22%3A%22number%22%7D%2C%7B%22category%22%3A%22table_calculation%22%2C%22expression%22%3A%22%24%7Bconversion_impact.completed_hires%7D%2F%24%7Bconversion_impact.total_completed_hires%7D%22%2C%22label%22%3A%22Hire+impact+percent%22%2C%22value_format%22%3Anull%2C%22value_format_name%22%3A%22percent_0%22%2C%22_kind_hint%22%3A%22measure%22%2C%22table_calculation%22%3A%22hire_impact_percent%22%2C%22_type_hint%22%3A%22number%22%7D%5D&dashboard_id=career-site%3A%3Acareer_site",
          "type": "drill",
          "type_label": "Drill into 2024-06",
          "type_label_prefix": "Drill into",
          "type_label_value": "2024-06"
        },
        {
          "label": "by Event Date",
          "label_prefix": "by",
          "label_value": "Event Date",
          "url": "/explore/career-site/career_site_events?fields=career_site_events.event_date,all_users_info.event_date,career_site_events.users,career_site_events.all_users,career_site_events.users_diff,engagement_conversion_events.completed_applications,engagement_conversion_events.hires_impacted,employer_branding_budget.currency,employer_branding_budget.total_value,career_site_events.utm_source,career_site_events.total_event_count,conversion_impact.total_completed_hires,conversion_impact.completed_hires,conversion_impact.total_completed_applications,conversion_impact.completed_applications&f[career_site_events.event_date_filter]=this+month&f[career_site_events.website_id]=&f[career_site_events.users_param]=unique%5E_users&f[career_site_events.all_users_param]=unique%5E_users&f[career_site_events.users_diff_param]=unique%5E_users&f[career_site_events.utm_campaign]=&f[employer_branding_budget.currency_rate]=usd&f[career_site_events.campaigns]=&f[career_site_events.account_id]=&f[career_site_events.sub_account_id]=&f[career_site_events.pixel_config]=&f[all_users_info.event_month]=2024-06&sorts=career_site_events.event_date&limit=5000&column_limit=50&dynamic_fields=%5B%7B%22category%22%3A%22table_calculation%22%2C%22expression%22%3A%22%24%7Bconversion_impact.completed_applications%7D%2F%24%7Bconversion_impact.total_completed_applications%7D%22%2C%22label%22%3A%22Application+impact+percent%22%2C%22value_format%22%3Anull%2C%22value_format_name%22%3A%22percent_0%22%2C%22_kind_hint%22%3A%22measure%22%2C%22table_calculation%22%3A%22application_impact_percent%22%2C%22_type_hint%22%3A%22number%22%7D%2C%7B%22category%22%3A%22table_calculation%22%2C%22expression%22%3A%22%24%7Bconversion_impact.completed_hires%7D%2F%24%7Bconversion_impact.total_completed_hires%7D%22%2C%22label%22%3A%22Hire+impact+percent%22%2C%22value_format%22%3Anull%2C%22value_format_name%22%3A%22percent_0%22%2C%22_kind_hint%22%3A%22measure%22%2C%22table_calculation%22%3A%22hire_impact_percent%22%2C%22_type_hint%22%3A%22number%22%7D%5D&dashboard_id=career-site%3A%3Acareer_site",
          "type": "drill",
          "type_label": "Drill into 2024-06",
          "type_label_prefix": "Drill into",
          "type_label_value": "2024-06"
        }
      ]
    },
    "employer_branding_budget.currency": {
      "value": "$"
    },
    "career_site_events.utm_source": {
      "value": "QR"
    },
    "career_site_events.users": {
      "value": 1,
      "filterable_value": "1.0"
    },
    "career_site_events.all_users": {
      "value": 458,
      "filterable_value": "458.0"
    },
    "career_site_events.users_diff": {
      "value": 0,
      "filterable_value": "0.0"
    },
    "engagement_conversion_events.completed_applications": {
      "value": 10,
      "filterable_value": "0.0"
    },
    "engagement_conversion_events.hires_impacted": {
      "value": 20,
      "filterable_value": "0.0"
    },
    "employer_branding_budget.total_value": {
      "value": 50,
      "filterable_value": "0.0"
    },
    "career_site_events.total_event_count": {
      "value": 837
    },
    "conversion_impact.total_completed_hires": {
      "value": 0,
      "filterable_value": "0.0"
    },
    "conversion_impact.completed_hires": {
      "value": 10,
      "filterable_value": "0.0"
    },
    "conversion_impact.total_completed_applications": {
      "value": 0,
      "filterable_value": "0.0"
    },
    "conversion_impact.completed_applications": {
      "value": 20,
      "filterable_value": "0.0"
    },
    "application_impact_percent": {
      "rendered": "",
      "value": 23
    },
    "hire_impact_percent": {
      "rendered": "",
      "value": 12
    }
  }
]