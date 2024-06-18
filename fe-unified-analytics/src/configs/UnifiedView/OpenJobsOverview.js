export const OPEN_JOBS_OVERVIEW_CONFIG = {
  "showTitle": true,
  "title": "Open jobs overview",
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

export const OPEN_JOBS_OVERVIEW_DATA = [
  {
    "talent_neuron_gender_diversity.date": {
      "value": "2024-01-01"
    },
    "talent_neuron_gender_diversity.men": {
      "value": 75,
      "rendered": "75.00",
      "filterable_value": "75.0"
    },
    "talent_neuron_gender_diversity.women": {
      "value": 25,
      "rendered": "25.00",
      "filterable_value": "25.0"
    }
  }
]
