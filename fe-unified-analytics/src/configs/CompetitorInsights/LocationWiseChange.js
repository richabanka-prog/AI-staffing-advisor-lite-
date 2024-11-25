export const LOCATION_WISE_CHANGE_CONFIG = {
  showTitle: true,
  title: "Location wise change",
  optionSelection: true,
  "filters": [
    {
      "name": "jobPostings",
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
  ],
  colors: [
    "#7681E8",
    "#649EF5",
    "#59CEE0",
    "#C5E08C",
    "#9FA6B2"
  ],
}