export const BREAKDOWN_BY_CAMPAIGN_CONFIG = {
  title: "Breakdown by campaign",
  showTitle: true,
  optionSelection: true,
  dateTargetKey: "career_site_events.event_date",
  dateValueKey: "value",
  sourceTargetKey: "career_site_events.utm_source",
  sourceValueKey: "value",
  sourceCountTargetKey: "career_site_events.total_event_count",
  sourceCountValueKey: "value",
  userCountTargetKey: "career_site_events.users",
  userCountValueKey: "value",
  lookerUrl: "https://looker.analytics.joveo.com",
  options: [
    {
      targetKey: "view_normalised_tracking_event.spend_converted",
      valueKey: "value",
      display: "All campaigns"
    },
    {
      targetKey: "view_normalised_tracking_event.spend_converted",
      valueKey: "value",
      display: "Average engaged sessions per user"
    },
    {
      targetKey: "view_normalised_tracking_event.spend_converted",
      valueKey: "value",
      display: "Average engagement time"
    },
    {
      targetKey: "view_normalised_tracking_event.spend_converted",
      valueKey: "value",
      display: "Average bounce rate"
    },
  ],
  widgetConfigs: {
    traffic: {
      showTitle: false,
      optionSelection: false,
      label: "Total unique users",
      statTargetKey: "career_site_events.users",
      statValueKey: "value",
      diffTargetKey: "all_users_info.users_diff",
      diffValueKey: "value",
      yAxisTargetKey: "career_site_events.users",
      yAxisValueKey: "value",
      xAxisTargetKey: "career_site_events.event_date",
      xAxisValueKey: "value",
      lineChartColor: "#5C6BC0",
    },
    spendAndImpact: {
      showTitle: false,
      optionSelection: false,
      spendTargetKey: "engagement_conversion_events.spend",
      spendValueKey: "value",
      applicationsTargetKey: "engagement_conversion_events.applications_impacted",
      applicationsValueKey: "value",
      hiresTargetKey: "engagement_conversion_events.hires_impacted",
      hiresValueKey: "value",
    },
    topSources: {
      showTitle: false,
      optionSelection: false,
      labelTargetKey: "career_site_events.utm_source",
      labelValueKey: "value",
      valueTargetKey: "career_site_events.total_event_count",
      valueValueKey: "value",
      colors: ["#525DC2", "#649EF5", "#59CEE0", "#ED8C8C", "#A7A7A7"]
    }
  }
}

export const BREAKDOWN_BY_CAMPAIGN_DATA = [
  {
    "career_site_events.event_date": {
      "value": "2024-05-07"
    },
    "career_site_events.utm_source": {
      "value": "Others"
    },
    "career_site_events.users": {
      "value": 3
    },
    "engagement_conversion_events.applications_impacted": {
      "value": 120
    },
    "engagement_conversion_events.hires_impacted": {
      "value": 5
    },
    "engagement_conversion_events.spend": {
      "value": 10
    },
    "career_site_events.total_event_count": {
      "value": 56
    }
  },
  {
    "career_site_events.event_date": {
      "value": "2024-05-08"
    },
    "career_site_events.utm_source": {
      "value": "Others"
    },
    "career_site_events.users": {
      "value": 62
    },
    "engagement_conversion_events.applications_impacted": {
      "value": 120
    },
    "engagement_conversion_events.hires_impacted": {
      "value": 5
    },
    "engagement_conversion_events.spend": {
      "value": 0
    },
    "career_site_events.total_event_count": {
      "value": 679
    }
  },
  {
    "career_site_events.event_date": {
      "value": "2024-05-09"
    },
    "career_site_events.utm_source": {
      "value": "Others"
    },
    "career_site_events.users": {
      "value": 53
    },
    "engagement_conversion_events.applications_impacted": {
      "value": 120
    },
    "engagement_conversion_events.hires_impacted": {
      "value": 5
    },
    "engagement_conversion_events.spend": {
      "value": 0
    },
    "career_site_events.total_event_count": {
      "value": 361
    }
  },
  {
    "career_site_events.event_date": {
      "value": "2024-05-10"
    },
    "career_site_events.utm_source": {
      "value": "Others"
    },
    "career_site_events.users": {
      "value": 56
    },
    "engagement_conversion_events.applications_impacted": {
      "value": 120
    },
    "engagement_conversion_events.hires_impacted": {
      "value": 5
    },
    "engagement_conversion_events.spend": {
      "value": 0
    },
    "career_site_events.total_event_count": {
      "value": 201
    }
  },
  {
    "career_site_events.event_date": {
      "value": "2024-05-11"
    },
    "career_site_events.utm_source": {
      "value": "Others"
    },
    "career_site_events.users": {
      "value": 49
    },
    "engagement_conversion_events.applications_impacted": {
      "value": 120
    },
    "engagement_conversion_events.hires_impacted": {
      "value": 5
    },
    "engagement_conversion_events.spend": {
      "value": 0
    },
    "career_site_events.total_event_count": {
      "value": 179
    }
  },
  {
    "career_site_events.event_date": {
      "value": "2024-05-12"
    },
    "career_site_events.utm_source": {
      "value": "Others"
    },
    "career_site_events.users": {
      "value": 32
    },
    "engagement_conversion_events.applications_impacted": {
      "value": 120
    },
    "engagement_conversion_events.hires_impacted": {
      "value": 5
    },
    "engagement_conversion_events.spend": {
      "value": 0
    },
    "career_site_events.total_event_count": {
      "value": 94
    }
  },
  {
    "career_site_events.event_date": {
      "value": "2024-05-13"
    },
    "career_site_events.utm_source": {
      "value": "test"
    },
    "career_site_events.users": {
      "value": 3
    },
    "engagement_conversion_events.applications_impacted": {
      "value": 120
    },
    "engagement_conversion_events.hires_impacted": {
      "value": 5
    },
    "engagement_conversion_events.spend": {
      "value": 0
    },
    "career_site_events.total_event_count": {
      "value": 42
    }
  },
  {
    "career_site_events.event_date": {
      "value": "2024-05-13"
    },
    "career_site_events.utm_source": {
      "value": "google_jobs_apply",
      "filterable_value": "\"google_jobs_apply\""
    },
    "career_site_events.users": {
      "value": 106
    },
    "engagement_conversion_events.applications_impacted": {
      "value": 120
    },
    "engagement_conversion_events.hires_impacted": {
      "value": 5
    },
    "engagement_conversion_events.spend": {
      "value": 0
    },
    "career_site_events.total_event_count": {
      "value": 207
    }
  },
  {
    "career_site_events.event_date": {
      "value": "2024-05-13"
    },
    "career_site_events.utm_source": {
      "value": "QR"
    },
    "career_site_events.users": {
      "value": 36
    },
    "engagement_conversion_events.applications_impacted": {
      "value": 120
    },
    "engagement_conversion_events.hires_impacted": {
      "value": 5
    },
    "engagement_conversion_events.spend": {
      "value": 0
    },
    "career_site_events.total_event_count": {
      "value": 105
    }
  },
  {
    "career_site_events.event_date": {
      "value": "2024-05-13"
    },
    "career_site_events.utm_source": {
      "value": "Others"
    },
    "career_site_events.users": {
      "value": 1163,
      "rendered": "1,163"
    },
    "engagement_conversion_events.applications_impacted": {
      "value": 120
    },
    "engagement_conversion_events.hires_impacted": {
      "value": 5
    },
    "engagement_conversion_events.spend": {
      "value": 0
    },
    "career_site_events.total_event_count": {
      "value": 3934,
      "rendered": "3,934"
    }
  },
  {
    "career_site_events.event_date": {
      "value": "2024-05-14"
    },
    "career_site_events.utm_source": {
      "value": "QR"
    },
    "career_site_events.users": {
      "value": 60
    },
    "engagement_conversion_events.applications_impacted": {
      "value": 120
    },
    "engagement_conversion_events.hires_impacted": {
      "value": 5
    },
    "engagement_conversion_events.spend": {
      "value": 0
    },
    "career_site_events.total_event_count": {
      "value": 141
    }
  },
  {
    "career_site_events.event_date": {
      "value": "2024-05-14"
    },
    "career_site_events.utm_source": {
      "value": "Others"
    },
    "career_site_events.users": {
      "value": 1695,
      "rendered": "1,695"
    },
    "engagement_conversion_events.applications_impacted": {
      "value": 120
    },
    "engagement_conversion_events.hires_impacted": {
      "value": 5
    },
    "engagement_conversion_events.spend": {
      "value": 0
    },
    "career_site_events.total_event_count": {
      "value": 5625,
      "rendered": "5,625"
    }
  },
  {
    "career_site_events.event_date": {
      "value": "2024-05-14"
    },
    "career_site_events.utm_source": {
      "value": "test"
    },
    "career_site_events.users": {
      "value": 4
    },
    "engagement_conversion_events.applications_impacted": {
      "value": 120
    },
    "engagement_conversion_events.hires_impacted": {
      "value": 5
    },
    "engagement_conversion_events.spend": {
      "value": 0
    },
    "career_site_events.total_event_count": {
      "value": 27
    }
  },
  {
    "career_site_events.event_date": {
      "value": "2024-05-14"
    },
    "career_site_events.utm_source": {
      "value": "google_jobs_apply",
      "filterable_value": "\"google_jobs_apply\""
    },
    "career_site_events.users": {
      "value": 104
    },
    "engagement_conversion_events.applications_impacted": {
      "value": 120
    },
    "engagement_conversion_events.hires_impacted": {
      "value": 5
    },
    "engagement_conversion_events.spend": {
      "value": 0
    },
    "career_site_events.total_event_count": {
      "value": 179
    }
  },
  {
    "career_site_events.event_date": {
      "value": "2024-05-15"
    },
    "career_site_events.utm_source": {
      "value": "Others"
    },
    "career_site_events.users": {
      "value": 1578,
      "rendered": "1,578"
    },
    "engagement_conversion_events.applications_impacted": {
      "value": 120
    },
    "engagement_conversion_events.hires_impacted": {
      "value": 5
    },
    "engagement_conversion_events.spend": {
      "value": 0
    },
    "career_site_events.total_event_count": {
      "value": 5198,
      "rendered": "5,198"
    }
  },
  {
    "career_site_events.event_date": {
      "value": "2024-05-15"
    },
    "career_site_events.utm_source": {
      "value": "QR"
    },
    "career_site_events.users": {
      "value": 58
    },
    "engagement_conversion_events.applications_impacted": {
      "value": 120
    },
    "engagement_conversion_events.hires_impacted": {
      "value": 5
    },
    "engagement_conversion_events.spend": {
      "value": 0
    },
    "career_site_events.total_event_count": {
      "value": 119
    }
  },
  {
    "career_site_events.event_date": {
      "value": "2024-05-15"
    },
    "career_site_events.utm_source": {
      "value": "google_jobs_apply",
      "filterable_value": "\"google_jobs_apply\""
    },
    "career_site_events.users": {
      "value": 89
    },
    "engagement_conversion_events.applications_impacted": {
      "value": 120
    },
    "engagement_conversion_events.hires_impacted": {
      "value": 5
    },
    "engagement_conversion_events.spend": {
      "value": 0
    },
    "career_site_events.total_event_count": {
      "value": 138
    }
  },
  {
    "career_site_events.event_date": {
      "value": "2024-05-16"
    },
    "career_site_events.utm_source": {
      "value": "google_jobs_apply",
      "filterable_value": "\"google_jobs_apply\""
    },
    "career_site_events.users": {
      "value": 97
    },
    "engagement_conversion_events.applications_impacted": {
      "value": 120
    },
    "engagement_conversion_events.hires_impacted": {
      "value": 5
    },
    "engagement_conversion_events.spend": {
      "value": 0
    },
    "career_site_events.total_event_count": {
      "value": 161
    }
  },
  {
    "career_site_events.event_date": {
      "value": "2024-05-16"
    },
    "career_site_events.utm_source": {
      "value": "QR"
    },
    "career_site_events.users": {
      "value": 60
    },
    "engagement_conversion_events.applications_impacted": {
      "value": 120
    },
    "engagement_conversion_events.hires_impacted": {
      "value": 5
    },
    "engagement_conversion_events.spend": {
      "value": 0
    },
    "career_site_events.total_event_count": {
      "value": 125
    }
  },
  {
    "career_site_events.event_date": {
      "value": "2024-05-16"
    },
    "career_site_events.utm_source": {
      "value": "Others"
    },
    "career_site_events.users": {
      "value": 1378,
      "rendered": "1,378"
    },
    "engagement_conversion_events.applications_impacted": {
      "value": 120
    },
    "engagement_conversion_events.hires_impacted": {
      "value": 5
    },
    "engagement_conversion_events.spend": {
      "value": 0
    },
    "career_site_events.total_event_count": {
      "value": 4196,
      "rendered": "4,196"
    }
  },
  {
    "career_site_events.event_date": {
      "value": "2024-05-17"
    },
    "career_site_events.utm_source": {
      "value": "google_jobs_apply",
      "filterable_value": "\"google_jobs_apply\""
    },
    "career_site_events.users": {
      "value": 79
    },
    "engagement_conversion_events.applications_impacted": {
      "value": 120
    },
    "engagement_conversion_events.hires_impacted": {
      "value": 5
    },
    "engagement_conversion_events.spend": {
      "value": 0
    },
    "career_site_events.total_event_count": {
      "value": 116
    }
  },
  {
    "career_site_events.event_date": {
      "value": "2024-05-17"
    },
    "career_site_events.utm_source": {
      "value": "Others"
    },
    "career_site_events.users": {
      "value": 1380,
      "rendered": "1,380"
    },
    "engagement_conversion_events.applications_impacted": {
      "value": 120
    },
    "engagement_conversion_events.hires_impacted": {
      "value": 5
    },
    "engagement_conversion_events.spend": {
      "value": 0
    },
    "career_site_events.total_event_count": {
      "value": 4613,
      "rendered": "4,613"
    }
  },
  {
    "career_site_events.event_date": {
      "value": "2024-05-17"
    },
    "career_site_events.utm_source": {
      "value": "QR"
    },
    "career_site_events.users": {
      "value": 54
    },
    "engagement_conversion_events.applications_impacted": {
      "value": 120
    },
    "engagement_conversion_events.hires_impacted": {
      "value": 5
    },
    "engagement_conversion_events.spend": {
      "value": 0
    },
    "career_site_events.total_event_count": {
      "value": 109
    }
  },
  {
    "career_site_events.event_date": {
      "value": "2024-05-18"
    },
    "career_site_events.utm_source": {
      "value": "google_jobs_apply",
      "filterable_value": "\"google_jobs_apply\""
    },
    "career_site_events.users": {
      "value": 72
    },
    "engagement_conversion_events.applications_impacted": {
      "value": 120
    },
    "engagement_conversion_events.hires_impacted": {
      "value": 5
    },
    "engagement_conversion_events.spend": {
      "value": 0
    },
    "career_site_events.total_event_count": {
      "value": 99
    }
  },
  {
    "career_site_events.event_date": {
      "value": "2024-05-18"
    },
    "career_site_events.utm_source": {
      "value": "Others"
    },
    "career_site_events.users": {
      "value": 1071,
      "rendered": "1,071"
    },
    "engagement_conversion_events.applications_impacted": {
      "value": 120
    },
    "engagement_conversion_events.hires_impacted": {
      "value": 5
    },
    "engagement_conversion_events.spend": {
      "value": 0
    },
    "career_site_events.total_event_count": {
      "value": 3329,
      "rendered": "3,329"
    }
  },
  {
    "career_site_events.event_date": {
      "value": "2024-05-18"
    },
    "career_site_events.utm_source": {
      "value": "QR"
    },
    "career_site_events.users": {
      "value": 50
    },
    "engagement_conversion_events.applications_impacted": {
      "value": 120
    },
    "engagement_conversion_events.hires_impacted": {
      "value": 5
    },
    "engagement_conversion_events.spend": {
      "value": 0
    },
    "career_site_events.total_event_count": {
      "value": 83
    }
  },
  {
    "career_site_events.event_date": {
      "value": "2024-05-19"
    },
    "career_site_events.utm_source": {
      "value": "google_jobs_apply",
      "filterable_value": "\"google_jobs_apply\""
    },
    "career_site_events.users": {
      "value": 97
    },
    "engagement_conversion_events.applications_impacted": {
      "value": 120
    },
    "engagement_conversion_events.hires_impacted": {
      "value": 5
    },
    "engagement_conversion_events.spend": {
      "value": 0
    },
    "career_site_events.total_event_count": {
      "value": 148
    }
  },
  {
    "career_site_events.event_date": {
      "value": "2024-05-19"
    },
    "career_site_events.utm_source": {
      "value": "Others"
    },
    "career_site_events.users": {
      "value": 944
    },
    "engagement_conversion_events.applications_impacted": {
      "value": 120
    },
    "engagement_conversion_events.hires_impacted": {
      "value": 5
    },
    "engagement_conversion_events.spend": {
      "value": 0
    },
    "career_site_events.total_event_count": {
      "value": 2978,
      "rendered": "2,978"
    }
  },
  {
    "career_site_events.event_date": {
      "value": "2024-05-19"
    },
    "career_site_events.utm_source": {
      "value": "QR"
    },
    "career_site_events.users": {
      "value": 21
    },
    "engagement_conversion_events.applications_impacted": {
      "value": 120
    },
    "engagement_conversion_events.hires_impacted": {
      "value": 5
    },
    "engagement_conversion_events.spend": {
      "value": 0
    },
    "career_site_events.total_event_count": {
      "value": 40
    }
  },
  {
    "career_site_events.event_date": {
      "value": "2024-05-20"
    },
    "career_site_events.utm_source": {
      "value": "google_jobs_apply",
      "filterable_value": "\"google_jobs_apply\""
    },
    "career_site_events.users": {
      "value": 111
    },
    "engagement_conversion_events.applications_impacted": {
      "value": 120
    },
    "engagement_conversion_events.hires_impacted": {
      "value": 5
    },
    "engagement_conversion_events.spend": {
      "value": 0
    },
    "career_site_events.total_event_count": {
      "value": 160
    }
  },
  {
    "career_site_events.event_date": {
      "value": "2024-05-20"
    },
    "career_site_events.utm_source": {
      "value": "QR"
    },
    "career_site_events.users": {
      "value": 27
    },
    "engagement_conversion_events.applications_impacted": {
      "value": 120
    },
    "engagement_conversion_events.hires_impacted": {
      "value": 5
    },
    "engagement_conversion_events.spend": {
      "value": 0
    },
    "career_site_events.total_event_count": {
      "value": 43
    }
  },
  {
    "career_site_events.event_date": {
      "value": "2024-05-20"
    },
    "career_site_events.utm_source": {
      "value": "Others"
    },
    "career_site_events.users": {
      "value": 1194,
      "rendered": "1,194"
    },
    "engagement_conversion_events.applications_impacted": {
      "value": 120
    },
    "engagement_conversion_events.hires_impacted": {
      "value": 5
    },
    "engagement_conversion_events.spend": {
      "value": 0
    },
    "career_site_events.total_event_count": {
      "value": 3923,
      "rendered": "3,923"
    }
  },
  {
    "career_site_events.event_date": {
      "value": "2024-05-21"
    },
    "career_site_events.utm_source": {
      "value": "google_jobs_apply",
      "filterable_value": "\"google_jobs_apply\""
    },
    "career_site_events.users": {
      "value": 125
    },
    "engagement_conversion_events.applications_impacted": {
      "value": 120
    },
    "engagement_conversion_events.hires_impacted": {
      "value": 5
    },
    "engagement_conversion_events.spend": {
      "value": 0
    },
    "career_site_events.total_event_count": {
      "value": 202
    }
  },
  {
    "career_site_events.event_date": {
      "value": "2024-05-21"
    },
    "career_site_events.utm_source": {
      "value": "QR"
    },
    "career_site_events.users": {
      "value": 49
    },
    "engagement_conversion_events.applications_impacted": {
      "value": 120
    },
    "engagement_conversion_events.hires_impacted": {
      "value": 5
    },
    "engagement_conversion_events.spend": {
      "value": 0
    },
    "career_site_events.total_event_count": {
      "value": 106
    }
  },
  {
    "career_site_events.event_date": {
      "value": "2024-05-21"
    },
    "career_site_events.utm_source": {
      "value": "Others"
    },
    "career_site_events.users": {
      "value": 1500,
      "rendered": "1,500"
    },
    "engagement_conversion_events.applications_impacted": {
      "value": 120
    },
    "engagement_conversion_events.hires_impacted": {
      "value": 5
    },
    "engagement_conversion_events.spend": {
      "value": 0
    },
    "career_site_events.total_event_count": {
      "value": 5212,
      "rendered": "5,212"
    }
  },
  {
    "career_site_events.event_date": {
      "value": "2024-05-22"
    },
    "career_site_events.utm_source": {
      "value": "QR"
    },
    "career_site_events.users": {
      "value": 7
    },
    "engagement_conversion_events.applications_impacted": {
      "value": 120
    },
    "engagement_conversion_events.hires_impacted": {
      "value": 5
    },
    "engagement_conversion_events.spend": {
      "value": 0
    },
    "career_site_events.total_event_count": {
      "value": 12
    }
  },
  {
    "career_site_events.event_date": {
      "value": "2024-05-22"
    },
    "career_site_events.utm_source": {
      "value": "google_jobs_apply",
      "filterable_value": "\"google_jobs_apply\""
    },
    "career_site_events.users": {
      "value": 26
    },
    "engagement_conversion_events.applications_impacted": {
      "value": 120
    },
    "engagement_conversion_events.hires_impacted": {
      "value": 5
    },
    "engagement_conversion_events.spend": {
      "value": 0
    },
    "career_site_events.total_event_count": {
      "value": 38
    }
  },
  {
    "career_site_events.event_date": {
      "value": "2024-05-22"
    },
    "career_site_events.utm_source": {
      "value": "Others"
    },
    "career_site_events.users": {
      "value": 425
    },
    "engagement_conversion_events.applications_impacted": {
      "value": 120
    },
    "engagement_conversion_events.hires_impacted": {
      "value": 5
    },
    "engagement_conversion_events.spend": {
      "value": 0
    },
    "career_site_events.total_event_count": {
      "value": 1122,
      "rendered": "1,122"
    }
  }
]
