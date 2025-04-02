export const ENGAGEMENT_SCORE_CONFIG = {
  "showTitle": true,
  "title": "Engagement score",
  "scoreTargetKey": "engagement_conversion_scores.engagement_score",
  "scoreValueKey": "value",
  "xAxisTargetKey": "engagement_conversion_scores.event_date",
  "xAxisValueKey": "value",
  "scoreLabel": "Score",
  "progressBarColorRequired": true,
  "statsConfig": [
    {
      "label": "Directly landing on career site",
      "targetKey": "engagement_conversion_scores.engagement_organic",
      "valueKey": "value"
    },
    {
      "label": "Through Programmatic",
      "targetKey": "engagement_conversion_scores.engagement_programmatic",
      "valueKey": "value"
    },
    {
      "label": "Through CRM",
      "targetKey": "engagement_conversion_scores.engagement_crm",
      "valueKey": "value"
    }
  ]
}

export const ENGAGEMENT_SCORE_DATA = [
  {
    "engagement_conversion_scores.event_date": {
      "value": "2024-10-28"
    },
    "engagement_conversion_scores.engagement_crm": {
      "value": null,
      "filterable_value": "NULL"
    },
    "engagement_conversion_scores.engagement_organic": {
      "value": 100,
      "rendered": "100",
      "filterable_value": "100.0"
    },
    "engagement_conversion_scores.engagement_programmatic": {
      "value": null,
      "filterable_value": "NULL"
    },
    "engagement_conversion_scores.engagement_score": {
      "value": 60,
      "rendered": "100",
      "filterable_value": "100.0"
    }
  },
  {
    "engagement_conversion_scores.event_date": {
      "value": "2024-10-29"
    },
    "engagement_conversion_scores.engagement_crm": {
      "value": null,
      "filterable_value": "NULL"
    },
    "engagement_conversion_scores.engagement_organic": {
      "value": 100,
      "rendered": "100",
      "filterable_value": "100.0"
    },
    "engagement_conversion_scores.engagement_programmatic": {
      "value": null,
      "filterable_value": "NULL"
    },
    "engagement_conversion_scores.engagement_score": {
      "value": 60,
      "rendered": "100",
      "filterable_value": "100.0"
    }
  },
  {
    "engagement_conversion_scores.event_date": {
      "value": "2024-10-30"
    },
    "engagement_conversion_scores.engagement_crm": {
      "value": null,
      "filterable_value": "NULL"
    },
    "engagement_conversion_scores.engagement_organic": {
      "value": 100,
      "rendered": "100",
      "filterable_value": "100.0"
    },
    "engagement_conversion_scores.engagement_programmatic": {
      "value": null,
      "filterable_value": "NULL"
    },
    "engagement_conversion_scores.engagement_score": {
      "value": 60,
      "rendered": "100",
      "filterable_value": "100.0"
    }
  }
]