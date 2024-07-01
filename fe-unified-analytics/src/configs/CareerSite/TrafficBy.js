export const TRAFFIC_BY_CONFIG = {
  "showTitle": true,
  "title": "Traffic by",
  "optionSelection": true,
  "parsePeriods": true,
  "plotTargetKey": "career_site_events.visitors_by_campaign",
  "plotValueKey": "value",
  "prevCurrentTargetKey": "career_site_events.prev_current",
  "prevCurrentValueKey": "value",
  "xAxisTargetKey": "career_site_events.event_date",
  "xAxisValueKey": "value",
  "chartColor": "#5C6BC0",
  "statPrefix": "Total",
  "statTargetFilter": "visitors",
  "filters": [
    {
      "name": "campaign",
      "isTrigger": true,
      "getOptionsFromFilters": true,
      "optionsTargetKey": "campaigns",
      "updateKey": "career_site_events.utm_campaign",
      "optionIdKey": "key",
      "optionValueKey": "display",
      "defaultOption": {
        "display": "All campaigns",
        "key": "-NULL"
      }
    },
    {
      "name": "visitors",
      "isTrigger": true,
      "updateKey": "career_site_events.visitors_by_campaign_param",
      "optionIdKey": "key",
      "optionValueKey": "display",
      "options": [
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
      ]
    }
  ],
  "filterTargets": [
    {
      "name": "visitors",
      "target": "career_site_events.visitors_by_campaign_param",
      "value": "value"
    },
    {
      "name": "campaign",
      "target": "career_site_events.utm_campaign",
      "value": "value"
    },
    {
      "name": "campaigns",
      "target": "career_site_events.campaigns",
      "value": "value"
    }
  ]
}

export const TRAFFIC_BY_DATA = [
  {
    "career_site_events.prev_current": {
      "value": "Current"
    },
    "career_site_events.event_date": {
      "value": "2024-06-25"
    },
    "career_site_events.visitors_by_campaign": {
      "value": 17,
      "filterable_value": "17.0"
    }
  },
  {
    "career_site_events.prev_current": {
      "value": "Current"
    },
    "career_site_events.event_date": {
      "value": "2024-06-24"
    },
    "career_site_events.visitors_by_campaign": {
      "value": 39,
      "filterable_value": "39.0"
    }
  },
  {
    "career_site_events.prev_current": {
      "value": "Current"
    },
    "career_site_events.event_date": {
      "value": "2024-06-23"
    },
    "career_site_events.visitors_by_campaign": {
      "value": 14,
      "filterable_value": "14.0"
    }
  },
  {
    "career_site_events.prev_current": {
      "value": "Current"
    },
    "career_site_events.event_date": {
      "value": "2024-06-22"
    },
    "career_site_events.visitors_by_campaign": {
      "value": 22,
      "filterable_value": "22.0"
    }
  },
  {
    "career_site_events.prev_current": {
      "value": "Current"
    },
    "career_site_events.event_date": {
      "value": "2024-06-21"
    },
    "career_site_events.visitors_by_campaign": {
      "value": 48,
      "filterable_value": "48.0"
    }
  },
  {
    "career_site_events.prev_current": {
      "value": "Current"
    },
    "career_site_events.event_date": {
      "value": "2024-06-20"
    },
    "career_site_events.visitors_by_campaign": {
      "value": 35,
      "filterable_value": "35.0"
    }
  },
  {
    "career_site_events.prev_current": {
      "value": "Current"
    },
    "career_site_events.event_date": {
      "value": "2024-06-19"
    },
    "career_site_events.visitors_by_campaign": {
      "value": 41,
      "filterable_value": "41.0"
    }
  },
  {
    "career_site_events.prev_current": {
      "value": "Current"
    },
    "career_site_events.event_date": {
      "value": "2024-06-18"
    },
    "career_site_events.visitors_by_campaign": {
      "value": 45,
      "filterable_value": "45.0"
    }
  },
  {
    "career_site_events.prev_current": {
      "value": "Current"
    },
    "career_site_events.event_date": {
      "value": "2024-06-17"
    },
    "career_site_events.visitors_by_campaign": {
      "value": 34,
      "filterable_value": "34.0"
    }
  },
  {
    "career_site_events.prev_current": {
      "value": "Current"
    },
    "career_site_events.event_date": {
      "value": "2024-06-16"
    },
    "career_site_events.visitors_by_campaign": {
      "value": 19,
      "filterable_value": "19.0"
    }
  },
  {
    "career_site_events.prev_current": {
      "value": "Current"
    },
    "career_site_events.event_date": {
      "value": "2024-06-15"
    },
    "career_site_events.visitors_by_campaign": {
      "value": 25,
      "filterable_value": "25.0"
    }
  },
  {
    "career_site_events.prev_current": {
      "value": "Current"
    },
    "career_site_events.event_date": {
      "value": "2024-06-14"
    },
    "career_site_events.visitors_by_campaign": {
      "value": 48,
      "filterable_value": "48.0"
    }
  },
  {
    "career_site_events.prev_current": {
      "value": "Current"
    },
    "career_site_events.event_date": {
      "value": "2024-06-13"
    },
    "career_site_events.visitors_by_campaign": {
      "value": 92,
      "filterable_value": "92.0"
    }
  },
  {
    "career_site_events.prev_current": {
      "value": "Current"
    },
    "career_site_events.event_date": {
      "value": "2024-06-12"
    },
    "career_site_events.visitors_by_campaign": {
      "value": 92,
      "filterable_value": "92.0"
    }
  },
  {
    "career_site_events.prev_current": {
      "value": "Current"
    },
    "career_site_events.event_date": {
      "value": "2024-06-11"
    },
    "career_site_events.visitors_by_campaign": {
      "value": 88,
      "filterable_value": "88.0"
    }
  },
  {
    "career_site_events.prev_current": {
      "value": "Current"
    },
    "career_site_events.event_date": {
      "value": "2024-06-10"
    },
    "career_site_events.visitors_by_campaign": {
      "value": 121,
      "filterable_value": "121.0"
    }
  },
  {
    "career_site_events.prev_current": {
      "value": "Current"
    },
    "career_site_events.event_date": {
      "value": "2024-06-09"
    },
    "career_site_events.visitors_by_campaign": {
      "value": 5,
      "filterable_value": "5.0"
    }
  },
  {
    "career_site_events.prev_current": {
      "value": "Current"
    },
    "career_site_events.event_date": {
      "value": "2024-06-08"
    },
    "career_site_events.visitors_by_campaign": {
      "value": 20,
      "filterable_value": "20.0"
    }
  },
  {
    "career_site_events.prev_current": {
      "value": "Current"
    },
    "career_site_events.event_date": {
      "value": "2024-06-07"
    },
    "career_site_events.visitors_by_campaign": {
      "value": 61,
      "filterable_value": "61.0"
    }
  },
  {
    "career_site_events.prev_current": {
      "value": "Current"
    },
    "career_site_events.event_date": {
      "value": "2024-06-06"
    },
    "career_site_events.visitors_by_campaign": {
      "value": 54,
      "filterable_value": "54.0"
    }
  },
  {
    "career_site_events.prev_current": {
      "value": "Current"
    },
    "career_site_events.event_date": {
      "value": "2024-06-05"
    },
    "career_site_events.visitors_by_campaign": {
      "value": 72,
      "filterable_value": "72.0"
    }
  },
  {
    "career_site_events.prev_current": {
      "value": "Current"
    },
    "career_site_events.event_date": {
      "value": "2024-06-04"
    },
    "career_site_events.visitors_by_campaign": {
      "value": 59,
      "filterable_value": "59.0"
    }
  },
  {
    "career_site_events.prev_current": {
      "value": "Current"
    },
    "career_site_events.event_date": {
      "value": "2024-06-03"
    },
    "career_site_events.visitors_by_campaign": {
      "value": 55,
      "filterable_value": "55.0"
    }
  },
  {
    "career_site_events.prev_current": {
      "value": "Current"
    },
    "career_site_events.event_date": {
      "value": "2024-06-02"
    },
    "career_site_events.visitors_by_campaign": {
      "value": 28,
      "filterable_value": "28.0"
    }
  },
  {
    "career_site_events.prev_current": {
      "value": "Current"
    },
    "career_site_events.event_date": {
      "value": "2024-06-01"
    },
    "career_site_events.visitors_by_campaign": {
      "value": 44,
      "filterable_value": "44.0"
    }
  },
  {
    "career_site_events.prev_current": {
      "value": "Previous"
    },
    "career_site_events.event_date": {
      "value": "2024-05-31"
    },
    "career_site_events.visitors_by_campaign": {
      "value": 49,
      "filterable_value": "49.0"
    }
  },
  {
    "career_site_events.prev_current": {
      "value": "Previous"
    },
    "career_site_events.event_date": {
      "value": "2024-05-30"
    },
    "career_site_events.visitors_by_campaign": {
      "value": 51,
      "filterable_value": "51.0"
    }
  },
  {
    "career_site_events.prev_current": {
      "value": "Previous"
    },
    "career_site_events.event_date": {
      "value": "2024-05-29"
    },
    "career_site_events.visitors_by_campaign": {
      "value": 80,
      "filterable_value": "80.0"
    }
  },
  {
    "career_site_events.prev_current": {
      "value": "Previous"
    },
    "career_site_events.event_date": {
      "value": "2024-05-28"
    },
    "career_site_events.visitors_by_campaign": {
      "value": 32,
      "filterable_value": "32.0"
    }
  },
  {
    "career_site_events.prev_current": {
      "value": "Previous"
    },
    "career_site_events.event_date": {
      "value": "2024-05-27"
    },
    "career_site_events.visitors_by_campaign": {
      "value": 1,
      "filterable_value": "1.0"
    }
  },
  {
    "career_site_events.prev_current": {
      "value": "Previous"
    },
    "career_site_events.event_date": {
      "value": "2024-05-22"
    },
    "career_site_events.visitors_by_campaign": {
      "value": 8,
      "filterable_value": "8.0"
    }
  },
  {
    "career_site_events.prev_current": {
      "value": "Previous"
    },
    "career_site_events.event_date": {
      "value": "2024-05-21"
    },
    "career_site_events.visitors_by_campaign": {
      "value": 32,
      "filterable_value": "32.0"
    }
  },
  {
    "career_site_events.prev_current": {
      "value": "Previous"
    },
    "career_site_events.event_date": {
      "value": "2024-05-20"
    },
    "career_site_events.visitors_by_campaign": {
      "value": 20,
      "filterable_value": "20.0"
    }
  },
  {
    "career_site_events.prev_current": {
      "value": "Previous"
    },
    "career_site_events.event_date": {
      "value": "2024-05-19"
    },
    "career_site_events.visitors_by_campaign": {
      "value": 13,
      "filterable_value": "13.0"
    }
  },
  {
    "career_site_events.prev_current": {
      "value": "Previous"
    },
    "career_site_events.event_date": {
      "value": "2024-05-18"
    },
    "career_site_events.visitors_by_campaign": {
      "value": 20,
      "filterable_value": "20.0"
    }
  },
  {
    "career_site_events.prev_current": {
      "value": "Previous"
    },
    "career_site_events.event_date": {
      "value": "2024-05-17"
    },
    "career_site_events.visitors_by_campaign": {
      "value": 36,
      "filterable_value": "36.0"
    }
  },
  {
    "career_site_events.prev_current": {
      "value": "Previous"
    },
    "career_site_events.event_date": {
      "value": "2024-05-16"
    },
    "career_site_events.visitors_by_campaign": {
      "value": 25,
      "filterable_value": "25.0"
    }
  },
  {
    "career_site_events.prev_current": {
      "value": "Previous"
    },
    "career_site_events.event_date": {
      "value": "2024-05-15"
    },
    "career_site_events.visitors_by_campaign": {
      "value": 45,
      "filterable_value": "45.0"
    }
  },
  {
    "career_site_events.prev_current": {
      "value": "Previous"
    },
    "career_site_events.event_date": {
      "value": "2024-05-14"
    },
    "career_site_events.visitors_by_campaign": {
      "value": 55,
      "filterable_value": "55.0"
    }
  },
  {
    "career_site_events.prev_current": {
      "value": "Previous"
    },
    "career_site_events.event_date": {
      "value": "2024-05-13"
    },
    "career_site_events.visitors_by_campaign": {
      "value": 47,
      "filterable_value": "47.0"
    }
  }
]