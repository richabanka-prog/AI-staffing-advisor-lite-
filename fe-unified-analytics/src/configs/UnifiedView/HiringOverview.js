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
      "value": "2024-09-14"
    },
    "hiring_overview.time_to_fill": {
      "value": 2595.185664,
      "rendered": "2,595.185664"
    },
    "hiring_overview.time_to_hire": {
      "value": null,
      "filterable_value": "NULL"
    },
    "hiring_overview.offer_acceptance_rate": {
      "value": null,
      "filterable_value": "NULL"
    },
    "time_to_fill": {
      "rendered": "108 days, 3 hours",
      "value": "108 days, 3 hours"
    },
    "time_to_hire": {
      "rendered": " days,  hours",
      "value": " days,  hours"
    }
  },
  {
    "hiring_overview.prev_current": {
      "value": "Current"
    },
    "hiring_overview.event_date": {
      "value": "2024-09-15"
    },
    "hiring_overview.time_to_fill": {
      "value": 2595.185664,
      "rendered": "2,595.2650320000002"
    },
    "hiring_overview.time_to_hire": {
      "value": null,
      "filterable_value": "NULL"
    },
    "hiring_overview.offer_acceptance_rate": {
      "value": null,
      "filterable_value": "NULL"
    },
    "time_to_fill": {
      "rendered": "108 days, 3 hours",
      "value": "108 days, 3 hours"
    },
    "time_to_hire": {
      "rendered": " days,  hours",
      "value": " days,  hours"
    }
  }
]