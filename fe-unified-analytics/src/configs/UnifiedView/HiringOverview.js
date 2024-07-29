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
  dateTargetKey: "hiring_overview.event_date",
  dateValueKey: "value",
  "dataConfig": [
    {
      "title": "Time to fill",
      "countTargetKey": "hiring_overview.time_to_fill",
      "countValueKey": "value",
      type: "averageTime"
    },
    {
      "title": "Time to hire",
      "countTargetKey": "hiring_overview.time_to_hire",
      "countValueKey": "value",
      type: "averageTime"
    },
    {
      "title": "Offer acceptance rate",
      "countTargetKey": "hiring_overview.offer_acceptance_rate",
      "countValueKey": "value",
      type: "averagePercentage"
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
      "value": 6.088002,
      "rendered": "7.09"
    },
    "hiring_overview.time_to_hire": {
      "value": 5.747549,
      "rendered": "6.75"
    },
    "hiring_overview.offer_acceptance_rate": {
      "value": 42.3762,
      "rendered": "62.38"
    }
  },
  {
    "hiring_overview.prev_current": {
      "value": "Current"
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
  }
]
