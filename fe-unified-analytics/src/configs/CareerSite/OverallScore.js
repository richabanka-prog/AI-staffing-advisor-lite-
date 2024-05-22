export const OVERALL_SCORE_CONFIG = {
  "showTitle": true,
  "title": "Overall score",
  "labelTargetKey": "career_site_events_grouped.overall_score_label",
  "labelValueKey": "value",
  "scoreTargetKey": "career_site_events_grouped.avg_overall_score",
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
    "#E74B4B",
    "#ED8C8C",
    "#FFCC69",
    "#D3D57C",
    "#4FAD53"
  ],
  "textColors": [
    "#4EAA52",
    "#B6B837",
    "#E2A736",
    "#E55757",
    "#D55555"
  ],
  "legends": [
    "0",
    "100"
  ],
  "scale": [
    15,
    15,
    40,
    15,
    15
  ],
  "scoreMap": [
    15,
    30,
    70,
    85,
    100
  ]
}

export const OVERALL_SCORE_DATA = [
  {
    "career_site_events_grouped.avg_overall_score": {
      "value": 20,
      "rendered": "-32,791,043,570,920,900,000,000,000%"
    },
    "career_site_events_grouped.overall_score_label": {
      "value": "Moderate"
    }
  }
]