export const HIRING_OVERVIEW_CONFIG = {
  "showTitle": true,
  "title": "Hiring overview",
  "singleRecord": true,
  "recordPosition": "last",
  "descriptionSuffix": " from previous period",
  "iconHeight": 24,
  "iconWidth": 24,
  "isDiffIconRequired": true,
  "descriptionDefaultText": "No change from previous period",
  parseDiffFromPrevious: true,
  prevCurrentTargetKey: "hiring_overview.prev_current",
  prevCurrentValueKey: "value",
  xAxisTargetKey: "hiring_overview.event_date",
  xAxisValueKey: "value",
  "dataConfig": [
    {
      "title": "Time to fill",
      "countTargetKey": "hiring_overview.time_to_fill",
      "countValueKey": "value",
      type: "averageDays",
      diffType: "reverse"
    },
    {
      "title": "Time to hire",
      "countTargetKey": "hiring_overview.time_to_hire",
      "countValueKey": "value",
      type: "averageDays",
      diffType: "reverse"
    },
    {
      "title": "Offer acceptance rate",
      "countTargetKey": "hiring_overview.offer_acceptance_rate",
      "countValueKey": "value",
      type: "averagePercentage",
      diffType: "normal"
    }
  ],
  "orientation": "vertical"
}

export const HIRING_OVERVIEW_DATA = [
  {
    "hiring_overview.prev_current": {
      "value": "Previous"
    },
    "hiring_overview.event_date": {
      "value": "2024-07-23"
    },
    "hiring_overview.time_to_fill": {
      "value": 7.088002,
      "rendered": "7.09"
    },
    "hiring_overview.time_to_hire": {
      "value": 6.747549,
      "rendered": "6.75"
    },
    "hiring_overview.offer_acceptance_rate": {
      "value": 62.3762,
      "rendered": "62.38"
    }
  },
  {
    "hiring_overview.prev_current": {
      "value": "Previous"
    },
    "hiring_overview.event_date": {
      "value": "2024-07-24"
    },
    "hiring_overview.time_to_fill": {
      "value": 7.021121,
      "rendered": "7.02"
    },
    "hiring_overview.time_to_hire": {
      "value": 6.515909,
      "rendered": "6.52"
    },
    "hiring_overview.offer_acceptance_rate": {
      "value": 76.2481,
      "rendered": "76.25"
    }
  },
  {
    "hiring_overview.prev_current": {
      "value": "Previous"
    },
    "hiring_overview.event_date": {
      "value": "2024-07-25"
    },
    "hiring_overview.time_to_fill": {
      "value": 6.963937,
      "rendered": "6.96"
    },
    "hiring_overview.time_to_hire": {
      "value": 6.424444,
      "rendered": "6.42"
    },
    "hiring_overview.offer_acceptance_rate": {
      "value": 75.8462,
      "rendered": "75.85"
    }
  },
  {
    "hiring_overview.prev_current": {
      "value": "Previous"
    },
    "hiring_overview.event_date": {
      "value": "2024-07-26"
    },
    "hiring_overview.time_to_fill": {
      "value": 6.827478,
      "rendered": "6.83"
    },
    "hiring_overview.time_to_hire": {
      "value": 6.323974,
      "rendered": "6.32"
    },
    "hiring_overview.offer_acceptance_rate": {
      "value": 75.9455,
      "rendered": "75.95"
    }
  },
  {
    "hiring_overview.prev_current": {
      "value": "Previous"
    },
    "hiring_overview.event_date": {
      "value": "2024-07-27"
    },
    "hiring_overview.time_to_fill": {
      "value": 6.753235,
      "rendered": "6.75"
    },
    "hiring_overview.time_to_hire": {
      "value": 6.326964,
      "rendered": "6.33"
    },
    "hiring_overview.offer_acceptance_rate": {
      "value": 75.4747,
      "rendered": "75.47"
    }
  },
  {
    "hiring_overview.prev_current": {
      "value": "Previous"
    },
    "hiring_overview.event_date": {
      "value": "2024-07-28"
    },
    "hiring_overview.time_to_fill": {
      "value": 6.890183,
      "rendered": "6.89"
    },
    "hiring_overview.time_to_hire": {
      "value": 6.235043,
      "rendered": "6.24"
    },
    "hiring_overview.offer_acceptance_rate": {
      "value": 75.4472,
      "rendered": "75.45"
    }
  },
  {
    "hiring_overview.prev_current": {
      "value": "Previous"
    },
    "hiring_overview.event_date": {
      "value": "2024-07-29"
    },
    "hiring_overview.time_to_fill": {
      "value": 7.04275,
      "rendered": "7.04"
    },
    "hiring_overview.time_to_hire": {
      "value": 6.37581,
      "rendered": "6.38"
    },
    "hiring_overview.offer_acceptance_rate": {
      "value": 74.2998,
      "rendered": "74.30"
    }
  },
  {
    "hiring_overview.prev_current": {
      "value": "Previous"
    },
    "hiring_overview.event_date": {
      "value": "2024-07-30"
    },
    "hiring_overview.time_to_fill": {
      "value": 7.138076,
      "rendered": "7.14"
    },
    "hiring_overview.time_to_hire": {
      "value": 6.40795,
      "rendered": "6.41"
    },
    "hiring_overview.offer_acceptance_rate": {
      "value": 73.8636,
      "rendered": "73.86"
    }
  },
  {
    "hiring_overview.prev_current": {
      "value": "Previous"
    },
    "hiring_overview.event_date": {
      "value": "2024-07-31"
    },
    "hiring_overview.time_to_fill": {
      "value": 7.168889,
      "rendered": "7.17"
    },
    "hiring_overview.time_to_hire": {
      "value": 6.419878,
      "rendered": "6.42"
    },
    "hiring_overview.offer_acceptance_rate": {
      "value": 73.132,
      "rendered": "73.13"
    }
  },
  {
    "hiring_overview.prev_current": {
      "value": "Current"
    },
    "hiring_overview.event_date": {
      "value": "2024-08-01"
    },
    "hiring_overview.time_to_fill": {
      "value": 7.07275,
      "rendered": "7.07"
    },
    "hiring_overview.time_to_hire": {
      "value": 6.385965,
      "rendered": "6.39"
    },
    "hiring_overview.offer_acceptance_rate": {
      "value": 72.457,
      "rendered": "72.46"
    }
  },
  {
    "hiring_overview.prev_current": {
      "value": "Current"
    },
    "hiring_overview.event_date": {
      "value": "2024-08-02"
    },
    "hiring_overview.time_to_fill": {
      "value": 7.07518,
      "rendered": "7.08"
    },
    "hiring_overview.time_to_hire": {
      "value": 6.410463,
      "rendered": "6.41"
    },
    "hiring_overview.offer_acceptance_rate": {
      "value": 71.1375,
      "rendered": "71.14"
    }
  },
  {
    "hiring_overview.prev_current": {
      "value": "Current"
    },
    "hiring_overview.event_date": {
      "value": "2024-08-03"
    },
    "hiring_overview.time_to_fill": {
      "value": 6.942837,
      "rendered": "6.94"
    },
    "hiring_overview.time_to_hire": {
      "value": 6.432927,
      "rendered": "6.43"
    },
    "hiring_overview.offer_acceptance_rate": {
      "value": 71.0392,
      "rendered": "71.04"
    }
  },
  {
    "hiring_overview.prev_current": {
      "value": "Current"
    },
    "hiring_overview.event_date": {
      "value": "2024-08-04"
    },
    "hiring_overview.time_to_fill": {
      "value": 6.797646,
      "rendered": "6.80"
    },
    "hiring_overview.time_to_hire": {
      "value": 6.482255,
      "rendered": "6.48"
    },
    "hiring_overview.offer_acceptance_rate": {
      "value": 72.4324,
      "rendered": "72.43"
    }
  },
  {
    "hiring_overview.prev_current": {
      "value": "Current"
    },
    "hiring_overview.event_date": {
      "value": "2024-08-05"
    },
    "hiring_overview.time_to_fill": {
      "value": 6.743252,
      "rendered": "6.74"
    },
    "hiring_overview.time_to_hire": {
      "value": 6.417204,
      "rendered": "6.42"
    },
    "hiring_overview.offer_acceptance_rate": {
      "value": 72.5417,
      "rendered": "72.54"
    }
  },
  {
    "hiring_overview.prev_current": {
      "value": "Current"
    },
    "hiring_overview.event_date": {
      "value": "2024-08-06"
    },
    "hiring_overview.time_to_fill": {
      "value": 6.721311,
      "rendered": "6.72"
    },
    "hiring_overview.time_to_hire": {
      "value": 6.466377,
      "rendered": "6.47"
    },
    "hiring_overview.offer_acceptance_rate": {
      "value": 73.8404,
      "rendered": "73.84"
    }
  },
  {
    "hiring_overview.prev_current": {
      "value": "Current"
    },
    "hiring_overview.event_date": {
      "value": "2024-08-07"
    },
    "hiring_overview.time_to_fill": {
      "value": 7.142993,
      "rendered": "7.14"
    },
    "hiring_overview.time_to_hire": {
      "value": 6.502101,
      "rendered": "6.50"
    },
    "hiring_overview.offer_acceptance_rate": {
      "value": 68.2119,
      "rendered": "68.21"
    }
  },
  {
    "hiring_overview.prev_current": {
      "value": "Current"
    },
    "hiring_overview.event_date": {
      "value": "2024-08-08"
    },
    "hiring_overview.time_to_fill": {
      "value": 6.786497,
      "rendered": "6.79"
    },
    "hiring_overview.time_to_hire": {
      "value": 6.370143,
      "rendered": "6.37"
    },
    "hiring_overview.offer_acceptance_rate": {
      "value": 70.8688,
      "rendered": "70.87"
    }
  },
  {
    "hiring_overview.prev_current": {
      "value": "Current"
    },
    "hiring_overview.event_date": {
      "value": "2024-08-09"
    },
    "hiring_overview.time_to_fill": {
      "value": 6.624769,
      "rendered": "6.62"
    },
    "hiring_overview.time_to_hire": {
      "value": 6.247505,
      "rendered": "6.25"
    },
    "hiring_overview.offer_acceptance_rate": {
      "value": 71.3799,
      "rendered": "71.38"
    }
  },
  {
    "hiring_overview.prev_current": {
      "value": "Current"
    },
    "hiring_overview.event_date": {
      "value": "2024-08-10"
    },
    "hiring_overview.time_to_fill": {
      "value": 6.572543,
      "rendered": "6.57"
    },
    "hiring_overview.time_to_hire": {
      "value": 6.302326,
      "rendered": "6.30"
    },
    "hiring_overview.offer_acceptance_rate": {
      "value": 73.6568,
      "rendered": "73.66"
    }
  },
  {
    "hiring_overview.prev_current": {
      "value": "Current"
    },
    "hiring_overview.event_date": {
      "value": "2024-08-11"
    },
    "hiring_overview.time_to_fill": {
      "value": 6.494145,
      "rendered": "6.49"
    },
    "hiring_overview.time_to_hire": {
      "value": 6.246521,
      "rendered": "6.25"
    },
    "hiring_overview.offer_acceptance_rate": {
      "value": 74.7292,
      "rendered": "74.73"
    }
  },
  {
    "hiring_overview.prev_current": {
      "value": "Current"
    },
    "hiring_overview.event_date": {
      "value": "2024-08-12"
    },
    "hiring_overview.time_to_fill": {
      "value": 6.473453,
      "rendered": "6.47"
    },
    "hiring_overview.time_to_hire": {
      "value": 6.305613,
      "rendered": "6.31"
    },
    "hiring_overview.offer_acceptance_rate": {
      "value": 74.9533,
      "rendered": "74.95"
    }
  },
  {
    "hiring_overview.prev_current": {
      "value": "Current"
    },
    "hiring_overview.event_date": {
      "value": "2024-08-13"
    },
    "hiring_overview.time_to_fill": {
      "value": 6.452602,
      "rendered": "6.45"
    },
    "hiring_overview.time_to_hire": {
      "value": 6.396794,
      "rendered": "6.40"
    },
    "hiring_overview.offer_acceptance_rate": {
      "value": 73.1834,
      "rendered": "73.18"
    }
  },
  {
    "hiring_overview.prev_current": {
      "value": "Current"
    },
    "hiring_overview.event_date": {
      "value": "2024-08-14"
    },
    "hiring_overview.time_to_fill": {
      "value": 6.50535,
      "rendered": "6.51"
    },
    "hiring_overview.time_to_hire": {
      "value": 6.317121,
      "rendered": "6.32"
    },
    "hiring_overview.offer_acceptance_rate": {
      "value": 73.9933,
      "rendered": "73.99"
    }
  },
  {
    "hiring_overview.prev_current": {
      "value": "Current"
    },
    "hiring_overview.event_date": {
      "value": "2024-08-15"
    },
    "hiring_overview.time_to_fill": {
      "value": 6.537711,
      "rendered": "6.54"
    },
    "hiring_overview.time_to_hire": {
      "value": 6.195358,
      "rendered": "6.20"
    },
    "hiring_overview.offer_acceptance_rate": {
      "value": 73.2174,
      "rendered": "73.22"
    }
  },
  {
    "hiring_overview.prev_current": {
      "value": "Current"
    },
    "hiring_overview.event_date": {
      "value": "2024-08-16"
    },
    "hiring_overview.time_to_fill": {
      "value": 6.502942,
      "rendered": "6.50"
    },
    "hiring_overview.time_to_hire": {
      "value": 6.155512,
      "rendered": "6.16"
    },
    "hiring_overview.offer_acceptance_rate": {
      "value": 72.8696,
      "rendered": "72.87"
    }
  },
  {
    "hiring_overview.prev_current": {
      "value": "Current"
    },
    "hiring_overview.event_date": {
      "value": "2024-08-17"
    },
    "hiring_overview.time_to_fill": {
      "value": 6.561573,
      "rendered": "6.56"
    },
    "hiring_overview.time_to_hire": {
      "value": 6.134122,
      "rendered": "6.13"
    },
    "hiring_overview.offer_acceptance_rate": {
      "value": 75.3108,
      "rendered": "75.31"
    }
  },
  {
    "hiring_overview.prev_current": {
      "value": "Current"
    },
    "hiring_overview.event_date": {
      "value": "2024-08-18"
    },
    "hiring_overview.time_to_fill": {
      "value": 6.602679,
      "rendered": "6.60"
    },
    "hiring_overview.time_to_hire": {
      "value": 6.136,
      "rendered": "6.14"
    },
    "hiring_overview.offer_acceptance_rate": {
      "value": 77.4194,
      "rendered": "77.42"
    }
  },
  {
    "hiring_overview.prev_current": {
      "value": "Current"
    },
    "hiring_overview.event_date": {
      "value": "2024-08-19"
    },
    "hiring_overview.time_to_fill": {
      "value": 6.652161,
      "rendered": "6.65"
    },
    "hiring_overview.time_to_hire": {
      "value": 6.104384,
      "rendered": "6.10"
    },
    "hiring_overview.offer_acceptance_rate": {
      "value": 78.7402,
      "rendered": "78.74"
    }
  },
  {
    "hiring_overview.prev_current": {
      "value": "Current"
    },
    "hiring_overview.event_date": {
      "value": "2024-08-20"
    },
    "hiring_overview.time_to_fill": {
      "value": 6.764205,
      "rendered": "6.76"
    },
    "hiring_overview.time_to_hire": {
      "value": 6.186335,
      "rendered": "6.19"
    },
    "hiring_overview.offer_acceptance_rate": {
      "value": 74.8593,
      "rendered": "74.86"
    }
  },
  {
    "hiring_overview.prev_current": {
      "value": "Current"
    },
    "hiring_overview.event_date": {
      "value": "2024-08-21"
    },
    "hiring_overview.time_to_fill": {
      "value": 6.747881,
      "rendered": "6.75"
    },
    "hiring_overview.time_to_hire": {
      "value": 6.194831,
      "rendered": "6.19"
    },
    "hiring_overview.offer_acceptance_rate": {
      "value": 77.0492,
      "rendered": "77.05"
    }
  },
  {
    "hiring_overview.prev_current": {
      "value": "Current"
    },
    "hiring_overview.event_date": {
      "value": "2024-08-22"
    },
    "hiring_overview.time_to_fill": {
      "value": 6.60424,
      "rendered": "6.60"
    },
    "hiring_overview.time_to_hire": {
      "value": 6.132797,
      "rendered": "6.13"
    },
    "hiring_overview.offer_acceptance_rate": {
      "value": 75.592,
      "rendered": "75.59"
    }
  }
]