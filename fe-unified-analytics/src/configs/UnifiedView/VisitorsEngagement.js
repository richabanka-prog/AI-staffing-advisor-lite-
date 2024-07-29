export const VISITORS_ENGAGEMENT_CONFIG = {
  "showTitle": false,
  "scoreTargetKeyVisitors": "visitors.total_visitors",
  "scoreTargetKeyEngagement": "engagement.engagement_score",
  "scoreValueKey": "value",
  "scoreParseTypeVisitors": "sum",
  "xAxisTargetKey": "engagement.event_date",
  "xAxisValueKey": "value",
  "scoreLabelVisitors": "Total visitors",
  "scoreLabelEngagement": "Score",
  colors: ["#4DCFE1", "#5C6BC0", "#64B4F6", "#4DCFE1", "#5C6BC0"],
  dataMap: [
    {
      "label": "Career site",
      "dataTargetKey": "visitors.career_site_visit",
      "dataValueKey": "value"
    },
    {
      "label": "Job site",
      "dataTargetKey": "visitors.job_site_visit",
      "dataValueKey": "value"
    }
  ],
  "statsConfig": [
    {
      "label": "Directly landing on career site",
      "targetKey": "engagement.engagement_organic",
      "valueKey": "value"
    },
    {
      "label": "Through programmatic",
      "targetKey": "engagement.engagement_programmatic",
      "valueKey": "value"
    },
    {
      "label": "Through CRM",
      "targetKey": "engagement.engagement_crm",
      "valueKey": "value"
    },
  ]
}

export const VISITORS_ENGAGEMENT_DATA = [
  {
    "engagement.event_date": {
      "value": "2024-07-01"
    },
    "visitors.career_site_visit": {
      "value": 676
    },
    "visitors.job_site_visit": {
      "value": 1497,
      "rendered": "1,497"
    },
    "visitors.total_visitors": {
      "value": 2169,
      "rendered": "2,169"
    },
    "engagement.engagement_organic": {
      "value": 100,
      "rendered": "100",
      "filterable_value": "100.0"
    },
    "engagement.engagement_programmatic": {
      "value": null,
      "filterable_value": "NULL"
    },
    "engagement.engagement_crm": {
      "value": 0.009123,
      "rendered": "0"
    },
    "engagement.engagement_score": {
      "value": 66.66970766666667,
      "rendered": "67"
    }
  },
  {
    "engagement.event_date": {
      "value": "2024-07-02"
    },
    "visitors.career_site_visit": {
      "value": 724
    },
    "visitors.job_site_visit": {
      "value": 1994,
      "rendered": "1,994"
    },
    "visitors.total_visitors": {
      "value": 2718,
      "rendered": "2,718"
    },
    "engagement.engagement_organic": {
      "value": 100,
      "rendered": "100",
      "filterable_value": "100.0"
    },
    "engagement.engagement_programmatic": {
      "value": null,
      "filterable_value": "NULL"
    },
    "engagement.engagement_crm": {
      "value": 0.78262025,
      "rendered": "1"
    },
    "engagement.engagement_score": {
      "value": 63.64607733333334,
      "rendered": "64"
    }
  },
  {
    "engagement.event_date": {
      "value": "2024-07-03"
    },
    "visitors.career_site_visit": {
      "value": 787
    },
    "visitors.job_site_visit": {
      "value": 2368,
      "rendered": "2,368"
    },
    "visitors.total_visitors": {
      "value": 3154,
      "rendered": "3,154"
    },
    "engagement.engagement_organic": {
      "value": 100,
      "rendered": "100",
      "filterable_value": "100.0"
    },
    "engagement.engagement_programmatic": {
      "value": null,
      "filterable_value": "NULL"
    },
    "engagement.engagement_crm": {
      "value": 19.709001166666667,
      "rendered": "20"
    },
    "engagement.engagement_score": {
      "value": 71.04869188888888,
      "rendered": "71"
    }
  },
  {
    "engagement.event_date": {
      "value": "2024-07-04"
    },
    "visitors.career_site_visit": {
      "value": 701
    },
    "visitors.job_site_visit": {
      "value": 1884,
      "rendered": "1,884"
    },
    "visitors.total_visitors": {
      "value": 2585,
      "rendered": "2,585"
    },
    "engagement.engagement_organic": {
      "value": 100,
      "rendered": "100",
      "filterable_value": "100.0"
    },
    "engagement.engagement_programmatic": {
      "value": null,
      "filterable_value": "NULL"
    },
    "engagement.engagement_crm": {
      "value": 15.435026625,
      "rendered": "15"
    },
    "engagement.engagement_score": {
      "value": 70.17094416666666,
      "rendered": "70"
    }
  },
  {
    "engagement.event_date": {
      "value": "2024-07-05"
    },
    "visitors.career_site_visit": {
      "value": 562
    },
    "visitors.job_site_visit": {
      "value": 1625,
      "rendered": "1,625"
    },
    "visitors.total_visitors": {
      "value": 2187,
      "rendered": "2,187"
    },
    "engagement.engagement_organic": {
      "value": 93.57142773333334,
      "rendered": "94"
    },
    "engagement.engagement_programmatic": {
      "value": null,
      "filterable_value": "NULL"
    },
    "engagement.engagement_crm": {
      "value": 32.3480213,
      "rendered": "32"
    },
    "engagement.engagement_score": {
      "value": 72.27961197333333,
      "rendered": "72"
    }
  },
  {
    "engagement.event_date": {
      "value": "2024-07-06"
    },
    "visitors.career_site_visit": {
      "value": 527
    },
    "visitors.job_site_visit": {
      "value": 1226,
      "rendered": "1,226"
    },
    "visitors.total_visitors": {
      "value": 1753,
      "rendered": "1,753"
    },
    "engagement.engagement_organic": {
      "value": 94.64285644444446,
      "rendered": "95"
    },
    "engagement.engagement_programmatic": {
      "value": null,
      "filterable_value": "NULL"
    },
    "engagement.engagement_crm": {
      "value": 27.692913166666667,
      "rendered": "28"
    },
    "engagement.engagement_score": {
      "value": 70.52750147777778,
      "rendered": "71"
    }
  },
  {
    "engagement.event_date": {
      "value": "2024-07-07"
    },
    "visitors.career_site_visit": {
      "value": 423
    },
    "visitors.job_site_visit": {
      "value": 1188,
      "rendered": "1,188"
    },
    "visitors.total_visitors": {
      "value": 1611,
      "rendered": "1,611"
    },
    "engagement.engagement_organic": {
      "value": 95.40816266666668,
      "rendered": "95"
    },
    "engagement.engagement_programmatic": {
      "value": null,
      "filterable_value": "NULL"
    },
    "engagement.engagement_crm": {
      "value": 23.736782714285713,
      "rendered": "24"
    },
    "engagement.engagement_score": {
      "value": 69.02357269523809,
      "rendered": "69"
    }
  },
  {
    "engagement.event_date": {
      "value": "2024-07-08"
    },
    "visitors.career_site_visit": {
      "value": 665
    },
    "visitors.job_site_visit": {
      "value": 1771,
      "rendered": "1,771"
    },
    "visitors.total_visitors": {
      "value": 2436,
      "rendered": "2,436"
    },
    "engagement.engagement_organic": {
      "value": 95.98214233333334,
      "rendered": "96"
    },
    "engagement.engagement_programmatic": {
      "value": null,
      "filterable_value": "NULL"
    },
    "engagement.engagement_crm": {
      "value": 21.4758619375,
      "rendered": "21"
    },
    "engagement.engagement_score": {
      "value": 68.17809693333334,
      "rendered": "68"
    }
  },
  {
    "engagement.event_date": {
      "value": "2024-07-09"
    },
    "visitors.career_site_visit": {
      "value": 701
    },
    "visitors.job_site_visit": {
      "value": 1656,
      "rendered": "1,656"
    },
    "visitors.total_visitors": {
      "value": 2356,
      "rendered": "2,356"
    },
    "engagement.engagement_organic": {
      "value": 93.6507931851852,
      "rendered": "94"
    },
    "engagement.engagement_programmatic": {
      "value": null,
      "filterable_value": "NULL"
    },
    "engagement.engagement_crm": {
      "value": 30.200766166666668,
      "rendered": "30"
    },
    "engagement.engagement_score": {
      "value": 69.86201208888889,
      "rendered": "70"
    }
  },
  {
    "engagement.event_date": {
      "value": "2024-07-10"
    },
    "visitors.career_site_visit": {
      "value": 602
    },
    "visitors.job_site_visit": {
      "value": 1479,
      "rendered": "1,479"
    },
    "visitors.total_visitors": {
      "value": 2081,
      "rendered": "2,081"
    },
    "engagement.engagement_organic": {
      "value": 94.28571386666667,
      "rendered": "94"
    },
    "engagement.engagement_programmatic": {
      "value": null,
      "filterable_value": "NULL"
    },
    "engagement.engagement_crm": {
      "value": 32.18073955,
      "rendered": "32"
    },
    "engagement.engagement_score": {
      "value": 70.87583088,
      "rendered": "71"
    }
  },
  {
    "engagement.event_date": {
      "value": "2024-07-11"
    },
    "visitors.career_site_visit": {
      "value": 660
    },
    "visitors.job_site_visit": {
      "value": 1626,
      "rendered": "1,626"
    },
    "visitors.total_visitors": {
      "value": 2286,
      "rendered": "2,286"
    },
    "engagement.engagement_organic": {
      "value": 94.80519442424243,
      "rendered": "95"
    },
    "engagement.engagement_programmatic": {
      "value": null,
      "filterable_value": "NULL"
    },
    "engagement.engagement_crm": {
      "value": 31.336888136363633,
      "rendered": "31"
    },
    "engagement.engagement_score": {
      "value": 70.71978712727274,
      "rendered": "71"
    }
  },
  {
    "engagement.event_date": {
      "value": "2024-07-12"
    },
    "visitors.career_site_visit": {
      "value": 526
    },
    "visitors.job_site_visit": {
      "value": 1291,
      "rendered": "1,291"
    },
    "visitors.total_visitors": {
      "value": 1817,
      "rendered": "1,817"
    },
    "engagement.engagement_organic": {
      "value": 92.8052503888889,
      "rendered": "93"
    },
    "engagement.engagement_programmatic": {
      "value": null,
      "filterable_value": "NULL"
    },
    "engagement.engagement_crm": {
      "value": 31.81995275,
      "rendered": "32"
    },
    "engagement.engagement_score": {
      "value": 69.60455361666668,
      "rendered": "70"
    }
  },
  {
    "engagement.event_date": {
      "value": "2024-07-13"
    },
    "visitors.career_site_visit": {
      "value": 399
    },
    "visitors.job_site_visit": {
      "value": 1031,
      "rendered": "1,031"
    },
    "visitors.total_visitors": {
      "value": 1430,
      "rendered": "1,430"
    },
    "engagement.engagement_organic": {
      "value": 91.27268161538463,
      "rendered": "91"
    },
    "engagement.engagement_programmatic": {
      "value": null,
      "filterable_value": "NULL"
    },
    "engagement.engagement_crm": {
      "value": 33.21841792307692,
      "rendered": "33"
    },
    "engagement.engagement_score": {
      "value": 69.15259670769231,
      "rendered": "69"
    }
  },
  {
    "engagement.event_date": {
      "value": "2024-07-14"
    },
    "visitors.career_site_visit": {
      "value": 418
    },
    "visitors.job_site_visit": {
      "value": 973
    },
    "visitors.total_visitors": {
      "value": 1391,
      "rendered": "1,391"
    },
    "engagement.engagement_organic": {
      "value": 91.8960615,
      "rendered": "92"
    },
    "engagement.engagement_programmatic": {
      "value": null,
      "filterable_value": "NULL"
    },
    "engagement.engagement_crm": {
      "value": 34.41710235714286,
      "rendered": "34"
    },
    "engagement.engagement_score": {
      "value": 69.92741122857144,
      "rendered": "70"
    }
  },
  {
    "engagement.event_date": {
      "value": "2024-07-15"
    },
    "visitors.career_site_visit": {
      "value": 650
    },
    "visitors.job_site_visit": {
      "value": 1655,
      "rendered": "1,655"
    },
    "visitors.total_visitors": {
      "value": 2305,
      "rendered": "2,305"
    },
    "engagement.engagement_organic": {
      "value": 92.43632406666667,
      "rendered": "92"
    },
    "engagement.engagement_programmatic": {
      "value": null,
      "filterable_value": "NULL"
    },
    "engagement.engagement_crm": {
      "value": 32.643275333333335,
      "rendered": "33"
    },
    "engagement.engagement_score": {
      "value": 69.47384240000001,
      "rendered": "69"
    }
  },
  {
    "engagement.event_date": {
      "value": "2024-07-16"
    },
    "visitors.career_site_visit": {
      "value": 707
    },
    "visitors.job_site_visit": {
      "value": 1512,
      "rendered": "1,512"
    },
    "visitors.total_visitors": {
      "value": 2219,
      "rendered": "2,219"
    },
    "engagement.engagement_organic": {
      "value": 92.9090538125,
      "rendered": "93"
    },
    "engagement.engagement_programmatic": {
      "value": null,
      "filterable_value": "NULL"
    },
    "engagement.engagement_crm": {
      "value": 34.6061545,
      "rendered": "35"
    },
    "engagement.engagement_score": {
      "value": 70.48296080000001,
      "rendered": "70"
    }
  },
  {
    "engagement.event_date": {
      "value": "2024-07-17"
    },
    "visitors.career_site_visit": {
      "value": 586
    },
    "visitors.job_site_visit": {
      "value": 1471,
      "rendered": "1,471"
    },
    "visitors.total_visitors": {
      "value": 2057,
      "rendered": "2,057"
    },
    "engagement.engagement_organic": {
      "value": 93.32616829411765,
      "rendered": "93"
    },
    "engagement.engagement_programmatic": {
      "value": null,
      "filterable_value": "NULL"
    },
    "engagement.engagement_crm": {
      "value": 35.51173732352942,
      "rendered": "36"
    },
    "engagement.engagement_score": {
      "value": 71.04281163529413,
      "rendered": "71"
    }
  },
  {
    "engagement.event_date": {
      "value": "2024-07-18"
    },
    "visitors.career_site_visit": {
      "value": 564
    },
    "visitors.job_site_visit": {
      "value": 1422,
      "rendered": "1,422"
    },
    "visitors.total_visitors": {
      "value": 1986,
      "rendered": "1,986"
    },
    "engagement.engagement_organic": {
      "value": 93.0895615,
      "rendered": "93"
    },
    "engagement.engagement_programmatic": {
      "value": null,
      "filterable_value": "NULL"
    },
    "engagement.engagement_crm": {
      "value": 34.723709416666665,
      "rendered": "35"
    },
    "engagement.engagement_score": {
      "value": 70.53883552222223,
      "rendered": "71"
    }
  },
  {
    "engagement.event_date": {
      "value": "2024-07-19"
    },
    "visitors.career_site_visit": {
      "value": 555
    },
    "visitors.job_site_visit": {
      "value": 1247,
      "rendered": "1,247"
    },
    "visitors.total_visitors": {
      "value": 1802,
      "rendered": "1,802"
    },
    "engagement.engagement_organic": {
      "value": 93.4532687894737,
      "rendered": "93"
    },
    "engagement.engagement_programmatic": {
      "value": null,
      "filterable_value": "NULL"
    },
    "engagement.engagement_crm": {
      "value": 35.527724710526314,
      "rendered": "36"
    },
    "engagement.engagement_score": {
      "value": 71.03679154736842,
      "rendered": "71"
    }
  },
  {
    "engagement.event_date": {
      "value": "2024-07-20"
    },
    "visitors.career_site_visit": {
      "value": 414
    },
    "visitors.job_site_visit": {
      "value": 1001,
      "rendered": "1,001"
    },
    "visitors.total_visitors": {
      "value": 1414,
      "rendered": "1,414"
    },
    "engagement.engagement_organic": {
      "value": 92.1737852625,
      "rendered": "92"
    },
    "engagement.engagement_programmatic": {
      "value": null,
      "filterable_value": "NULL"
    },
    "engagement.engagement_crm": {
      "value": 34.475649125000004,
      "rendered": "34"
    },
    "engagement.engagement_score": {
      "value": 69.988508795,
      "rendered": "70"
    }
  },
  {
    "engagement.event_date": {
      "value": "2024-07-21"
    },
    "visitors.career_site_visit": {
      "value": 385
    },
    "visitors.job_site_visit": {
      "value": 957
    },
    "visitors.total_visitors": {
      "value": 1342,
      "rendered": "1,342"
    },
    "engagement.engagement_organic": {
      "value": 92.54646215476191,
      "rendered": "93"
    },
    "engagement.engagement_programmatic": {
      "value": null,
      "filterable_value": "NULL"
    },
    "engagement.engagement_crm": {
      "value": 32.83395154761905,
      "rendered": "33"
    },
    "engagement.engagement_score": {
      "value": 69.51286551904762,
      "rendered": "70"
    }
  },
  {
    "engagement.event_date": {
      "value": "2024-07-22"
    },
    "visitors.career_site_visit": {
      "value": 766
    },
    "visitors.job_site_visit": {
      "value": 1576,
      "rendered": "1,576"
    },
    "visitors.total_visitors": {
      "value": 2340,
      "rendered": "2,340"
    },
    "engagement.engagement_organic": {
      "value": 92.88525932954546,
      "rendered": "93"
    },
    "engagement.engagement_programmatic": {
      "value": null,
      "filterable_value": "NULL"
    },
    "engagement.engagement_crm": {
      "value": 33.61422647727273,
      "rendered": "34"
    },
    "engagement.engagement_score": {
      "value": 70.14106860151516,
      "rendered": "70"
    }
  },
  {
    "engagement.event_date": {
      "value": "2024-07-23"
    },
    "visitors.career_site_visit": {
      "value": 225
    },
    "visitors.job_site_visit": {
      "value": 504
    },
    "visitors.total_visitors": {
      "value": 726
    },
    "engagement.engagement_organic": {
      "value": 92.10763935869565,
      "rendered": "92"
    },
    "engagement.engagement_programmatic": {
      "value": null,
      "filterable_value": "NULL"
    },
    "engagement.engagement_crm": {
      "value": 34.33046793478261,
      "rendered": "34"
    },
    "engagement.engagement_score": {
      "value": 69.99127982173914,
      "rendered": "70"
    }
  }
]
