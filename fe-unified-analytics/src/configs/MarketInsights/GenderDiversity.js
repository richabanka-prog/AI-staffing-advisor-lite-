export const GENDER_DIVERSITY_CONFIG = {
  "showTitle": true,
  "title": "Gender diversity",
  "dataMap": [
    {
      "label": "Male Candidates",
      "dataTargetKey": "talent_neuron_gender_diversity.men",
      "dataValueKey": "value"
    },
    {
      "label": "Female Candidates",
      "dataTargetKey": "talent_neuron_gender_diversity.women",
      "dataValueKey": "value"
    }
  ],
  "colors": [
    "#4DCFE1",
    "#5C6BC0",
    "#64B4F6"
  ]
}

export const GENDER_DIVERSITY_DATA = [
  {
    "talent_neuron_gender_diversity.date": {
      "value": "2024-07-01"
    },
    "talent_neuron_gender_diversity.men": {
      "value": 70,
      "rendered": "70.00",
      "filterable_value": "70.0"
    },
    "talent_neuron_gender_diversity.women": {
      "value": 30,
      "rendered": "30.00",
      "filterable_value": "30.0"
    }
  }
]
