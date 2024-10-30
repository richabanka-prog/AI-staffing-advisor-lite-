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
      "value": "2024-10-30"
    },
    "career_site_events.visitors_by_campaign": {
      "value": 0,
      "filterable_value": "0.0"
    }
  },
  {
    "career_site_events.prev_current": {
      "value": "Current"
    },
    "career_site_events.event_date": {
      "value": "2024-10-29"
    },
    "career_site_events.visitors_by_campaign": {
      "value": 8,
      "filterable_value": "8.0"
    }
  },
  {
    "career_site_events.prev_current": {
      "value": "Current"
    },
    "career_site_events.event_date": {
      "value": "2024-10-28"
    },
    "career_site_events.visitors_by_campaign": {
      "value": 9,
      "filterable_value": "9.0"
    }
  }
]