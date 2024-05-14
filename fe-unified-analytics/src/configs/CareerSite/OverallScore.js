export const OVERALL_SCORE_CONFIG = {
  "showTitle": true,
  "title": "Overall score",
  "labelTargetKey": "talent_neuron_hiring_difficulty.hiring_difficulty_label",
  "labelValueKey": "value",
  "scoreTargetKey": "talent_neuron_hiring_difficulty.hiring_difficulty_score",
  "scoreValueKey": "value",
  description: "$$1 Candidate per openings makes it hard to hire in the $$2 area",
  descriptionKeys: [
    {
      target: "talent_neuron_supply_demand_ratio.supply_demand_ratio",
      value: "value"
    },
    {
      target: "talent_neuron_hiring_difficulty.location_label",
      value: "value"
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

export const OVERALL_SCORE_DATA = [
  {
    "talent_neuron_hiring_difficulty.hiring_difficulty_label": {
      "value": "Moderately Difficult"
    },
    "talent_neuron_hiring_difficulty.location_label": {
      "value": "Atlanta-Sandy Springs-Alpharetta MSA, GA",
      "filterable_value": "\"Atlanta-Sandy Springs-Alpharetta MSA, GA\""
    },
    "talent_neuron_hiring_difficulty.hiring_difficulty_score": {
      "value": "5"
    },
    "talent_neuron_supply_demand_ratio.supply_demand_ratio": {
      "value": 2.5
    },
    "talent_neuron_hiring_difficulty.date": {
      "value": "2024-03-01"
    },
    "talent_neuron_hiring_difficulty.avg_difficulty_score": {
      "value": 5,
      "filterable_value": "5.0"
    }
  }
]