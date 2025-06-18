export const overviewData = [
   {
       "unified_overview.prev_current": "Current",
       "unified_overview.total_jobs": 251506,
       "unified_overview.total_hires": 26,
       "unified_overview.fill_rate": 0.002295446428571429,
       "total_jobs_diff": "",
       "hires_diff": "",
       "fill_rate_diff": ""
   },
   {
       "unified_overview.prev_current": "Current",
       "unified_overview.total_jobs": 251859,
       "unified_overview.total_hires": "6",
       "unified_overview.fill_rate": "0%",
       "total_jobs_diff": "0.14%",
       "hires_diff": "-76.92%",
       "fill_rate_diff": "-77.17%"
   }
]

export const overviewConfig = {
    "showTitle": true,
    "title": "Overview",
    "prevCurrentTargetKey": "unified_overview.prev_current",
    "prevCurrentValueKey": "value",
    "parseDiffFromPrevious": true,
    "diffType": "normal",
    "metrics": [
        {
            "title": "Impressions",
            "metricKey": "unified_overview.total_jobs",
            "icon": "eye-outlined",
            "diffKey": "total_jobs_diff",
            "showDecimal": false
        },
        {
            "title": "Clicks",
            "metricKey": "unified_overview.total_hires",
            "icon": "clicks-outlined",
            "diffKey": "hires_diff",
            "showDecimal": false
        },
        {
            "title": "Applies",
            "metricKey": "unified_overview.fill_rate",
            "icon": "cpc-orange",
            "diffKey": "fill_rate_diff",
            "showDecimal": false
        },
        {
            "title": "Hires",
            "metricKey": "unified_overview.fill_rate",
            "icon": "hires-blue",
            "diffKey": "fill_rate_diff",
            "showDecimal": false
        },
    ]
}

export const costOverviewData = [
    {
        "hiring_overview.prev_current": "Previous",
        "hiring_overview.event_date": "2025-05-16",
        "hiring_overview.time_to_fill": 279.85286285714284,
        "hiring_overview.time_to_hire": 695.673912,
        "hiring_overview.offer_acceptance_rate": 10,
        "time_to_fill": "11 days, 15 hours",
        "time_to_hire": "28 days, 23 hours"
    },
    {
        "hiring_overview.prev_current": "Current",
        "hiring_overview.event_date": "2025-05-17",
        "hiring_overview.time_to_fill": 283.095552,
        "hiring_overview.time_to_hire": 695.673912,
        "hiring_overview.offer_acceptance_rate": 20,
        "time_to_fill": "11 days, 19 hours",
        "time_to_hire": "28 days, 23 hours"
    },
    {
        "hiring_overview.prev_current": "Current",
        "hiring_overview.event_date": "2025-05-18",
        "hiring_overview.time_to_fill": 258.52847085714285,
        "hiring_overview.time_to_hire": 741.3167639999999,
        "hiring_overview.offer_acceptance_rate": 40,
        "time_to_fill": "10 days, 18 hours",
        "time_to_hire": "30 days, 21 hours"
    },
]

export const costOverviewConfig = {
    "showTitle": true,
    "title": "Cost overview",
    "singleRecord": true,
    "recordPosition": "last",
    "descriptionSuffix": " from previous period",
    "iconHeight": 24,
    "iconWidth": 24,
    "isDiffIconRequired": true,
    "descriptionDefaultText": "No change from previous period",
    "parseDiffFromPrevious": true,
    "prevCurrentKey": "hiring_overview.prev_current",
    "xAxisKey": "hiring_overview.event_date",
    "dataConfig": [
        {
            "title": "Total spend",
            "metricKey": "hiring_overview.time_to_fill",
            "type": "averageDays",
            "diffType": "reverse"
        },
        {
            "title": "CPA",
            "metricKey": "hiring_overview.time_to_hire",
            "type": "averageDays",
            "diffType": "reverse"
        },
        {
            "title": "CPH",
            "metricKey": "hiring_overview.offer_acceptance_rate",
            "type": "averagePercentage",
            "diffType": "normal"
        },
        {
            "title": "CPM",
            "metricKey": "hiring_overview.offer_acceptance_rate",
            "type": "averagePercentage",
            "diffType": "normal"
        }
    ],
    "orientation": "vertical"
}

export const campaignOverviewData = [
    {
        "spend_overview.spend_source": "Facebook",
        "spend_overview.currency": "$",
        "spend_overview.total_spend": 2296782.3000000003
    },
    {
        "spend_overview.spend_source": "Google",
        "spend_overview.currency": "$",
        "spend_overview.total_spend": 2296782.3000000003
    },
    {
        "spend_overview.spend_source": "Tiktok",
        "spend_overview.currency": "$",
        "spend_overview.total_spend": 2296782.3000000003
    },
]

export const campaignOverviewConfig = {
    "showTitle": true,
    "title": "Campaign overview by",
    "label": "Spend",
    "labelKey": "spend_overview.spend_source",
    "metricKey": "spend_overview.total_spend",
    "optionSelection": true,
    "colors": [
        "#649EF5",
        "#59CEE0",
        "#303F9F",
        "#ED8C8C",
        "#A7A7A7"
    ],
    "filters": [
      {
          "name": "filter1",
          "isTrigger": true,
          "updateKey": "breakdown_by_cs.medium_param",
          "optionIdKey": "key",
          "optionValueKey": "display",
          "options": [
              {
                  "display": "Channel",
                  "key": "channel"
              },
              {
                  "display": "Category",
                  "key": "category"
              },
              {
                  "display": "Strategy",
                  "key": "strategy"
              },
              {
                  "display": "Local vs Non-Local",
                  "key": "local_vs_non_local"
              },
              {
                  "display": "Media type",
                  "key": "media_type"
              }
          ]
      },
      {
          "name": "filter2",
          "updateKey": "location_wise_change.client_name",
          "optionIdKey": "key",
          "optionValueKey": "display",
          "options": [
              {
                  "display": "Impressions",
                  "key": "impressions"
              },
              {
                  "display": "Clicks",
                  "key": "clicks"
              },
              {
                  "display": "Applies",
                  "key": "applies"
              },
              {
                  "display": "Hires",
                  "key": "hires"
              }
          ]
      }
    ],
    "orientation": "horizontal"
}

export const compareWidgetData = [
    {
        "Date": "2025-05-01",
        "Clicks": 55407,
        "Applies": 8404,
        "Hires": 4,
        "Sponsored Jobs Count": 438505,
        "CTA (%)": "15.17%",
        "Spend": 34595.41,
        "Currency": "$",
        "Total Jobs Count": 3061775,
        "CPA": 4.12,
        "Target CPA": 11.82
    },
    {
        "Date": "2025-05-02",
        "Clicks": 48425,
        "Applies": 7345,
        "Hires": 7,
        "Sponsored Jobs Count": 735648,
        "CTA (%)": "15.17%",
        "Spend": 39074.2,
        "Currency": "$",
        "Total Jobs Count": 3719769,
        "CPA": 5.32,
        "Target CPA": 15.21
    },
    {
        "Date": "2025-05-03",
        "Clicks": 38208,
        "Applies": 5190,
        "Hires": 1,
        "Sponsored Jobs Count": 837205,
        "CTA (%)": "13.58%",
        "Spend": 33421.48,
        "Currency": "$",
        "Total Jobs Count": 4198237,
        "CPA": 6.44,
        "Target CPA": 16.43
    },
    {
        "Date": "2025-05-04",
        "Clicks": 36691,
        "Applies": 5176,
        "Hires": 1,
        "Sponsored Jobs Count": 843117,
        "CTA (%)": "14.11%",
        "Spend": 26774.23,
        "Currency": "$",
        "Total Jobs Count": 4211799,
        "CPA": 5.17,
        "Target CPA": 16.22
    },
    {
        "Date": "2025-05-05",
        "Clicks": 61614,
        "Applies": 8956,
        "Hires": 6,
        "Sponsored Jobs Count": 864864,
        "CTA (%)": "14.54%",
        "Spend": 55380.47,
        "Currency": "$",
        "Total Jobs Count": 4251437,
        "CPA": 6.18,
        "Target CPA": 16.47
    },
    {
        "Date": "2025-05-06",
        "Clicks": 58568,
        "Applies": 8310,
        "Hires": 11,
        "Sponsored Jobs Count": 854392,
        "CTA (%)": "14.19%",
        "Spend": 60934.6,
        "Currency": "$",
        "Total Jobs Count": 4243995,
        "CPA": 7.33,
        "Target CPA": 17.65
    }
]

export const compareWidgetConfig = {
    "options": [
      {
        "keys": [
          "Spend",
          "Sponsored Jobs Count"
        ],
        "display": "Spend vs Sponsored Job count"
      },
      {
        "keys": [
          "Applies",
          "Sponsored Jobs Count"
        ],
        "display": "Applies vs Sponsored Job count"
      },
      {
        "keys": [
          "Clicks",
          "Sponsored Jobs Count"
        ],
        "display": "Clicks vs Sponsored Job count"
      },
      {
        "keys": [
          "Spend",
          "CTA (%)"
        ],
        "display": "Spend vs CTA"
      },
      {
        "keys": [
          "Applies",
          "CTA (%)"
        ],
        "display": "Applies vs CTA"
      },
      {
        "keys": [
          "Sponsored Jobs Count",
          "Total Jobs Count"
        ],
        "display": "Sponsored Job count vs Total Job count"
      },
      {
        "keys": [
          "CPA",
          "Target CPA"
        ],
        "display": "CPA vs Target CPA"
      }
    ],
    "filterTargets": [
      {
        "name": "timeFilter",
        "target": "Date",
        "value": "value"
      },
      {
        "name": "weekStartDay",
        "target": "Week Start Day",
        "value": "value"
      }
    ],
    "showTitle": true,
    "title": "Compare by",
    "optionSelection": true,
    "plotRatio": true,
    "legends": false,
    "viewMore": true,
    "viewMoreDbKey": "comparisonAnalysis",
    "xAxisKey": "Date",
    "xAxisKeyType": "date",
    "multiColor": false,
    "timeFilter": true,
    "timeFilterUpdateKey": "compareDatePeriod"
  }

  export const performanceWidgetConfig = {
    "options": [
      {
        "keys": [
          "Spend",
          "Sponsored Jobs Count"
        ],
        "display": "Spend vs Sponsored Job count"
      },
      {
        "keys": [
          "Applies",
          "Sponsored Jobs Count"
        ],
        "display": "Applies vs Sponsored Job count"
      },
      {
        "keys": [
          "Clicks",
          "Sponsored Jobs Count"
        ],
        "display": "Clicks vs Sponsored Job count"
      },
      {
        "keys": [
          "Spend",
          "CTA (%)"
        ],
        "display": "Spend vs CTA"
      },
      {
        "keys": [
          "Applies",
          "CTA (%)"
        ],
        "display": "Applies vs CTA"
      },
      {
        "keys": [
          "Sponsored Jobs Count",
          "Total Jobs Count"
        ],
        "display": "Sponsored Job count vs Total Job count"
      },
      {
        "keys": [
          "CPA",
          "Target CPA"
        ],
        "display": "CPA vs Target CPA"
      }
    ],
    "filterTargets": [
      {
        "name": "timeFilter",
        "target": "Date",
        "value": "value"
      },
      {
        "name": "weekStartDay",
        "target": "Week Start Day",
        "value": "value"
      }
    ],
    "showTitle": true,
    "title": "Performance by",
    "optionSelection": true,
    "plotRatio": true,
    "legends": false,
    "viewMore": true,
    "viewMoreDbKey": "comparisonAnalysis",
    "xAxisKey": "Date",
    "xAxisKeyType": "date",
    "multiColor": false,
    "timeFilter": true,
    "timeFilterUpdateKey": "compareDatePeriod"
  }

export const geographicDistributionData = [
  {
      "Prev Current": "Previous",
      "Event Country": "United States",
      "Event State": "Georgia",
      "Hc Key": "us-ga",
      "Unique Visitors": 6,
      "Unique Visitors Diff": null,
      "Total Visitors": 9,
      "Total Visitors Diff": null,
      "New Visitors": 1,
      "New Visitors Diff": null,
      "Returning Visitors": 1,
      "Returning Visitors Diff": null,
      "Total Conversions": 0,
      "Total Conversions Diff": null,
  },
  {
      "Prev Current": "Current",
      "Event Country": "United States",
      "Event State": "Tennessee",
      "Hc Key": "us-tn",
      "Unique Visitors": 2,
      "Unique Visitors Diff": null,
      "Total Visitors": 3,
      "Total Visitors Diff": null,
      "New Visitors": 2,
      "New Visitors Diff": null,
      "Returning Visitors": 1,
      "Returning Visitors Diff": null,
      "Total Conversions": 0,
      "Total Conversions Diff": null,
  }
]

export const geographicDistributionConfig = {
  "showTitle": true,
  "title": "Geographic",
  "optionSelection": true,
  "countrySelection": true,
  "countryKey": "Event Country",
  "stateKey": "Event State",
  "hcKey": "Hc Key",
  "viewMore": false,
  "showLegends": true,
  "isPrevCurrent": true,
  "prevCurrentKey": "Prev Current",
  "progressBarColor": "#3F51B5",
  "showBanner": true,
  "legendsTableColumns": [
      {
          "display": "State",
          "filterType": "normal",
          "metricKey": "Event State",
          "type": "string",
          "columnWidth": "20%",
          "textAlign": "left"
      },
      {
          "display": "dynamicTitle",
          "filterType": "metricFilter",
          "metricKey": "Unique Visitors",
          "type": "number",
          "isProgressValue": true,
          "columnWidth": "50%",
          "textAlign": "right"
      },
      {
          "display": "Trend",
          "filterType": "metricFilter",
          "metricKey": "Unique Visitors Diff",
          "type": "diff",
          "diffType": "percentage",
          "columnWidth": "30%",
          "textAlign": "right"
      }
  ],
  "options": [
      {
          "metricKey": "Unique Visitors",
          "display": "Unique visitors",
          "diffKey": "Unique Visitors Diff"
      },
      {
          "metricKey": "Total Visitors",
          "display": "Total visitors",
          "diffKey": "Total Visitors Diff"
      },
      {
          "metricKey": "New Visitors",
          "display": "New visitors",
          "diffKey": "New Visitors Diff"
      },
      {
          "metricKey": "Returning Visitors",
          "display": "Returning visitors",
          "diffKey": "Returning Visitors Diff"
      },
      {
          "metricKey": "Total Conversions",
          "display": "Total conversions",
          "diffKey": "Total Conversions Diff"
      }
  ],
  "lookerFilters": [
      {
          "key": "defaultCountry",
          "filterKey": "Event Country"
      }
  ],
  "chartHeight": 280
}