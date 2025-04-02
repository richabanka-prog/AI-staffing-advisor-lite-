export const CONVERSION_PERCENTAGE_CONFIG = {
  showTitle: true,
  title: "Conversion percentage",
  scoreTargetKey: "conversion_percentage.conversion_percentage",
  scoreValueKey: "value",
  scoreType : "percentage",
  xAxisTargetKey: "conversion_percentage.event_date",
  xAxisValueKey: "value",
  scoreLabel: "conversion",
  progressBarColorRequired: true,
  statsConfig: [
    {
      label: "Organic",
      targetKey: "conversion_percentage.conversion_organic",
      valueKey: "value",
      type : "percentage",
    },
    {
      label: "Programmatic",
      targetKey: "conversion_percentage.conversion_programmatic",
      valueKey: "value",
      type : "percentage",
    },
    {
      label: "CRM",
      targetKey: "conversion_percentage.conversion_crm",
      valueKey: "value",
      type : "percentage",
    },
  ],
};

export const CONVERSION_PERCENTAGE_DATA = [
    {
        "conversion_percentage.event_date": {
            "value": "2024-09-01"
        },
        "conversion_percentage.conversion_organic": {
            "value": 0.27696975,
            "rendered": "28%"
        },
        "conversion_percentage.conversion_programmatic": {
            "value": null,
            "filterable_value": "NULL"
        },
        "conversion_percentage.conversion_crm": {
            "value": null,
            "filterable_value": "NULL"
        },
        "conversion_percentage.conversion_percentage": {
            "value": 0.27696975,
            "rendered": "28%"
        }
    },
    {
        "conversion_percentage.event_date": {
            "value": "2024-09-02"
        },
        "conversion_percentage.conversion_organic": {
            "value": 0.243065708333333,
            "rendered": "24%"
        },
        "conversion_percentage.conversion_programmatic": {
            "value": null,
            "filterable_value": "NULL"
        },
        "conversion_percentage.conversion_crm": {
            "value": 0.125,
            "rendered": "13%"
        },
        "conversion_percentage.conversion_percentage": {
            "value": 0.2325455,
            "rendered": "23%"
        }
    },
    {
        "conversion_percentage.event_date": {
            "value": "2024-09-03"
        },
        "conversion_percentage.conversion_organic": {
            "value": 0.460208972222222,
            "rendered": "46%"
        },
        "conversion_percentage.conversion_programmatic": {
            "value": null,
            "filterable_value": "NULL"
        },
        "conversion_percentage.conversion_crm": {
            "value": 0.125,
            "rendered": "13%"
        },
        "conversion_percentage.conversion_percentage": {
            "value": 0.4531955,
            "rendered": "45%"
        }
    }
]