export const CONVERSION_CONFIG = {
    "showTitle": true,
    "title": "Conversion",
    "orientation": "vertical",
    "isDiffIconRequired": true,
    "descriptionSuffix": " from previous period",
    "descriptionDefaultText": "No change from previous period",
    "titleAtTop": true,
    "dataConfig": [
        {
            "countTargetKey": "visitors_started_the_application",
            "countValueKey": "rendered",
            "descriptionTargetKey": "apply_start_diff",
            "descriptionValueKey": "rendered",
            "title": "Visitors started the application"
        },
        {
            "countTargetKey": "visitors_completed_the_application",
            "countValueKey": "rendered",
            "descriptionTargetKey": "apply_completed_diff",
            "descriptionValueKey": "rendered",
            "title": "Visitors completed the application"
        }
    ],
    "titleAtTop" : true,
};

export const CONVERSION_DATA = [
  {
      "conversions.prev_current": {
          "value": "Previous"
      },
      "conversions.job_site_visits": {
          "value": 14423,
          "rendered": "14,423"
      },
      "conversions.apply_started": {
          "value": 5495,
          "rendered": "5,495"
      },
      "conversions.apply_completed": {
          "value": 4232,
          "rendered": "4,232"
      },
      "visitors_started_the_application": {
          "value": 0.38098869860639256,
          "rendered": "38.10%"
      },
      "visitors_completed_the_application": {
          "value": 0.2934202315745684,
          "rendered": "29.34%"
      },
      "apply_start_diff": {
          "value": null,
          "rendered": "∅"
      },
      "apply_completed_diff": {
          "value": null,
          "rendered": "∅"
      }
  },
  {
      "conversions.prev_current": {
          "value": "Current"
      },
      "conversions.job_site_visits": {
          "value": 10316,
          "rendered": "10,316"
      },
      "conversions.apply_started": {
          "value": 3993,
          "rendered": "3,993"
      },
      "conversions.apply_completed": {
          "value": 3144,
          "rendered": "3,144"
      },
      "visitors_started_the_application": {
          "value": 0.3870686312524234,
          "rendered": "38.71%"
      },
      "visitors_completed_the_application": {
          "value": 0.30476929042264445,
          "rendered": "30.48%"
      },
      "apply_start_diff": {
          "value": 0.01595830182960927,
          "rendered": "1.60%"
      },
      "apply_completed_diff": {
          "value": 0.038678515067533184,
          "rendered": "3.87%"
      }
  }
]