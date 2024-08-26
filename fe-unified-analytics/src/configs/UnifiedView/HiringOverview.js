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
      "value": "2024-07-29"
    },
    "hiring_overview.time_to_fill": {
      "value": 169.026,
      "rendered": "169.03"
    },
    "hiring_overview.time_to_hire": {
      "value": 153.01944,
      "rendered": "153.02"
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
      "value": "2024-07-24"
    },
    "hiring_overview.time_to_fill": {
      "value": 168.506904,
      "rendered": "168.51"
    },
    "hiring_overview.time_to_hire": {
      "value": 156.381816,
      "rendered": "156.38"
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
      "value": 167.13448799999998,
      "rendered": "167.13"
    },
    "hiring_overview.time_to_hire": {
      "value": 154.186656,
      "rendered": "154.19"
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
      "value": 163.859472,
      "rendered": "163.86"
    },
    "hiring_overview.time_to_hire": {
      "value": 151.775376,
      "rendered": "151.78"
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
      "value": "2024-07-23"
    },
    "hiring_overview.time_to_fill": {
      "value": 170.11204800000002,
      "rendered": "170.11"
    },
    "hiring_overview.time_to_hire": {
      "value": 161.941176,
      "rendered": "161.94"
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
      "value": "2024-07-27"
    },
    "hiring_overview.time_to_fill": {
      "value": 162.07764,
      "rendered": "162.08"
    },
    "hiring_overview.time_to_hire": {
      "value": 151.847136,
      "rendered": "151.85"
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
      "value": "2024-07-30"
    },
    "hiring_overview.time_to_fill": {
      "value": 171.313824,
      "rendered": "171.31"
    },
    "hiring_overview.time_to_hire": {
      "value": 153.7908,
      "rendered": "153.79"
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
      "value": 172.053336,
      "rendered": "172.05"
    },
    "hiring_overview.time_to_hire": {
      "value": 154.077072,
      "rendered": "154.08"
    },
    "hiring_overview.offer_acceptance_rate": {
      "value": 73.132,
      "rendered": "73.13"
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
      "value": 165.364392,
      "rendered": "165.36"
    },
    "hiring_overview.time_to_hire": {
      "value": 149.641032,
      "rendered": "149.64"
    },
    "hiring_overview.offer_acceptance_rate": {
      "value": 75.4472,
      "rendered": "75.45"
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
      "value": 156.1284,
      "rendered": "156.13"
    },
    "hiring_overview.time_to_hire": {
      "value": 151.610904,
      "rendered": "151.61"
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
      "value": "2024-08-08"
    },
    "hiring_overview.time_to_fill": {
      "value": 162.875928,
      "rendered": "162.88"
    },
    "hiring_overview.time_to_hire": {
      "value": 152.883432,
      "rendered": "152.88"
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
      "value": "2024-08-20"
    },
    "hiring_overview.time_to_fill": {
      "value": 162.34091999999998,
      "rendered": "162.34"
    },
    "hiring_overview.time_to_hire": {
      "value": 148.47204,
      "rendered": "148.47"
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
      "value": "2024-08-22"
    },
    "hiring_overview.time_to_fill": {
      "value": 157.893408,
      "rendered": "157.89"
    },
    "hiring_overview.time_to_hire": {
      "value": 146.677296,
      "rendered": "146.68"
    },
    "hiring_overview.offer_acceptance_rate": {
      "value": 76.3636,
      "rendered": "76.36"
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
      "value": 156.070608,
      "rendered": "156.07"
    },
    "hiring_overview.time_to_hire": {
      "value": 147.73228799999998,
      "rendered": "147.73"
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
      "value": "2024-08-12"
    },
    "hiring_overview.time_to_fill": {
      "value": 155.362872,
      "rendered": "155.36"
    },
    "hiring_overview.time_to_hire": {
      "value": 151.334712,
      "rendered": "151.33"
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
      "value": "2024-08-21"
    },
    "hiring_overview.time_to_fill": {
      "value": 161.949144,
      "rendered": "161.95"
    },
    "hiring_overview.time_to_hire": {
      "value": 148.675944,
      "rendered": "148.68"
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
      "value": "2024-08-07"
    },
    "hiring_overview.time_to_fill": {
      "value": 171.43183199999999,
      "rendered": "171.43"
    },
    "hiring_overview.time_to_hire": {
      "value": 156.050424,
      "rendered": "156.05"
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
      "value": "2024-08-10"
    },
    "hiring_overview.time_to_fill": {
      "value": 157.741032,
      "rendered": "157.74"
    },
    "hiring_overview.time_to_hire": {
      "value": 151.255824,
      "rendered": "151.26"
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
      "value": "2024-08-23"
    },
    "hiring_overview.time_to_fill": {
      "value": 157.199616,
      "rendered": "157.20"
    },
    "hiring_overview.time_to_hire": {
      "value": 145.606488,
      "rendered": "145.61"
    },
    "hiring_overview.offer_acceptance_rate": {
      "value": 72.3364,
      "rendered": "72.34"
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
      "value": 163.143504,
      "rendered": "163.14"
    },
    "hiring_overview.time_to_hire": {
      "value": 155.57412,
      "rendered": "155.57"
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
      "value": "2024-08-03"
    },
    "hiring_overview.time_to_fill": {
      "value": 166.628088,
      "rendered": "166.63"
    },
    "hiring_overview.time_to_hire": {
      "value": 154.390248,
      "rendered": "154.39"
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
      "value": "2024-08-19"
    },
    "hiring_overview.time_to_fill": {
      "value": 159.65186400000002,
      "rendered": "159.65"
    },
    "hiring_overview.time_to_hire": {
      "value": 146.505216,
      "rendered": "146.51"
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
      "value": "2024-08-02"
    },
    "hiring_overview.time_to_fill": {
      "value": 169.80432,
      "rendered": "169.80"
    },
    "hiring_overview.time_to_hire": {
      "value": 153.851112,
      "rendered": "153.85"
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
      "value": "2024-08-15"
    },
    "hiring_overview.time_to_fill": {
      "value": 156.90506399999998,
      "rendered": "156.91"
    },
    "hiring_overview.time_to_hire": {
      "value": 148.688592,
      "rendered": "148.69"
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
      "value": "2024-08-06"
    },
    "hiring_overview.time_to_fill": {
      "value": 161.311464,
      "rendered": "161.31"
    },
    "hiring_overview.time_to_hire": {
      "value": 155.19304799999998,
      "rendered": "155.19"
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
      "value": "2024-08-09"
    },
    "hiring_overview.time_to_fill": {
      "value": 158.99445599999999,
      "rendered": "158.99"
    },
    "hiring_overview.time_to_hire": {
      "value": 149.94012,
      "rendered": "149.94"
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
      "value": "2024-08-13"
    },
    "hiring_overview.time_to_fill": {
      "value": 154.862448,
      "rendered": "154.86"
    },
    "hiring_overview.time_to_hire": {
      "value": 153.523056,
      "rendered": "153.52"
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
      "value": "2024-08-18"
    },
    "hiring_overview.time_to_fill": {
      "value": 158.464296,
      "rendered": "158.46"
    },
    "hiring_overview.time_to_hire": {
      "value": 147.264,
      "rendered": "147.26"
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
      "value": "2024-08-05"
    },
    "hiring_overview.time_to_fill": {
      "value": 161.83804800000001,
      "rendered": "161.84"
    },
    "hiring_overview.time_to_hire": {
      "value": 154.012896,
      "rendered": "154.01"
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
      "value": "2024-08-01"
    },
    "hiring_overview.time_to_fill": {
      "value": 169.746,
      "rendered": "169.75"
    },
    "hiring_overview.time_to_hire": {
      "value": 153.26316,
      "rendered": "153.26"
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
      "value": "2024-08-17"
    },
    "hiring_overview.time_to_fill": {
      "value": 157.477752,
      "rendered": "157.48"
    },
    "hiring_overview.time_to_hire": {
      "value": 147.218928,
      "rendered": "147.22"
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
      "value": "2024-08-11"
    },
    "hiring_overview.time_to_fill": {
      "value": 155.85948,
      "rendered": "155.86"
    },
    "hiring_overview.time_to_hire": {
      "value": 149.916504,
      "rendered": "149.92"
    },
    "hiring_overview.offer_acceptance_rate": {
      "value": 74.7292,
      "rendered": "74.73"
    }
  }
]