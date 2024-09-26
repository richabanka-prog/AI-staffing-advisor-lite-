export const CONVERSION_PERCENTAGE_CONFIG = {
  showTitle: true,
  title: "Conversion percentage",
  scoreTargetKey: "conversion_percentage.conversion_percentage",
  scoreValueKey: "value",
  xAxisTargetKey: "conversion_percentage.event_date",
  xAxisValueKey: "value",
  scoreLabel: "conversion",
  progressBarColorRequired: true,
  statsConfig: [
    {
      label: "Organic",
      targetKey: "conversion_percentage.conversion_organic",
      valueKey: "value",
    },
    {
      label: "Programmatic",
      targetKey: "conversion_percentage.conversion_programmatic",
      valueKey: "value",
    },
    {
      label: "CRM",
      targetKey: "conversion_percentage.conversion_crm",
      valueKey: "value",
    },
    // {
    //   label: "Others",
    //   targetKey: "crm_talent_quality_score.relevant_users_users_percent",
    //   valueKey: "value",
    // },
  ],
};

export const CONVERSION_PERCENTAGE_DATA = [
  {
      "conversion_percentage.event_date": {
          "value": "2024-08-01"
      },
      "conversion_percentage.conversion_organic": {
          "value": 0.095919,
          "rendered": "10%"
      },
      "conversion_percentage.conversion_programmatic": {
          "value": null,
          "filterable_value": "NULL"
      },
      "conversion_percentage.conversion_crm": {
          "value": 0.133333,
          "rendered": "13%"
      },
      "conversion_percentage.conversion_percentage": {
          "value": 0.1052725,
          "rendered": "11%"
      }
  },
  {
      "conversion_percentage.event_date": {
          "value": "2024-08-02"
      },
      "conversion_percentage.conversion_organic": {
          "value": 0.165617125,
          "rendered": "17%"
      },
      "conversion_percentage.conversion_programmatic": {
          "value": null,
          "filterable_value": "NULL"
      },
      "conversion_percentage.conversion_crm": {
          "value": 0.122222,
          "rendered": "12%"
      },
      "conversion_percentage.conversion_percentage": {
          "value": 0.15787345,
          "rendered": "16%"
      }
  },
  {
      "conversion_percentage.event_date": {
          "value": "2024-08-03"
      },
      "conversion_percentage.conversion_organic": {
          "value": 0.153908916666667,
          "rendered": "15%"
      },
      "conversion_percentage.conversion_programmatic": {
          "value": null,
          "filterable_value": "NULL"
      },
      "conversion_percentage.conversion_crm": {
          "value": 0.414814666666667,
          "rendered": "41%"
      },
      "conversion_percentage.conversion_percentage": {
          "value": 0.245358411111111,
          "rendered": "25%"
      }
  },
  {
      "conversion_percentage.event_date": {
          "value": "2024-08-04"
      },
      "conversion_percentage.conversion_organic": {
          "value": 0.152006104166667,
          "rendered": "15%"
      },
      "conversion_percentage.conversion_programmatic": {
          "value": null,
          "filterable_value": "NULL"
      },
      "conversion_percentage.conversion_crm": {
          "value": 0.414814666666667,
          "rendered": "41%"
      },
      "conversion_percentage.conversion_percentage": {
          "value": 0.220593225,
          "rendered": "22%"
      }
  },
  {
      "conversion_percentage.event_date": {
          "value": "2024-08-05"
      },
      "conversion_percentage.conversion_organic": {
          "value": 0.216305583333333,
          "rendered": "22%"
      },
      "conversion_percentage.conversion_programmatic": {
          "value": null,
          "filterable_value": "NULL"
      },
      "conversion_percentage.conversion_crm": {
          "value": 0.414814666666667,
          "rendered": "41%"
      },
      "conversion_percentage.conversion_percentage": {
          "value": 0.27117528,
          "rendered": "27%"
      }
  }
]