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
  "periodUpdateFilter": "period_over_period.period_selection",
  "timeFilter": true,
  "timeFilterTargetKey": "period_over_period.period_over_period_date_period",
  "timeFilterUpdateKey": "period_over_period.period_over_period_date_period",
  "timeFilterValueKey": "value",
  "periodCacheTableKey": "period_over_period.period_over_period_old_new_data",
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
    "period_over_period.period_over_period_prev_current": {
      "value": "Previous"
    },
    "period_over_period.period_over_period_date_value": {
      "value": "2025-03-02"
    },
    "period_over_period.period_over_period_date_value_report": {
      "value": "2025-03-02",
      "filterable_value": "\"2025-03-02\""
    },
    "period_over_period.modified_date": {
      "value": "2025-04-01"
    },
    "period_over_period.applies": {
      "value": 124
    },
    "period_over_period.clicks": {
      "value": 8174,
      "rendered": "8,174"
    },
    "period_over_period.hires": {
      "value": 0
    },
    "period_over_period.CTA": {
      "value": 1.52,
      "rendered": "1.52%"
    },
    "period_over_period.currency": {
      "value": "₹"
    },
    "period_over_period.CPC": {
      "value": 140.04
    },
    "period_over_period.CPA": {
      "value": 9231.12,
      "rendered": "9,231.12"
    },
    "period_over_period.spend_converted": {
      "value": 1144659.21,
      "rendered": "1,144,659.21"
    }
  },
  {
    "period_over_period.period_over_period_prev_current": {
      "value": "Previous"
    },
    "period_over_period.period_over_period_date_value": {
      "value": "2025-03-03"
    },
    "period_over_period.period_over_period_date_value_report": {
      "value": "2025-03-03",
      "filterable_value": "\"2025-03-03\""
    },
    "period_over_period.modified_date": {
      "value": "2025-04-02"
    },
    "period_over_period.applies": {
      "value": 193
    },
    "period_over_period.clicks": {
      "value": 10762,
      "rendered": "10,762"
    },
    "period_over_period.hires": {
      "value": 0
    },
    "period_over_period.CTA": {
      "value": 1.79,
      "rendered": "1.79%"
    },
    "period_over_period.currency": {
      "value": "₹"
    },
    "period_over_period.CPC": {
      "value": 164.84
    },
    "period_over_period.CPA": {
      "value": 9191.79,
      "rendered": "9,191.79"
    },
    "period_over_period.spend_converted": {
      "value": 1774014.6,
      "rendered": "1,774,014.6"
    }
  },
  {
    "period_over_period.period_over_period_prev_current": {
      "value": "Previous"
    },
    "period_over_period.period_over_period_date_value": {
      "value": "2025-03-04"
    },
    "period_over_period.period_over_period_date_value_report": {
      "value": "2025-03-04",
      "filterable_value": "\"2025-03-04\""
    },
    "period_over_period.modified_date": {
      "value": "2025-04-03"
    },
    "period_over_period.applies": {
      "value": 175
    },
    "period_over_period.clicks": {
      "value": 7270,
      "rendered": "7,270"
    },
    "period_over_period.hires": {
      "value": 0
    },
    "period_over_period.CTA": {
      "value": 2.41,
      "rendered": "2.41%"
    },
    "period_over_period.currency": {
      "value": "₹"
    },
    "period_over_period.CPC": {
      "value": 222.14
    },
    "period_over_period.CPA": {
      "value": 9228.17,
      "rendered": "9,228.17"
    },
    "period_over_period.spend_converted": {
      "value": 1614930.45,
      "rendered": "1,614,930.45"
    }
  },
  {
    "period_over_period.period_over_period_prev_current": {
      "value": "Previous"
    },
    "period_over_period.period_over_period_date_value": {
      "value": "2025-03-05"
    },
    "period_over_period.period_over_period_date_value_report": {
      "value": "2025-03-05",
      "filterable_value": "\"2025-03-05\""
    },
    "period_over_period.modified_date": {
      "value": "2025-04-04"
    },
    "period_over_period.applies": {
      "value": 190
    },
    "period_over_period.clicks": {
      "value": 8111,
      "rendered": "8,111"
    },
    "period_over_period.hires": {
      "value": 0
    },
    "period_over_period.CTA": {
      "value": 2.34,
      "rendered": "2.34%"
    },
    "period_over_period.currency": {
      "value": "₹"
    },
    "period_over_period.CPC": {
      "value": 189.3
    },
    "period_over_period.CPA": {
      "value": 8081.08,
      "rendered": "8,081.08"
    },
    "period_over_period.spend_converted": {
      "value": 1535404.9,
      "rendered": "1,535,404.9"
    }
  },
  {
    "period_over_period.period_over_period_prev_current": {
      "value": "Previous"
    },
    "period_over_period.period_over_period_date_value": {
      "value": "2025-03-06"
    },
    "period_over_period.period_over_period_date_value_report": {
      "value": "2025-03-06",
      "filterable_value": "\"2025-03-06\""
    },
    "period_over_period.modified_date": {
      "value": "2025-04-05"
    },
    "period_over_period.applies": {
      "value": 182
    },
    "period_over_period.clicks": {
      "value": 7623,
      "rendered": "7,623"
    },
    "period_over_period.hires": {
      "value": 0
    },
    "period_over_period.CTA": {
      "value": 2.39,
      "rendered": "2.39%"
    },
    "period_over_period.currency": {
      "value": "₹"
    },
    "period_over_period.CPC": {
      "value": 206.96
    },
    "period_over_period.CPA": {
      "value": 8668.41,
      "rendered": "8,668.41"
    },
    "period_over_period.spend_converted": {
      "value": 1577650.4,
      "rendered": "1,577,650.4"
    }
  },
  {
    "period_over_period.period_over_period_prev_current": {
      "value": "Previous"
    },
    "period_over_period.period_over_period_date_value": {
      "value": "2025-03-07"
    },
    "period_over_period.period_over_period_date_value_report": {
      "value": "2025-03-07",
      "filterable_value": "\"2025-03-07\""
    },
    "period_over_period.modified_date": {
      "value": "2025-04-06"
    },
    "period_over_period.applies": {
      "value": 157
    },
    "period_over_period.clicks": {
      "value": 5555,
      "rendered": "5,555"
    },
    "period_over_period.hires": {
      "value": 0
    },
    "period_over_period.CTA": {
      "value": 2.83,
      "rendered": "2.83%"
    },
    "period_over_period.currency": {
      "value": "₹"
    },
    "period_over_period.CPC": {
      "value": 306.8
    },
    "period_over_period.CPA": {
      "value": 10855.19,
      "rendered": "10,855.19"
    },
    "period_over_period.spend_converted": {
      "value": 1704265.17,
      "rendered": "1,704,265.17"
    }
  },
  {
    "period_over_period.period_over_period_prev_current": {
      "value": "Previous"
    },
    "period_over_period.period_over_period_date_value": {
      "value": "2025-03-08"
    },
    "period_over_period.period_over_period_date_value_report": {
      "value": "2025-03-08",
      "filterable_value": "\"2025-03-08\""
    },
    "period_over_period.modified_date": {
      "value": "2025-04-07"
    },
    "period_over_period.applies": {
      "value": 180
    },
    "period_over_period.clicks": {
      "value": 5926,
      "rendered": "5,926"
    },
    "period_over_period.hires": {
      "value": 0
    },
    "period_over_period.CTA": {
      "value": 3.04,
      "rendered": "3.04%"
    },
    "period_over_period.currency": {
      "value": "₹"
    },
    "period_over_period.CPC": {
      "value": 313.66
    },
    "period_over_period.CPA": {
      "value": 10326.34,
      "rendered": "10,326.34"
    },
    "period_over_period.spend_converted": {
      "value": 1858741.27,
      "rendered": "1,858,741.27"
    }
  },
  {
    "period_over_period.period_over_period_prev_current": {
      "value": "Previous"
    },
    "period_over_period.period_over_period_date_value": {
      "value": "2025-03-09"
    },
    "period_over_period.period_over_period_date_value_report": {
      "value": "2025-03-09",
      "filterable_value": "\"2025-03-09\""
    },
    "period_over_period.modified_date": {
      "value": "2025-04-08"
    },
    "period_over_period.applies": {
      "value": 149
    },
    "period_over_period.clicks": {
      "value": 4823,
      "rendered": "4,823"
    },
    "period_over_period.hires": {
      "value": 0
    },
    "period_over_period.CTA": {
      "value": 3.09,
      "rendered": "3.09%"
    },
    "period_over_period.currency": {
      "value": "₹"
    },
    "period_over_period.CPC": {
      "value": 312,
      "filterable_value": "312.0"
    },
    "period_over_period.CPA": {
      "value": 10099.3,
      "rendered": "10,099.3"
    },
    "period_over_period.spend_converted": {
      "value": 1504795.61,
      "rendered": "1,504,795.61"
    }
  },
  {
    "period_over_period.period_over_period_prev_current": {
      "value": "Previous"
    },
    "period_over_period.period_over_period_date_value": {
      "value": "2025-03-10"
    },
    "period_over_period.period_over_period_date_value_report": {
      "value": "2025-03-10",
      "filterable_value": "\"2025-03-10\""
    },
    "period_over_period.modified_date": {
      "value": "2025-04-09"
    },
    "period_over_period.applies": {
      "value": 187
    },
    "period_over_period.clicks": {
      "value": 6028,
      "rendered": "6,028"
    },
    "period_over_period.hires": {
      "value": 0
    },
    "period_over_period.CTA": {
      "value": 3.1,
      "rendered": "3.10%"
    },
    "period_over_period.currency": {
      "value": "₹"
    },
    "period_over_period.CPC": {
      "value": 258.44
    },
    "period_over_period.CPA": {
      "value": 8330.76,
      "rendered": "8,330.76"
    },
    "period_over_period.spend_converted": {
      "value": 1557852.06,
      "rendered": "1,557,852.06"
    }
  },
  {
    "period_over_period.period_over_period_prev_current": {
      "value": "Previous"
    },
    "period_over_period.period_over_period_date_value": {
      "value": "2025-03-11"
    },
    "period_over_period.period_over_period_date_value_report": {
      "value": "2025-03-11",
      "filterable_value": "\"2025-03-11\""
    },
    "period_over_period.modified_date": {
      "value": "2025-04-10"
    },
    "period_over_period.applies": {
      "value": 173
    },
    "period_over_period.clicks": {
      "value": 7706,
      "rendered": "7,706"
    },
    "period_over_period.hires": {
      "value": 0
    },
    "period_over_period.CTA": {
      "value": 2.25,
      "rendered": "2.25%"
    },
    "period_over_period.currency": {
      "value": "₹"
    },
    "period_over_period.CPC": {
      "value": 214.8
    },
    "period_over_period.CPA": {
      "value": 9567.77,
      "rendered": "9,567.77"
    },
    "period_over_period.spend_converted": {
      "value": 1655224.56,
      "rendered": "1,655,224.56"
    }
  },
  {
    "period_over_period.period_over_period_prev_current": {
      "value": "Previous"
    },
    "period_over_period.period_over_period_date_value": {
      "value": "2025-03-12"
    },
    "period_over_period.period_over_period_date_value_report": {
      "value": "2025-03-12",
      "filterable_value": "\"2025-03-12\""
    },
    "period_over_period.modified_date": {
      "value": "2025-04-11"
    },
    "period_over_period.applies": {
      "value": 188
    },
    "period_over_period.clicks": {
      "value": 9002,
      "rendered": "9,002"
    },
    "period_over_period.hires": {
      "value": 0
    },
    "period_over_period.CTA": {
      "value": 2.09,
      "rendered": "2.09%"
    },
    "period_over_period.currency": {
      "value": "₹"
    },
    "period_over_period.CPC": {
      "value": 147.82
    },
    "period_over_period.CPA": {
      "value": 7078.29,
      "rendered": "7,078.29"
    },
    "period_over_period.spend_converted": {
      "value": 1330717.7,
      "rendered": "1,330,717.7"
    }
  },
  {
    "period_over_period.period_over_period_prev_current": {
      "value": "Previous"
    },
    "period_over_period.period_over_period_date_value": {
      "value": "2025-03-13"
    },
    "period_over_period.period_over_period_date_value_report": {
      "value": "2025-03-13",
      "filterable_value": "\"2025-03-13\""
    },
    "period_over_period.modified_date": {
      "value": "2025-04-12"
    },
    "period_over_period.applies": {
      "value": 247
    },
    "period_over_period.clicks": {
      "value": 10552,
      "rendered": "10,552"
    },
    "period_over_period.hires": {
      "value": 0
    },
    "period_over_period.CTA": {
      "value": 2.34,
      "rendered": "2.34%"
    },
    "period_over_period.currency": {
      "value": "₹"
    },
    "period_over_period.CPC": {
      "value": 171.52
    },
    "period_over_period.CPA": {
      "value": 7327.3,
      "rendered": "7,327.3"
    },
    "period_over_period.spend_converted": {
      "value": 1809844.14,
      "rendered": "1,809,844.14"
    }
  },
  {
    "period_over_period.period_over_period_prev_current": {
      "value": "Previous"
    },
    "period_over_period.period_over_period_date_value": {
      "value": "2025-03-14"
    },
    "period_over_period.period_over_period_date_value_report": {
      "value": "2025-03-14",
      "filterable_value": "\"2025-03-14\""
    },
    "period_over_period.modified_date": {
      "value": "2025-04-13"
    },
    "period_over_period.applies": {
      "value": 205
    },
    "period_over_period.clicks": {
      "value": 11385,
      "rendered": "11,385"
    },
    "period_over_period.hires": {
      "value": 0
    },
    "period_over_period.CTA": {
      "value": 1.8,
      "rendered": "1.80%"
    },
    "period_over_period.currency": {
      "value": "₹"
    },
    "period_over_period.CPC": {
      "value": 175.56
    },
    "period_over_period.CPA": {
      "value": 9750.01,
      "rendered": "9,750.01"
    },
    "period_over_period.spend_converted": {
      "value": 1998752.33,
      "rendered": "1,998,752.33"
    }
  },
  {
    "period_over_period.period_over_period_prev_current": {
      "value": "Previous"
    },
    "period_over_period.period_over_period_date_value": {
      "value": "2025-03-15"
    },
    "period_over_period.period_over_period_date_value_report": {
      "value": "2025-03-15",
      "filterable_value": "\"2025-03-15\""
    },
    "period_over_period.modified_date": {
      "value": "2025-04-14"
    },
    "period_over_period.applies": {
      "value": 163
    },
    "period_over_period.clicks": {
      "value": 8024,
      "rendered": "8,024"
    },
    "period_over_period.hires": {
      "value": 0
    },
    "period_over_period.CTA": {
      "value": 2.03,
      "rendered": "2.03%"
    },
    "period_over_period.currency": {
      "value": "₹"
    },
    "period_over_period.CPC": {
      "value": 228.9
    },
    "period_over_period.CPA": {
      "value": 11267.87,
      "rendered": "11,267.87"
    },
    "period_over_period.spend_converted": {
      "value": 1836662.82,
      "rendered": "1,836,662.82"
    }
  },
  {
    "period_over_period.period_over_period_prev_current": {
      "value": "Previous"
    },
    "period_over_period.period_over_period_date_value": {
      "value": "2025-03-16"
    },
    "period_over_period.period_over_period_date_value_report": {
      "value": "2025-03-16",
      "filterable_value": "\"2025-03-16\""
    },
    "period_over_period.modified_date": {
      "value": "2025-04-15"
    },
    "period_over_period.applies": {
      "value": 199
    },
    "period_over_period.clicks": {
      "value": 8769,
      "rendered": "8,769"
    },
    "period_over_period.hires": {
      "value": 0
    },
    "period_over_period.CTA": {
      "value": 2.27,
      "rendered": "2.27%"
    },
    "period_over_period.currency": {
      "value": "₹"
    },
    "period_over_period.CPC": {
      "value": 241.78
    },
    "period_over_period.CPA": {
      "value": 10654.21,
      "rendered": "10,654.21"
    },
    "period_over_period.spend_converted": {
      "value": 2120187.71,
      "rendered": "2,120,187.71"
    }
  },
  {
    "period_over_period.period_over_period_prev_current": {
      "value": "Previous"
    },
    "period_over_period.period_over_period_date_value": {
      "value": "2025-03-17"
    },
    "period_over_period.period_over_period_date_value_report": {
      "value": "2025-03-17",
      "filterable_value": "\"2025-03-17\""
    },
    "period_over_period.modified_date": {
      "value": "2025-04-16"
    },
    "period_over_period.applies": {
      "value": 194
    },
    "period_over_period.clicks": {
      "value": 10349,
      "rendered": "10,349"
    },
    "period_over_period.hires": {
      "value": 0
    },
    "period_over_period.CTA": {
      "value": 1.87,
      "rendered": "1.87%"
    },
    "period_over_period.currency": {
      "value": "₹"
    },
    "period_over_period.CPC": {
      "value": 167.03
    },
    "period_over_period.CPA": {
      "value": 8910.27,
      "rendered": "8,910.27"
    },
    "period_over_period.spend_converted": {
      "value": 1728591.55,
      "rendered": "1,728,591.55"
    }
  },
  {
    "period_over_period.period_over_period_prev_current": {
      "value": "Previous"
    },
    "period_over_period.period_over_period_date_value": {
      "value": "2025-03-18"
    },
    "period_over_period.period_over_period_date_value_report": {
      "value": "2025-03-18",
      "filterable_value": "\"2025-03-18\""
    },
    "period_over_period.modified_date": {
      "value": "2025-04-17"
    },
    "period_over_period.applies": {
      "value": 205
    },
    "period_over_period.clicks": {
      "value": 11330,
      "rendered": "11,330"
    },
    "period_over_period.hires": {
      "value": 0
    },
    "period_over_period.CTA": {
      "value": 1.81,
      "rendered": "1.81%"
    },
    "period_over_period.currency": {
      "value": "₹"
    },
    "period_over_period.CPC": {
      "value": 168.58
    },
    "period_over_period.CPA": {
      "value": 9317.1,
      "rendered": "9,317.1"
    },
    "period_over_period.spend_converted": {
      "value": 1910005.46,
      "rendered": "1,910,005.46"
    }
  },
  {
    "period_over_period.period_over_period_prev_current": {
      "value": "Previous"
    },
    "period_over_period.period_over_period_date_value": {
      "value": "2025-03-19"
    },
    "period_over_period.period_over_period_date_value_report": {
      "value": "2025-03-19",
      "filterable_value": "\"2025-03-19\""
    },
    "period_over_period.modified_date": {
      "value": "2025-04-18"
    },
    "period_over_period.applies": {
      "value": 238
    },
    "period_over_period.clicks": {
      "value": 9628,
      "rendered": "9,628"
    },
    "period_over_period.hires": {
      "value": 0
    },
    "period_over_period.CTA": {
      "value": 2.47,
      "rendered": "2.47%"
    },
    "period_over_period.currency": {
      "value": "₹"
    },
    "period_over_period.CPC": {
      "value": 213.26
    },
    "period_over_period.CPA": {
      "value": 8627.07,
      "rendered": "8,627.07"
    },
    "period_over_period.spend_converted": {
      "value": 2053243.63,
      "rendered": "2,053,243.63"
    }
  },
  {
    "period_over_period.period_over_period_prev_current": {
      "value": "Previous"
    },
    "period_over_period.period_over_period_date_value": {
      "value": "2025-03-20"
    },
    "period_over_period.period_over_period_date_value_report": {
      "value": "2025-03-20",
      "filterable_value": "\"2025-03-20\""
    },
    "period_over_period.modified_date": {
      "value": "2025-04-19"
    },
    "period_over_period.applies": {
      "value": 189
    },
    "period_over_period.clicks": {
      "value": 11034,
      "rendered": "11,034"
    },
    "period_over_period.hires": {
      "value": 0
    },
    "period_over_period.CTA": {
      "value": 1.71,
      "rendered": "1.71%"
    },
    "period_over_period.currency": {
      "value": "₹"
    },
    "period_over_period.CPC": {
      "value": 155.75
    },
    "period_over_period.CPA": {
      "value": 9092.57,
      "rendered": "9,092.57"
    },
    "period_over_period.spend_converted": {
      "value": 1718495.42,
      "rendered": "1,718,495.42"
    }
  },
  {
    "period_over_period.period_over_period_prev_current": {
      "value": "Previous"
    },
    "period_over_period.period_over_period_date_value": {
      "value": "2025-03-21"
    },
    "period_over_period.period_over_period_date_value_report": {
      "value": "2025-03-21",
      "filterable_value": "\"2025-03-21\""
    },
    "period_over_period.modified_date": {
      "value": "2025-04-20"
    },
    "period_over_period.applies": {
      "value": 137
    },
    "period_over_period.clicks": {
      "value": 9539,
      "rendered": "9,539"
    },
    "period_over_period.hires": {
      "value": 0
    },
    "period_over_period.CTA": {
      "value": 1.44,
      "rendered": "1.44%"
    },
    "period_over_period.currency": {
      "value": "₹"
    },
    "period_over_period.CPC": {
      "value": 128.82
    },
    "period_over_period.CPA": {
      "value": 8969.75,
      "rendered": "8,969.75"
    },
    "period_over_period.spend_converted": {
      "value": 1228855.42,
      "rendered": "1,228,855.42"
    }
  },
  {
    "period_over_period.period_over_period_prev_current": {
      "value": "Previous"
    },
    "period_over_period.period_over_period_date_value": {
      "value": "2025-03-22"
    },
    "period_over_period.period_over_period_date_value_report": {
      "value": "2025-03-22",
      "filterable_value": "\"2025-03-22\""
    },
    "period_over_period.modified_date": {
      "value": "2025-04-21"
    },
    "period_over_period.applies": {
      "value": 106
    },
    "period_over_period.clicks": {
      "value": 6601,
      "rendered": "6,601"
    },
    "period_over_period.hires": {
      "value": 0
    },
    "period_over_period.CTA": {
      "value": 1.61,
      "rendered": "1.61%"
    },
    "period_over_period.currency": {
      "value": "₹"
    },
    "period_over_period.CPC": {
      "value": 146.83
    },
    "period_over_period.CPA": {
      "value": 9143.73,
      "rendered": "9,143.73"
    },
    "period_over_period.spend_converted": {
      "value": 969235.15,
      "rendered": "969,235.15"
    }
  },
  {
    "period_over_period.period_over_period_prev_current": {
      "value": "Previous"
    },
    "period_over_period.period_over_period_date_value": {
      "value": "2025-03-23"
    },
    "period_over_period.period_over_period_date_value_report": {
      "value": "2025-03-23",
      "filterable_value": "\"2025-03-23\""
    },
    "period_over_period.modified_date": {
      "value": "2025-04-22"
    },
    "period_over_period.applies": {
      "value": 128
    },
    "period_over_period.clicks": {
      "value": 6853,
      "rendered": "6,853"
    },
    "period_over_period.hires": {
      "value": 0
    },
    "period_over_period.CTA": {
      "value": 1.87,
      "rendered": "1.87%"
    },
    "period_over_period.currency": {
      "value": "₹"
    },
    "period_over_period.CPC": {
      "value": 154.06
    },
    "period_over_period.CPA": {
      "value": 8248.49,
      "rendered": "8,248.49"
    },
    "period_over_period.spend_converted": {
      "value": 1055807.13,
      "rendered": "1,055,807.13"
    }
  },
  {
    "period_over_period.period_over_period_prev_current": {
      "value": "Previous"
    },
    "period_over_period.period_over_period_date_value": {
      "value": "2025-03-24"
    },
    "period_over_period.period_over_period_date_value_report": {
      "value": "2025-03-24",
      "filterable_value": "\"2025-03-24\""
    },
    "period_over_period.modified_date": {
      "value": "2025-04-23"
    },
    "period_over_period.applies": {
      "value": 175
    },
    "period_over_period.clicks": {
      "value": 8901,
      "rendered": "8,901"
    },
    "period_over_period.hires": {
      "value": 0
    },
    "period_over_period.CTA": {
      "value": 1.97,
      "rendered": "1.97%"
    },
    "period_over_period.currency": {
      "value": "₹"
    },
    "period_over_period.CPC": {
      "value": 179.38
    },
    "period_over_period.CPA": {
      "value": 9123.85,
      "rendered": "9,123.85"
    },
    "period_over_period.spend_converted": {
      "value": 1596673.92,
      "rendered": "1,596,673.92"
    }
  },
  {
    "period_over_period.period_over_period_prev_current": {
      "value": "Previous"
    },
    "period_over_period.period_over_period_date_value": {
      "value": "2025-03-25"
    },
    "period_over_period.period_over_period_date_value_report": {
      "value": "2025-03-25",
      "filterable_value": "\"2025-03-25\""
    },
    "period_over_period.modified_date": {
      "value": "2025-04-24"
    },
    "period_over_period.applies": {
      "value": 175
    },
    "period_over_period.clicks": {
      "value": 12752,
      "rendered": "12,752"
    },
    "period_over_period.hires": {
      "value": 0
    },
    "period_over_period.CTA": {
      "value": 1.37,
      "rendered": "1.37%"
    },
    "period_over_period.currency": {
      "value": "₹"
    },
    "period_over_period.CPC": {
      "value": 102.06
    },
    "period_over_period.CPA": {
      "value": 7436.66,
      "rendered": "7,436.66"
    },
    "period_over_period.spend_converted": {
      "value": 1301416.29,
      "rendered": "1,301,416.29"
    }
  },
  {
    "period_over_period.period_over_period_prev_current": {
      "value": "Previous"
    },
    "period_over_period.period_over_period_date_value": {
      "value": "2025-03-26"
    },
    "period_over_period.period_over_period_date_value_report": {
      "value": "2025-03-26",
      "filterable_value": "\"2025-03-26\""
    },
    "period_over_period.modified_date": {
      "value": "2025-04-25"
    },
    "period_over_period.applies": {
      "value": 170
    },
    "period_over_period.clicks": {
      "value": 14949,
      "rendered": "14,949"
    },
    "period_over_period.hires": {
      "value": 0
    },
    "period_over_period.CTA": {
      "value": 1.14,
      "rendered": "1.14%"
    },
    "period_over_period.currency": {
      "value": "₹"
    },
    "period_over_period.CPC": {
      "value": 85.26
    },
    "period_over_period.CPA": {
      "value": 7497.43,
      "rendered": "7,497.43"
    },
    "period_over_period.spend_converted": {
      "value": 1274563.7,
      "rendered": "1,274,563.7"
    }
  },
  {
    "period_over_period.period_over_period_prev_current": {
      "value": "Previous"
    },
    "period_over_period.period_over_period_date_value": {
      "value": "2025-03-27"
    },
    "period_over_period.period_over_period_date_value_report": {
      "value": "2025-03-27",
      "filterable_value": "\"2025-03-27\""
    },
    "period_over_period.modified_date": {
      "value": "2025-04-26"
    },
    "period_over_period.applies": {
      "value": 211
    },
    "period_over_period.clicks": {
      "value": 11959,
      "rendered": "11,959"
    },
    "period_over_period.hires": {
      "value": 0
    },
    "period_over_period.CTA": {
      "value": 1.76,
      "rendered": "1.76%"
    },
    "period_over_period.currency": {
      "value": "₹"
    },
    "period_over_period.CPC": {
      "value": 139.12
    },
    "period_over_period.CPA": {
      "value": 7884.88,
      "rendered": "7,884.88"
    },
    "period_over_period.spend_converted": {
      "value": 1663710.18,
      "rendered": "1,663,710.18"
    }
  },
  {
    "period_over_period.period_over_period_prev_current": {
      "value": "Previous"
    },
    "period_over_period.period_over_period_date_value": {
      "value": "2025-03-28"
    },
    "period_over_period.period_over_period_date_value_report": {
      "value": "2025-03-28",
      "filterable_value": "\"2025-03-28\""
    },
    "period_over_period.modified_date": {
      "value": "2025-04-27"
    },
    "period_over_period.applies": {
      "value": 168
    },
    "period_over_period.clicks": {
      "value": 7770,
      "rendered": "7,770"
    },
    "period_over_period.hires": {
      "value": 0
    },
    "period_over_period.CTA": {
      "value": 2.16,
      "rendered": "2.16%"
    },
    "period_over_period.currency": {
      "value": "₹"
    },
    "period_over_period.CPC": {
      "value": 164.94
    },
    "period_over_period.CPA": {
      "value": 7628.33,
      "rendered": "7,628.33"
    },
    "period_over_period.spend_converted": {
      "value": 1281558.82,
      "rendered": "1,281,558.82"
    }
  },
  {
    "period_over_period.period_over_period_prev_current": {
      "value": "Previous"
    },
    "period_over_period.period_over_period_date_value": {
      "value": "2025-03-29"
    },
    "period_over_period.period_over_period_date_value_report": {
      "value": "2025-03-29",
      "filterable_value": "\"2025-03-29\""
    },
    "period_over_period.modified_date": {
      "value": "2025-04-28"
    },
    "period_over_period.applies": {
      "value": 132
    },
    "period_over_period.clicks": {
      "value": 6960,
      "rendered": "6,960"
    },
    "period_over_period.hires": {
      "value": 0
    },
    "period_over_period.CTA": {
      "value": 1.9,
      "rendered": "1.90%"
    },
    "period_over_period.currency": {
      "value": "₹"
    },
    "period_over_period.CPC": {
      "value": 136.79
    },
    "period_over_period.CPA": {
      "value": 7212.37,
      "rendered": "7,212.37"
    },
    "period_over_period.spend_converted": {
      "value": 952032.59,
      "rendered": "952,032.59"
    }
  },
  {
    "period_over_period.period_over_period_prev_current": {
      "value": "Previous"
    },
    "period_over_period.period_over_period_date_value": {
      "value": "2025-03-30"
    },
    "period_over_period.period_over_period_date_value_report": {
      "value": "2025-03-30",
      "filterable_value": "\"2025-03-30\""
    },
    "period_over_period.modified_date": {
      "value": "2025-04-29"
    },
    "period_over_period.applies": {
      "value": 147
    },
    "period_over_period.clicks": {
      "value": 9083,
      "rendered": "9,083"
    },
    "period_over_period.hires": {
      "value": 0
    },
    "period_over_period.CTA": {
      "value": 1.62,
      "rendered": "1.62%"
    },
    "period_over_period.currency": {
      "value": "₹"
    },
    "period_over_period.CPC": {
      "value": 117.61
    },
    "period_over_period.CPA": {
      "value": 7267.23,
      "rendered": "7,267.23"
    },
    "period_over_period.spend_converted": {
      "value": 1068282.51,
      "rendered": "1,068,282.51"
    }
  },
  {
    "period_over_period.period_over_period_prev_current": {
      "value": "Previous"
    },
    "period_over_period.period_over_period_date_value": {
      "value": "2025-03-31"
    },
    "period_over_period.period_over_period_date_value_report": {
      "value": "2025-03-31",
      "filterable_value": "\"2025-03-31\""
    },
    "period_over_period.modified_date": {
      "value": "2025-04-30"
    },
    "period_over_period.applies": {
      "value": 157
    },
    "period_over_period.clicks": {
      "value": 8580,
      "rendered": "8,580"
    },
    "period_over_period.hires": {
      "value": 0
    },
    "period_over_period.CTA": {
      "value": 1.83,
      "rendered": "1.83%"
    },
    "period_over_period.currency": {
      "value": "₹"
    },
    "period_over_period.CPC": {
      "value": 166.8
    },
    "period_over_period.CPA": {
      "value": 9115.44,
      "rendered": "9,115.44"
    },
    "period_over_period.spend_converted": {
      "value": 1431123.38,
      "rendered": "1,431,123.38"
    }
  },
  {
    "period_over_period.period_over_period_prev_current": {
      "value": "Current"
    },
    "period_over_period.period_over_period_date_value": {
      "value": "2025-04-01"
    },
    "period_over_period.period_over_period_date_value_report": {
      "value": "2025-04-01",
      "filterable_value": "\"2025-04-01\""
    },
    "period_over_period.modified_date": {
      "value": "2025-04-01"
    },
    "period_over_period.applies": {
      "value": 131
    },
    "period_over_period.clicks": {
      "value": 7340,
      "rendered": "7,340"
    },
    "period_over_period.hires": {
      "value": 0
    },
    "period_over_period.CTA": {
      "value": 1.78,
      "rendered": "1.78%"
    },
    "period_over_period.currency": {
      "value": "₹"
    },
    "period_over_period.CPC": {
      "value": 126.12
    },
    "period_over_period.CPA": {
      "value": 7066.76,
      "rendered": "7,066.76"
    },
    "period_over_period.spend_converted": {
      "value": 925745.24,
      "rendered": "925,745.24"
    }
  },
  {
    "period_over_period.period_over_period_prev_current": {
      "value": "Current"
    },
    "period_over_period.period_over_period_date_value": {
      "value": "2025-04-02"
    },
    "period_over_period.period_over_period_date_value_report": {
      "value": "2025-04-02",
      "filterable_value": "\"2025-04-02\""
    },
    "period_over_period.modified_date": {
      "value": "2025-04-02"
    },
    "period_over_period.applies": {
      "value": 144
    },
    "period_over_period.clicks": {
      "value": 7961,
      "rendered": "7,961"
    },
    "period_over_period.hires": {
      "value": 0
    },
    "period_over_period.CTA": {
      "value": 1.81,
      "rendered": "1.81%"
    },
    "period_over_period.currency": {
      "value": "₹"
    },
    "period_over_period.CPC": {
      "value": 132.06
    },
    "period_over_period.CPA": {
      "value": 7300.79,
      "rendered": "7,300.79"
    },
    "period_over_period.spend_converted": {
      "value": 1051313.87,
      "rendered": "1,051,313.87"
    }
  },
  {
    "period_over_period.period_over_period_prev_current": {
      "value": "Current"
    },
    "period_over_period.period_over_period_date_value": {
      "value": "2025-04-03"
    },
    "period_over_period.period_over_period_date_value_report": {
      "value": "2025-04-03",
      "filterable_value": "\"2025-04-03\""
    },
    "period_over_period.modified_date": {
      "value": "2025-04-03"
    },
    "period_over_period.applies": {
      "value": 168
    },
    "period_over_period.clicks": {
      "value": 7437,
      "rendered": "7,437"
    },
    "period_over_period.hires": {
      "value": 0
    },
    "period_over_period.CTA": {
      "value": 2.26,
      "rendered": "2.26%"
    },
    "period_over_period.currency": {
      "value": "₹"
    },
    "period_over_period.CPC": {
      "value": 175.57
    },
    "period_over_period.CPA": {
      "value": 7772,
      "rendered": "7,772",
      "filterable_value": "7772.0"
    },
    "period_over_period.spend_converted": {
      "value": 1305695.63,
      "rendered": "1,305,695.63"
    }
  },
  {
    "period_over_period.period_over_period_prev_current": {
      "value": "Current"
    },
    "period_over_period.period_over_period_date_value": {
      "value": "2025-04-04"
    },
    "period_over_period.period_over_period_date_value_report": {
      "value": "2025-04-04",
      "filterable_value": "\"2025-04-04\""
    },
    "period_over_period.modified_date": {
      "value": "2025-04-04"
    },
    "period_over_period.applies": {
      "value": 159
    },
    "period_over_period.clicks": {
      "value": 7761,
      "rendered": "7,761"
    },
    "period_over_period.hires": {
      "value": 0
    },
    "period_over_period.CTA": {
      "value": 2.05,
      "rendered": "2.05%"
    },
    "period_over_period.currency": {
      "value": "₹"
    },
    "period_over_period.CPC": {
      "value": 169.96
    },
    "period_over_period.CPA": {
      "value": 8295.76,
      "rendered": "8,295.76"
    },
    "period_over_period.spend_converted": {
      "value": 1319025.83,
      "rendered": "1,319,025.83"
    }
  },
  {
    "period_over_period.period_over_period_prev_current": {
      "value": "Current"
    },
    "period_over_period.period_over_period_date_value": {
      "value": "2025-04-05"
    },
    "period_over_period.period_over_period_date_value_report": {
      "value": "2025-04-05",
      "filterable_value": "\"2025-04-05\""
    },
    "period_over_period.modified_date": {
      "value": "2025-04-05"
    },
    "period_over_period.applies": {
      "value": 117
    },
    "period_over_period.clicks": {
      "value": 7907,
      "rendered": "7,907"
    },
    "period_over_period.hires": {
      "value": 0
    },
    "period_over_period.CTA": {
      "value": 1.48,
      "rendered": "1.48%"
    },
    "period_over_period.currency": {
      "value": "₹"
    },
    "period_over_period.CPC": {
      "value": 131.26
    },
    "period_over_period.CPA": {
      "value": 8870.88,
      "rendered": "8,870.88"
    },
    "period_over_period.spend_converted": {
      "value": 1037893.23,
      "rendered": "1,037,893.23"
    }
  },
  {
    "period_over_period.period_over_period_prev_current": {
      "value": "Current"
    },
    "period_over_period.period_over_period_date_value": {
      "value": "2025-04-06"
    },
    "period_over_period.period_over_period_date_value_report": {
      "value": "2025-04-06",
      "filterable_value": "\"2025-04-06\""
    },
    "period_over_period.modified_date": {
      "value": "2025-04-06"
    },
    "period_over_period.applies": {
      "value": 139
    },
    "period_over_period.clicks": {
      "value": 7833,
      "rendered": "7,833"
    },
    "period_over_period.hires": {
      "value": 0
    },
    "period_over_period.CTA": {
      "value": 1.77,
      "rendered": "1.77%"
    },
    "period_over_period.currency": {
      "value": "₹"
    },
    "period_over_period.CPC": {
      "value": 159.59
    },
    "period_over_period.CPA": {
      "value": 8993.24,
      "rendered": "8,993.24"
    },
    "period_over_period.spend_converted": {
      "value": 1250060.79,
      "rendered": "1,250,060.79"
    }
  },
  {
    "period_over_period.period_over_period_prev_current": {
      "value": "Current"
    },
    "period_over_period.period_over_period_date_value": {
      "value": "2025-04-07"
    },
    "period_over_period.period_over_period_date_value_report": {
      "value": "2025-04-07",
      "filterable_value": "\"2025-04-07\""
    },
    "period_over_period.modified_date": {
      "value": "2025-04-07"
    },
    "period_over_period.applies": {
      "value": 159
    },
    "period_over_period.clicks": {
      "value": 9143,
      "rendered": "9,143"
    },
    "period_over_period.hires": {
      "value": 0
    },
    "period_over_period.CTA": {
      "value": 1.74,
      "rendered": "1.74%"
    },
    "period_over_period.currency": {
      "value": "₹"
    },
    "period_over_period.CPC": {
      "value": 123.78
    },
    "period_over_period.CPA": {
      "value": 7117.9,
      "rendered": "7,117.9"
    },
    "period_over_period.spend_converted": {
      "value": 1131745.55,
      "rendered": "1,131,745.55"
    }
  },
  {
    "period_over_period.period_over_period_prev_current": {
      "value": "Current"
    },
    "period_over_period.period_over_period_date_value": {
      "value": "2025-04-08"
    },
    "period_over_period.period_over_period_date_value_report": {
      "value": "2025-04-08",
      "filterable_value": "\"2025-04-08\""
    },
    "period_over_period.modified_date": {
      "value": "2025-04-08"
    },
    "period_over_period.applies": {
      "value": 150
    },
    "period_over_period.clicks": {
      "value": 8858,
      "rendered": "8,858"
    },
    "period_over_period.hires": {
      "value": 0
    },
    "period_over_period.CTA": {
      "value": 1.69,
      "rendered": "1.69%"
    },
    "period_over_period.currency": {
      "value": "₹"
    },
    "period_over_period.CPC": {
      "value": 128.96
    },
    "period_over_period.CPA": {
      "value": 7615.67,
      "rendered": "7,615.67"
    },
    "period_over_period.spend_converted": {
      "value": 1142350.41,
      "rendered": "1,142,350.41"
    }
  },
  {
    "period_over_period.period_over_period_prev_current": {
      "value": "Current"
    },
    "period_over_period.period_over_period_date_value": {
      "value": "2025-04-09"
    },
    "period_over_period.period_over_period_date_value_report": {
      "value": "2025-04-09",
      "filterable_value": "\"2025-04-09\""
    },
    "period_over_period.modified_date": {
      "value": "2025-04-09"
    },
    "period_over_period.applies": {
      "value": 147
    },
    "period_over_period.clicks": {
      "value": 8264,
      "rendered": "8,264"
    },
    "period_over_period.hires": {
      "value": 0
    },
    "period_over_period.CTA": {
      "value": 1.78,
      "rendered": "1.78%"
    },
    "period_over_period.currency": {
      "value": "₹"
    },
    "period_over_period.CPC": {
      "value": 138.01
    },
    "period_over_period.CPA": {
      "value": 7758.71,
      "rendered": "7,758.71"
    },
    "period_over_period.spend_converted": {
      "value": 1140530.32,
      "rendered": "1,140,530.32"
    }
  },
  {
    "period_over_period.period_over_period_prev_current": {
      "value": "Current"
    },
    "period_over_period.period_over_period_date_value": {
      "value": "2025-04-10"
    },
    "period_over_period.period_over_period_date_value_report": {
      "value": "2025-04-10",
      "filterable_value": "\"2025-04-10\""
    },
    "period_over_period.modified_date": {
      "value": "2025-04-10"
    },
    "period_over_period.applies": {
      "value": 147
    },
    "period_over_period.clicks": {
      "value": 8951,
      "rendered": "8,951"
    },
    "period_over_period.hires": {
      "value": 0
    },
    "period_over_period.CTA": {
      "value": 1.64,
      "rendered": "1.64%"
    },
    "period_over_period.currency": {
      "value": "₹"
    },
    "period_over_period.CPC": {
      "value": 151.01
    },
    "period_over_period.CPA": {
      "value": 9195.12,
      "rendered": "9,195.12"
    },
    "period_over_period.spend_converted": {
      "value": 1351682.18,
      "rendered": "1,351,682.18"
    }
  },
  {
    "period_over_period.period_over_period_prev_current": {
      "value": "Current"
    },
    "period_over_period.period_over_period_date_value": {
      "value": "2025-04-11"
    },
    "period_over_period.period_over_period_date_value_report": {
      "value": "2025-04-11",
      "filterable_value": "\"2025-04-11\""
    },
    "period_over_period.modified_date": {
      "value": "2025-04-11"
    },
    "period_over_period.applies": {
      "value": 140
    },
    "period_over_period.clicks": {
      "value": 7483,
      "rendered": "7,483"
    },
    "period_over_period.hires": {
      "value": 0
    },
    "period_over_period.CTA": {
      "value": 1.87,
      "rendered": "1.87%"
    },
    "period_over_period.currency": {
      "value": "₹"
    },
    "period_over_period.CPC": {
      "value": 188.92
    },
    "period_over_period.CPA": {
      "value": 10097.64,
      "rendered": "10,097.64"
    },
    "period_over_period.spend_converted": {
      "value": 1413669.5,
      "rendered": "1,413,669.5"
    }
  },
  {
    "period_over_period.period_over_period_prev_current": {
      "value": "Current"
    },
    "period_over_period.period_over_period_date_value": {
      "value": "2025-04-12"
    },
    "period_over_period.period_over_period_date_value_report": {
      "value": "2025-04-12",
      "filterable_value": "\"2025-04-12\""
    },
    "period_over_period.modified_date": {
      "value": "2025-04-12"
    },
    "period_over_period.applies": {
      "value": 106
    },
    "period_over_period.clicks": {
      "value": 7597,
      "rendered": "7,597"
    },
    "period_over_period.hires": {
      "value": 0
    },
    "period_over_period.CTA": {
      "value": 1.4,
      "rendered": "1.40%"
    },
    "period_over_period.currency": {
      "value": "₹"
    },
    "period_over_period.CPC": {
      "value": 152.08
    },
    "period_over_period.CPA": {
      "value": 10899.74,
      "rendered": "10,899.74"
    },
    "period_over_period.spend_converted": {
      "value": 1155372.77,
      "rendered": "1,155,372.77"
    }
  },
  {
    "period_over_period.period_over_period_prev_current": {
      "value": "Current"
    },
    "period_over_period.period_over_period_date_value": {
      "value": "2025-04-13"
    },
    "period_over_period.period_over_period_date_value_report": {
      "value": "2025-04-13",
      "filterable_value": "\"2025-04-13\""
    },
    "period_over_period.modified_date": {
      "value": "2025-04-13"
    },
    "period_over_period.applies": {
      "value": 125
    },
    "period_over_period.clicks": {
      "value": 8076,
      "rendered": "8,076"
    },
    "period_over_period.hires": {
      "value": 0
    },
    "period_over_period.CTA": {
      "value": 1.55,
      "rendered": "1.55%"
    },
    "period_over_period.currency": {
      "value": "₹"
    },
    "period_over_period.CPC": {
      "value": 155.99
    },
    "period_over_period.CPA": {
      "value": 10077.97,
      "rendered": "10,077.97"
    },
    "period_over_period.spend_converted": {
      "value": 1259746.47,
      "rendered": "1,259,746.47"
    }
  },
  {
    "period_over_period.period_over_period_prev_current": {
      "value": "Current"
    },
    "period_over_period.period_over_period_date_value": {
      "value": "2025-04-14"
    },
    "period_over_period.period_over_period_date_value_report": {
      "value": "2025-04-14",
      "filterable_value": "\"2025-04-14\""
    },
    "period_over_period.modified_date": {
      "value": "2025-04-14"
    },
    "period_over_period.applies": {
      "value": 155
    },
    "period_over_period.clicks": {
      "value": 9289,
      "rendered": "9,289"
    },
    "period_over_period.hires": {
      "value": 0
    },
    "period_over_period.CTA": {
      "value": 1.67,
      "rendered": "1.67%"
    },
    "period_over_period.currency": {
      "value": "₹"
    },
    "period_over_period.CPC": {
      "value": 125.11
    },
    "period_over_period.CPA": {
      "value": 7497.52,
      "rendered": "7,497.52"
    },
    "period_over_period.spend_converted": {
      "value": 1162114.83,
      "rendered": "1,162,114.83"
    }
  },
  {
    "period_over_period.period_over_period_prev_current": {
      "value": "Current"
    },
    "period_over_period.period_over_period_date_value": {
      "value": "2025-04-15"
    },
    "period_over_period.period_over_period_date_value_report": {
      "value": "2025-04-15",
      "filterable_value": "\"2025-04-15\""
    },
    "period_over_period.modified_date": {
      "value": "2025-04-15"
    },
    "period_over_period.applies": {
      "value": 219
    },
    "period_over_period.clicks": {
      "value": 13707,
      "rendered": "13,707"
    },
    "period_over_period.hires": {
      "value": 0
    },
    "period_over_period.CTA": {
      "value": 1.6,
      "rendered": "1.60%"
    },
    "period_over_period.currency": {
      "value": "₹"
    },
    "period_over_period.CPC": {
      "value": 120.73
    },
    "period_over_period.CPA": {
      "value": 7556.15,
      "rendered": "7,556.15"
    },
    "period_over_period.spend_converted": {
      "value": 1654795.84,
      "rendered": "1,654,795.84"
    }
  },
  {
    "period_over_period.period_over_period_prev_current": {
      "value": "Current"
    },
    "period_over_period.period_over_period_date_value": {
      "value": "2025-04-16"
    },
    "period_over_period.period_over_period_date_value_report": {
      "value": "2025-04-16",
      "filterable_value": "\"2025-04-16\""
    },
    "period_over_period.modified_date": {
      "value": "2025-04-16"
    },
    "period_over_period.applies": {
      "value": 203
    },
    "period_over_period.clicks": {
      "value": 13299,
      "rendered": "13,299"
    },
    "period_over_period.hires": {
      "value": 0
    },
    "period_over_period.CTA": {
      "value": 1.53,
      "rendered": "1.53%"
    },
    "period_over_period.currency": {
      "value": "₹"
    },
    "period_over_period.CPC": {
      "value": 134.65
    },
    "period_over_period.CPA": {
      "value": 8821.14,
      "rendered": "8,821.14"
    },
    "period_over_period.spend_converted": {
      "value": 1790691.05,
      "rendered": "1,790,691.05"
    }
  },
  {
    "period_over_period.period_over_period_prev_current": {
      "value": "Current"
    },
    "period_over_period.period_over_period_date_value": {
      "value": "2025-04-17"
    },
    "period_over_period.period_over_period_date_value_report": {
      "value": "2025-04-17",
      "filterable_value": "\"2025-04-17\""
    },
    "period_over_period.modified_date": {
      "value": "2025-04-17"
    },
    "period_over_period.applies": {
      "value": 133
    },
    "period_over_period.clicks": {
      "value": 9784,
      "rendered": "9,784"
    },
    "period_over_period.hires": {
      "value": 0
    },
    "period_over_period.CTA": {
      "value": 1.36,
      "rendered": "1.36%"
    },
    "period_over_period.currency": {
      "value": "₹"
    },
    "period_over_period.CPC": {
      "value": 170.97
    },
    "period_over_period.CPA": {
      "value": 12576.98,
      "rendered": "12,576.98"
    },
    "period_over_period.spend_converted": {
      "value": 1672738.44,
      "rendered": "1,672,738.44"
    }
  },
  {
    "period_over_period.period_over_period_prev_current": {
      "value": "Current"
    },
    "period_over_period.period_over_period_date_value": {
      "value": "2025-04-18"
    },
    "period_over_period.period_over_period_date_value_report": {
      "value": "2025-04-18",
      "filterable_value": "\"2025-04-18\""
    },
    "period_over_period.modified_date": {
      "value": "2025-04-18"
    },
    "period_over_period.applies": {
      "value": 121
    },
    "period_over_period.clicks": {
      "value": 6454,
      "rendered": "6,454"
    },
    "period_over_period.hires": {
      "value": 0
    },
    "period_over_period.CTA": {
      "value": 1.87,
      "rendered": "1.87%"
    },
    "period_over_period.currency": {
      "value": "₹"
    },
    "period_over_period.CPC": {
      "value": 233.04
    },
    "period_over_period.CPA": {
      "value": 12430.18,
      "rendered": "12,430.18"
    },
    "period_over_period.spend_converted": {
      "value": 1504051.22,
      "rendered": "1,504,051.22"
    }
  },
  {
    "period_over_period.period_over_period_prev_current": {
      "value": "Current"
    },
    "period_over_period.period_over_period_date_value": {
      "value": "2025-04-19"
    },
    "period_over_period.period_over_period_date_value_report": {
      "value": "2025-04-19",
      "filterable_value": "\"2025-04-19\""
    },
    "period_over_period.modified_date": {
      "value": "2025-04-19"
    },
    "period_over_period.applies": {
      "value": 113
    },
    "period_over_period.clicks": {
      "value": 8072,
      "rendered": "8,072"
    },
    "period_over_period.hires": {
      "value": 0
    },
    "period_over_period.CTA": {
      "value": 1.4,
      "rendered": "1.40%"
    },
    "period_over_period.currency": {
      "value": "₹"
    },
    "period_over_period.CPC": {
      "value": 150.81
    },
    "period_over_period.CPA": {
      "value": 10772.77,
      "rendered": "10,772.77"
    },
    "period_over_period.spend_converted": {
      "value": 1217322.7,
      "rendered": "1,217,322.7"
    }
  },
  {
    "period_over_period.period_over_period_prev_current": {
      "value": "Current"
    },
    "period_over_period.period_over_period_date_value": {
      "value": "2025-04-20"
    },
    "period_over_period.period_over_period_date_value_report": {
      "value": "2025-04-20",
      "filterable_value": "\"2025-04-20\""
    },
    "period_over_period.modified_date": {
      "value": "2025-04-20"
    },
    "period_over_period.applies": {
      "value": 101
    },
    "period_over_period.clicks": {
      "value": 8024,
      "rendered": "8,024"
    },
    "period_over_period.hires": {
      "value": 0
    },
    "period_over_period.CTA": {
      "value": 1.26,
      "rendered": "1.26%"
    },
    "period_over_period.currency": {
      "value": "₹"
    },
    "period_over_period.CPC": {
      "value": 144.34
    },
    "period_over_period.CPA": {
      "value": 11467.47,
      "rendered": "11,467.47"
    },
    "period_over_period.spend_converted": {
      "value": 1158214.65,
      "rendered": "1,158,214.65"
    }
  },
  {
    "period_over_period.period_over_period_prev_current": {
      "value": "Current"
    },
    "period_over_period.period_over_period_date_value": {
      "value": "2025-04-21"
    },
    "period_over_period.period_over_period_date_value_report": {
      "value": "2025-04-21",
      "filterable_value": "\"2025-04-21\""
    },
    "period_over_period.modified_date": {
      "value": "2025-04-21"
    },
    "period_over_period.applies": {
      "value": 152
    },
    "period_over_period.clicks": {
      "value": 8803,
      "rendered": "8,803"
    },
    "period_over_period.hires": {
      "value": 0
    },
    "period_over_period.CTA": {
      "value": 1.73,
      "rendered": "1.73%"
    },
    "period_over_period.currency": {
      "value": "₹"
    },
    "period_over_period.CPC": {
      "value": 188.32
    },
    "period_over_period.CPA": {
      "value": 10906.67,
      "rendered": "10,906.67"
    },
    "period_over_period.spend_converted": {
      "value": 1657813.38,
      "rendered": "1,657,813.38"
    }
  },
  {
    "period_over_period.period_over_period_prev_current": {
      "value": "Current"
    },
    "period_over_period.period_over_period_date_value": {
      "value": "2025-04-22"
    },
    "period_over_period.period_over_period_date_value_report": {
      "value": "2025-04-22",
      "filterable_value": "\"2025-04-22\""
    },
    "period_over_period.modified_date": {
      "value": "2025-04-22"
    },
    "period_over_period.applies": {
      "value": 168
    },
    "period_over_period.clicks": {
      "value": 11207,
      "rendered": "11,207"
    },
    "period_over_period.hires": {
      "value": 0
    },
    "period_over_period.CTA": {
      "value": 1.5,
      "rendered": "1.50%"
    },
    "period_over_period.currency": {
      "value": "₹"
    },
    "period_over_period.CPC": {
      "value": 169.02
    },
    "period_over_period.CPA": {
      "value": 11274.92,
      "rendered": "11,274.92"
    },
    "period_over_period.spend_converted": {
      "value": 1894187.32,
      "rendered": "1,894,187.32"
    }
  },
  {
    "period_over_period.period_over_period_prev_current": {
      "value": "Current"
    },
    "period_over_period.period_over_period_date_value": {
      "value": "2025-04-23"
    },
    "period_over_period.period_over_period_date_value_report": {
      "value": "2025-04-23",
      "filterable_value": "\"2025-04-23\""
    },
    "period_over_period.modified_date": {
      "value": "2025-04-23"
    },
    "period_over_period.applies": {
      "value": 192
    },
    "period_over_period.clicks": {
      "value": 10742,
      "rendered": "10,742"
    },
    "period_over_period.hires": {
      "value": 0
    },
    "period_over_period.CTA": {
      "value": 1.79,
      "rendered": "1.79%"
    },
    "period_over_period.currency": {
      "value": "₹"
    },
    "period_over_period.CPC": {
      "value": 201.67
    },
    "period_over_period.CPA": {
      "value": 11283.18,
      "rendered": "11,283.18"
    },
    "period_over_period.spend_converted": {
      "value": 2166370.8,
      "rendered": "2,166,370.8"
    }
  },
  {
    "period_over_period.period_over_period_prev_current": {
      "value": "Current"
    },
    "period_over_period.period_over_period_date_value": {
      "value": "2025-04-24"
    },
    "period_over_period.period_over_period_date_value_report": {
      "value": "2025-04-24",
      "filterable_value": "\"2025-04-24\""
    },
    "period_over_period.modified_date": {
      "value": "2025-04-24"
    },
    "period_over_period.applies": {
      "value": 201
    },
    "period_over_period.clicks": {
      "value": 11242,
      "rendered": "11,242"
    },
    "period_over_period.hires": {
      "value": 0
    },
    "period_over_period.CTA": {
      "value": 1.79,
      "rendered": "1.79%"
    },
    "period_over_period.currency": {
      "value": "₹"
    },
    "period_over_period.CPC": {
      "value": 200.55
    },
    "period_over_period.CPA": {
      "value": 11217.09,
      "rendered": "11,217.09"
    },
    "period_over_period.spend_converted": {
      "value": 2254635.03,
      "rendered": "2,254,635.03"
    }
  },
  {
    "period_over_period.period_over_period_prev_current": {
      "value": "Current"
    },
    "period_over_period.period_over_period_date_value": {
      "value": "2025-04-25"
    },
    "period_over_period.period_over_period_date_value_report": {
      "value": "2025-04-25",
      "filterable_value": "\"2025-04-25\""
    },
    "period_over_period.modified_date": {
      "value": "2025-04-25"
    },
    "period_over_period.applies": {
      "value": 183
    },
    "period_over_period.clicks": {
      "value": 12174,
      "rendered": "12,174"
    },
    "period_over_period.hires": {
      "value": 0
    },
    "period_over_period.CTA": {
      "value": 1.5,
      "rendered": "1.50%"
    },
    "period_over_period.currency": {
      "value": "₹"
    },
    "period_over_period.CPC": {
      "value": 235.96
    },
    "period_over_period.CPA": {
      "value": 15697.41,
      "rendered": "15,697.41"
    },
    "period_over_period.spend_converted": {
      "value": 2872626.39,
      "rendered": "2,872,626.39"
    }
  },
  {
    "period_over_period.period_over_period_prev_current": {
      "value": "Current"
    },
    "period_over_period.period_over_period_date_value": {
      "value": "2025-04-26"
    },
    "period_over_period.period_over_period_date_value_report": {
      "value": "2025-04-26",
      "filterable_value": "\"2025-04-26\""
    },
    "period_over_period.modified_date": {
      "value": "2025-04-26"
    },
    "period_over_period.applies": {
      "value": 171
    },
    "period_over_period.clicks": {
      "value": 12040,
      "rendered": "12,040"
    },
    "period_over_period.hires": {
      "value": 0
    },
    "period_over_period.CTA": {
      "value": 1.42,
      "rendered": "1.42%"
    },
    "period_over_period.currency": {
      "value": "₹"
    },
    "period_over_period.CPC": {
      "value": 235.88
    },
    "period_over_period.CPA": {
      "value": 16608.2,
      "rendered": "16,608.2"
    },
    "period_over_period.spend_converted": {
      "value": 2840002.22,
      "rendered": "2,840,002.22"
    }
  },
  {
    "period_over_period.period_over_period_prev_current": {
      "value": "Current"
    },
    "period_over_period.period_over_period_date_value": {
      "value": "2025-04-27"
    },
    "period_over_period.period_over_period_date_value_report": {
      "value": "2025-04-27",
      "filterable_value": "\"2025-04-27\""
    },
    "period_over_period.modified_date": {
      "value": "2025-04-27"
    },
    "period_over_period.applies": {
      "value": 144
    },
    "period_over_period.clicks": {
      "value": 10766,
      "rendered": "10,766"
    },
    "period_over_period.hires": {
      "value": 0
    },
    "period_over_period.CTA": {
      "value": 1.34,
      "rendered": "1.34%"
    },
    "period_over_period.currency": {
      "value": "₹"
    },
    "period_over_period.CPC": {
      "value": 184.2
    },
    "period_over_period.CPA": {
      "value": 13771.46,
      "rendered": "13,771.46"
    },
    "period_over_period.spend_converted": {
      "value": 1983089.84,
      "rendered": "1,983,089.84"
    }
  },
  {
    "period_over_period.period_over_period_prev_current": {
      "value": "Current"
    },
    "period_over_period.period_over_period_date_value": {
      "value": "2025-04-28"
    },
    "period_over_period.period_over_period_date_value_report": {
      "value": "2025-04-28",
      "filterable_value": "\"2025-04-28\""
    },
    "period_over_period.modified_date": {
      "value": "2025-04-28"
    },
    "period_over_period.applies": {
      "value": 191
    },
    "period_over_period.clicks": {
      "value": 12065,
      "rendered": "12,065"
    },
    "period_over_period.hires": {
      "value": 0
    },
    "period_over_period.CTA": {
      "value": 1.58,
      "rendered": "1.58%"
    },
    "period_over_period.currency": {
      "value": "₹"
    },
    "period_over_period.CPC": {
      "value": 149.97
    },
    "period_over_period.CPA": {
      "value": 9473.42,
      "rendered": "9,473.42"
    },
    "period_over_period.spend_converted": {
      "value": 1809423.25,
      "rendered": "1,809,423.25"
    }
  },
  {
    "period_over_period.period_over_period_prev_current": {
      "value": "Current"
    },
    "period_over_period.period_over_period_date_value": {
      "value": "2025-04-29"
    },
    "period_over_period.period_over_period_date_value_report": {
      "value": "2025-04-29",
      "filterable_value": "\"2025-04-29\""
    },
    "period_over_period.modified_date": {
      "value": "2025-04-29"
    },
    "period_over_period.applies": {
      "value": 220
    },
    "period_over_period.clicks": {
      "value": 11130,
      "rendered": "11,130"
    },
    "period_over_period.hires": {
      "value": 0
    },
    "period_over_period.CTA": {
      "value": 1.98,
      "rendered": "1.98%"
    },
    "period_over_period.currency": {
      "value": "₹"
    },
    "period_over_period.CPC": {
      "value": 163.6
    },
    "period_over_period.CPA": {
      "value": 8276.55,
      "rendered": "8,276.55"
    },
    "period_over_period.spend_converted": {
      "value": 1820842.06,
      "rendered": "1,820,842.06"
    }
  },
  {
    "period_over_period.period_over_period_prev_current": {
      "value": "Current"
    },
    "period_over_period.period_over_period_date_value": {
      "value": "2025-04-30"
    },
    "period_over_period.period_over_period_date_value_report": {
      "value": "2025-04-30",
      "filterable_value": "\"2025-04-30\""
    },
    "period_over_period.modified_date": {
      "value": "2025-04-30"
    },
    "period_over_period.applies": {
      "value": 72
    },
    "period_over_period.clicks": {
      "value": 2838,
      "rendered": "2,838"
    },
    "period_over_period.hires": {
      "value": 0
    },
    "period_over_period.CTA": {
      "value": 2.54,
      "rendered": "2.54%"
    },
    "period_over_period.currency": {
      "value": "₹"
    },
    "period_over_period.CPC": {
      "value": 163.71
    },
    "period_over_period.CPA": {
      "value": 6453.04,
      "rendered": "6,453.04"
    },
    "period_over_period.spend_converted": {
      "value": 464618.79,
      "rendered": "464,618.79"
    }
  }
]