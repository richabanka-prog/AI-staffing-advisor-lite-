export const HIRING_DIFFICULTY_CONFIG = {
  "showTitle": true,
  "title": "Hiring difficulty",
  "labelTargetKey": "talent_neuron_hiring_difficulty.hiring_difficulty_label",
  "labelValueKey": "value",
  "scoreTargetKey": "talent_neuron_hiring_difficulty.hiring_difficulty_score",
  "scoreValueKey": "value",
  "description": "There are approximately $$1 candidate(s) per opening in the $$2 area",
  "descriptionKeys": [
    {
      "targetKey": "talent_neuron_supply_demand_ratio.supply_demand_ratio",
      "valueKey": "value"
    },
    {
      "targetKey": "talent_neuron_hiring_difficulty.location_label",
      "valueKey": "value"
    }
  ],
  "colors": [
    "#4FAD53",
    "#D3D57C",
    "#FFCC69",
    "#ED8C8C",
    "#E74B4B"
  ],
  "textColors": [
    "#4EAA52",
    "#B6B837",
    "#E2A736",
    "#E55757",
    "#D55555"
  ],
  "legends": [
    "Less difficult",
    "Very difficult"
  ],
  "scale": [
    20,
    20,
    20,
    20,
    20
  ],
  "scoreMap": [
    2,
    4,
    6,
    8,
    10
  ]
}

export const HIRING_DIFFICULTY_DATA = [
  {
    "talent_neuron_hiring_difficulty.hiring_difficulty_label": {
      "value": "Good"
    },
    "talent_neuron_hiring_difficulty.location_label": {
      "value": "Albany MSA, GA",
      "filterable_value": "\"Albany MSA, GA\""
    },
    "talent_neuron_hiring_difficulty.hiring_difficulty_score": {
      "value": "10"
    },
    "talent_neuron_supply_demand_ratio.supply_demand_ratio": {
      "value": 8.5
    },
    "talent_neuron_hiring_difficulty.date": {
      "value": "2024-12-01"
    }
  }
]
