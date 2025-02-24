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
    30,
    20,
    20,
    30
  ],
  "scoreMap": [
    4,
    6,
    8,
    10
  ]
}

export const HIRING_DIFFICULTY_DATA = [
  {
    "talent_neuron_hiring_difficulty.hiring_difficulty_label": {
      "value": "Very difficult"
    },
    "talent_neuron_hiring_difficulty.location_label": {
      "value": "Cambridge MSA, Cambridgeshire",
      "filterable_value": "\"Cambridge MSA, Cambridgeshire\""
    },
    "talent_neuron_hiring_difficulty.hiring_difficulty_score": {
      "value": "10"
    },
    "talent_neuron_supply_demand_ratio.supply_demand_ratio": {
      "value": 0.4
    },
    "talent_neuron_hiring_difficulty.date": {
      "value": "2025-01-01"
    }
  }
]
