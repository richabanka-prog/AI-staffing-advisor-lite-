export const PERIOD_OVER_PERIOD_CONFIG = {
  "periodSelection": true,
  "showTitle": true,
  "title": "Period over period comparison on",
  "optionSelection": true,
  "dateTargetKey": "period_over_period.period_over_period_date_value",
  "dateValueKey": "value",
  "periodTargetKey": "period_over_period.period_over_period_prev_current",
  "periodValueKey": "value",
  "modifiedDateTargetKey": "period_over_period.modified_date",
  "modifiedDateValueKey": "value",
  "periodUpdateFilter": "periodSelection",
  "timeFilter": true,
  "timeFilterTargetKey": "period_over_period.period_over_period_date_period",
  "timeFilterUpdateKey": "periodOverPeriodDatePeriod",
  "timeFilterValueKey": "value",
  "periodCacheTableKey": "periodOverPeriodUseOldNewTable",
  "options": {
    "metrics": [
      {
        "key": "period_over_period.spend_converted",
        "display": "Spend"
      },
      {
        "key": "period_over_period.clicks",
        "display": "Clicks"
      },
      {
        "key": "period_over_period.applies",
        "display": "Applies"
      },
      {
        "key": "period_over_period.hires",
        "display": "Hires"
      },
      {
        "key": "period_over_period.CTA",
        "display": "CTA"
      },
      {
        "key": "period_over_period.CPC",
        "display": "CPC"
      },
      {
        "key": "period_over_period.CPA",
        "display": "CPA"
      }
    ],
    "period": [
      {
        "display": "Preceding period (Match day of week)",
        "value": "ppmdw"
      },
      {
        "display": "Same period last year (Match day of week)",
        "value": "spmdw"
      },
      {
        "display": "Preceding period",
        "value": "pp"
      },
      {
        "display": "Same period last year",
        "value": "sp"
      }
    ]
  },
  "filterTargets": [
    {
      "name": "date",
      "target": "period_over_period.period_over_period_filter",
      "value": "value"
    },
    {
      "name": "period",
      "target": "period_over_period.period_selection",
      "value": "value"
    },
    {
      "name": "weekStartDay",
      "target": "period_over_period.week_start_day_param",
      "value": "value"
    }
  ]
}
export const PERIOD_OVER_PERIOD_DATA = [
  {
    "Prev Current": "Current",
    "Date": "2025-05-08",
    "Modified Date": "2025-05-08",
    "Clicks": 143,
    "Applies": 8,
    "Hires": 0,
    "CTA (%)": 5.59,
    "CPA": 101.48,
    "CPC": 5.68,
    "Spend": 811.84,
    "Currency": "$"
  },
  {
    "Prev Current": "Current",
    "Date": "2025-05-07",
    "Modified Date": "2025-05-07",
    "Clicks": 15691,
    "Applies": 407,
    "Hires": 0,
    "CTA (%)": 2.59,
    "CPA": 62.2,
    "CPC": 1.61,
    "Spend": 25313.73,
    "Currency": "$"
  },
  {
    "Prev Current": "Current",
    "Date": "2025-05-06",
    "Modified Date": "2025-05-06",
    "Clicks": 15550,
    "Applies": 331,
    "Hires": 0,
    "CTA (%)": 2.13,
    "CPA": 87.59,
    "CPC": 1.86,
    "Spend": 28991.89,
    "Currency": "$"
  },
  {
    "Prev Current": "Current",
    "Date": "2025-05-05",
    "Modified Date": "2025-05-05",
    "Clicks": 16279,
    "Applies": 296,
    "Hires": 0,
    "CTA (%)": 1.82,
    "CPA": 72.93,
    "CPC": 1.33,
    "Spend": 21587.47,
    "Currency": "$"
  },
  {
    "Prev Current": "Current",
    "Date": "2025-05-04",
    "Modified Date": "2025-05-04",
    "Clicks": 12056,
    "Applies": 237,
    "Hires": 0,
    "CTA (%)": 1.97,
    "CPA": 108.91,
    "CPC": 2.14,
    "Spend": 25811.2,
    "Currency": "$"
  },
  {
    "Prev Current": "Current",
    "Date": "2025-05-03",
    "Modified Date": "2025-05-03",
    "Clicks": 11994,
    "Applies": 211,
    "Hires": 0,
    "CTA (%)": 1.76,
    "CPA": 111.84,
    "CPC": 1.97,
    "Spend": 23598.64,
    "Currency": "$"
  },
  {
    "Prev Current": "Current",
    "Date": "2025-05-02",
    "Modified Date": "2025-05-02",
    "Clicks": 13474,
    "Applies": 279,
    "Hires": 0,
    "CTA (%)": 2.07,
    "CPA": 144.72,
    "CPC": 3.0,
    "Spend": 40377.18,
    "Currency": "$"
  },
  {
    "Prev Current": "Current",
    "Date": "2025-05-01",
    "Modified Date": "2025-05-01",
    "Clicks": 13918,
    "Applies": 269,
    "Hires": 0,
    "CTA (%)": 1.93,
    "CPA": 140.8,
    "CPC": 2.72,
    "Spend": 37876.18,
    "Currency": "$"
  },
  {
    "Prev Current": "Previous",
    "Date": "2025-04-30",
    "Modified Date": "2025-06-01",
    "Clicks": 12095,
    "Applies": 273,
    "Hires": 0,
    "CTA (%)": 2.26,
    "CPA": 87.89,
    "CPC": 1.98,
    "Spend": 23992.98,
    "Currency": "$"
  },
  {
    "Prev Current": "Previous",
    "Date": "2025-04-29",
    "Modified Date": "2025-05-31",
    "Clicks": 18205,
    "Applies": 425,
    "Hires": 0,
    "CTA (%)": 2.33,
    "CPA": 78.85,
    "CPC": 1.84,
    "Spend": 33509.71,
    "Currency": "$"
  },
  {
    "Prev Current": "Previous",
    "Date": "2025-04-28",
    "Modified Date": "2025-05-30",
    "Clicks": 19128,
    "Applies": 386,
    "Hires": 0,
    "CTA (%)": 2.02,
    "CPA": 84.17,
    "CPC": 1.7,
    "Spend": 32488.5,
    "Currency": "$"
  },
  {
    "Prev Current": "Previous",
    "Date": "2025-04-27",
    "Modified Date": "2025-05-29",
    "Clicks": 16386,
    "Applies": 294,
    "Hires": 0,
    "CTA (%)": 1.79,
    "CPA": 130.74,
    "CPC": 2.35,
    "Spend": 38438.86,
    "Currency": "$"
  },
  {
    "Prev Current": "Previous",
    "Date": "2025-04-26",
    "Modified Date": "2025-05-28",
    "Clicks": 17479,
    "Applies": 311,
    "Hires": 0,
    "CTA (%)": 1.78,
    "CPA": 151.26,
    "CPC": 2.69,
    "Spend": 47042.17,
    "Currency": "$"
  },
  {
    "Prev Current": "Previous",
    "Date": "2025-04-25",
    "Modified Date": "2025-05-27",
    "Clicks": 19097,
    "Applies": 373,
    "Hires": 0,
    "CTA (%)": 1.95,
    "CPA": 136.62,
    "CPC": 2.67,
    "Spend": 50958.2,
    "Currency": "$"
  },
  {
    "Prev Current": "Previous",
    "Date": "2025-04-24",
    "Modified Date": "2025-05-26",
    "Clicks": 20156,
    "Applies": 430,
    "Hires": 0,
    "CTA (%)": 2.13,
    "CPA": 99.48,
    "CPC": 2.12,
    "Spend": 42777.94,
    "Currency": "$"
  },
  {
    "Prev Current": "Previous",
    "Date": "2025-04-23",
    "Modified Date": "2025-05-25",
    "Clicks": 18844,
    "Applies": 414,
    "Hires": 0,
    "CTA (%)": 2.2,
    "CPA": 99.92,
    "CPC": 2.2,
    "Spend": 41364.84,
    "Currency": "$"
  },
  {
    "Prev Current": "Previous",
    "Date": "2025-04-22",
    "Modified Date": "2025-05-24",
    "Clicks": 18544,
    "Applies": 364,
    "Hires": 0,
    "CTA (%)": 1.96,
    "CPA": 96.35,
    "CPC": 1.89,
    "Spend": 35072.6,
    "Currency": "$"
  },
  {
    "Prev Current": "Previous",
    "Date": "2025-04-21",
    "Modified Date": "2025-05-23",
    "Clicks": 15947,
    "Applies": 366,
    "Hires": 0,
    "CTA (%)": 2.3,
    "CPA": 94.11,
    "CPC": 2.16,
    "Spend": 34443.08,
    "Currency": "$"
  },
  {
    "Prev Current": "Previous",
    "Date": "2025-04-20",
    "Modified Date": "2025-05-22",
    "Clicks": 13319,
    "Applies": 276,
    "Hires": 0,
    "CTA (%)": 2.07,
    "CPA": 99.3,
    "CPC": 2.06,
    "Spend": 27407.71,
    "Currency": "$"
  },
  {
    "Prev Current": "Previous",
    "Date": "2025-04-19",
    "Modified Date": "2025-05-21",
    "Clicks": 13420,
    "Applies": 259,
    "Hires": 0,
    "CTA (%)": 1.93,
    "CPA": 95.48,
    "CPC": 1.84,
    "Spend": 24728.56,
    "Currency": "$"
  },
  {
    "Prev Current": "Previous",
    "Date": "2025-04-18",
    "Modified Date": "2025-05-20",
    "Clicks": 12195,
    "Applies": 283,
    "Hires": 0,
    "CTA (%)": 2.32,
    "CPA": 104.33,
    "CPC": 2.42,
    "Spend": 29524.35,
    "Currency": "$"
  },
  {
    "Prev Current": "Previous",
    "Date": "2025-04-17",
    "Modified Date": "2025-05-19",
    "Clicks": 16773,
    "Applies": 320,
    "Hires": 0,
    "CTA (%)": 1.91,
    "CPA": 104.84,
    "CPC": 2.0,
    "Spend": 33548.78,
    "Currency": "$"
  },
  {
    "Prev Current": "Previous",
    "Date": "2025-04-16",
    "Modified Date": "2025-05-18",
    "Clicks": 20840,
    "Applies": 406,
    "Hires": 0,
    "CTA (%)": 1.95,
    "CPA": 82.86,
    "CPC": 1.61,
    "Spend": 33643.14,
    "Currency": "$"
  },
  {
    "Prev Current": "Previous",
    "Date": "2025-04-15",
    "Modified Date": "2025-05-17",
    "Clicks": 21734,
    "Applies": 391,
    "Hires": 0,
    "CTA (%)": 1.8,
    "CPA": 75.29,
    "CPC": 1.35,
    "Spend": 29437.43,
    "Currency": "$"
  },
  {
    "Prev Current": "Previous",
    "Date": "2025-04-14",
    "Modified Date": "2025-05-16",
    "Clicks": 15584,
    "Applies": 347,
    "Hires": 0,
    "CTA (%)": 2.23,
    "CPA": 79.17,
    "CPC": 1.76,
    "Spend": 27472.19,
    "Currency": "$"
  },
  {
    "Prev Current": "Previous",
    "Date": "2025-04-13",
    "Modified Date": "2025-05-15",
    "Clicks": 13039,
    "Applies": 274,
    "Hires": 0,
    "CTA (%)": 2.1,
    "CPA": 87.77,
    "CPC": 1.84,
    "Spend": 24049.34,
    "Currency": "$"
  },
  {
    "Prev Current": "Previous",
    "Date": "2025-04-12",
    "Modified Date": "2025-05-14",
    "Clicks": 12007,
    "Applies": 267,
    "Hires": 0,
    "CTA (%)": 2.22,
    "CPA": 92.13,
    "CPC": 2.05,
    "Spend": 24599.6,
    "Currency": "$"
  },
  {
    "Prev Current": "Previous",
    "Date": "2025-04-11",
    "Modified Date": "2025-05-13",
    "Clicks": 11971,
    "Applies": 292,
    "Hires": 0,
    "CTA (%)": 2.44,
    "CPA": 90.76,
    "CPC": 2.21,
    "Spend": 26502.81,
    "Currency": "$"
  },
  {
    "Prev Current": "Previous",
    "Date": "2025-04-10",
    "Modified Date": "2025-05-12",
    "Clicks": 14176,
    "Applies": 325,
    "Hires": 0,
    "CTA (%)": 2.29,
    "CPA": 87.8,
    "CPC": 2.01,
    "Spend": 28533.84,
    "Currency": "$"
  },
  {
    "Prev Current": "Previous",
    "Date": "2025-04-09",
    "Modified Date": "2025-05-11",
    "Clicks": 14075,
    "Applies": 331,
    "Hires": 0,
    "CTA (%)": 2.35,
    "CPA": 73.55,
    "CPC": 1.73,
    "Spend": 24344.54,
    "Currency": "$"
  },
  {
    "Prev Current": "Previous",
    "Date": "2025-04-08",
    "Modified Date": "2025-05-10",
    "Clicks": 14539,
    "Applies": 349,
    "Hires": 0,
    "CTA (%)": 2.4,
    "CPA": 69.68,
    "CPC": 1.67,
    "Spend": 24318.85,
    "Currency": "$"
  },
  {
    "Prev Current": "Previous",
    "Date": "2025-04-07",
    "Modified Date": "2025-05-09",
    "Clicks": 13773,
    "Applies": 311,
    "Hires": 0,
    "CTA (%)": 2.26,
    "CPA": 77.73,
    "CPC": 1.76,
    "Spend": 24174.33,
    "Currency": "$"
  },
  {
    "Prev Current": "Previous",
    "Date": "2025-04-06",
    "Modified Date": "2025-05-08",
    "Clicks": 11295,
    "Applies": 270,
    "Hires": 0,
    "CTA (%)": 2.39,
    "CPA": 88.65,
    "CPC": 2.12,
    "Spend": 23934.47,
    "Currency": "$"
  },
  {
    "Prev Current": "Previous",
    "Date": "2025-04-05",
    "Modified Date": "2025-05-07",
    "Clicks": 11193,
    "Applies": 255,
    "Hires": 0,
    "CTA (%)": 2.28,
    "CPA": 83.41,
    "CPC": 1.9,
    "Spend": 21270.72,
    "Currency": "$"
  },
  {
    "Prev Current": "Previous",
    "Date": "2025-04-04",
    "Modified Date": "2025-05-06",
    "Clicks": 11581,
    "Applies": 287,
    "Hires": 0,
    "CTA (%)": 2.48,
    "CPA": 84.41,
    "CPC": 2.09,
    "Spend": 24224.63,
    "Currency": "$"
  },
  {
    "Prev Current": "Previous",
    "Date": "2025-04-03",
    "Modified Date": "2025-05-05",
    "Clicks": 11946,
    "Applies": 315,
    "Hires": 0,
    "CTA (%)": 2.64,
    "CPA": 75.28,
    "CPC": 1.99,
    "Spend": 23713.26,
    "Currency": "$"
  },
  {
    "Prev Current": "Previous",
    "Date": "2025-04-02",
    "Modified Date": "2025-05-04",
    "Clicks": 12568,
    "Applies": 309,
    "Hires": 0,
    "CTA (%)": 2.46,
    "CPA": 69.11,
    "CPC": 1.7,
    "Spend": 21355.35,
    "Currency": "$"
  },
  {
    "Prev Current": "Previous",
    "Date": "2025-04-01",
    "Modified Date": "2025-05-03",
    "Clicks": 11564,
    "Applies": 294,
    "Hires": 0,
    "CTA (%)": 2.54,
    "CPA": 63.28,
    "CPC": 1.61,
    "Spend": 18602.98,
    "Currency": "$"
  },
  {
    "Prev Current": "Previous",
    "Date": "2025-03-31",
    "Modified Date": "2025-05-02",
    "Clicks": 11334,
    "Applies": 231,
    "Hires": 0,
    "CTA (%)": 2.04,
    "CPA": 81.66,
    "CPC": 1.66,
    "Spend": 18863.51,
    "Currency": "$"
  },
  {
    "Prev Current": "Previous",
    "Date": "2025-03-30",
    "Modified Date": "2025-05-01",
    "Clicks": 13298,
    "Applies": 240,
    "Hires": 0,
    "CTA (%)": 1.8,
    "CPA": 65.41,
    "CPC": 1.18,
    "Spend": 15697.49,
    "Currency": "$"
  }
]