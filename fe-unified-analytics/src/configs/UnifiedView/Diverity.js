export const DIVERSITY_CONFIG = {
  "showTitle": true,
  "title": "Diversity",
  optionSelection: true,
  "labelTargetKey": "diversity.diversity",
  "labelValueKey": "value",
  "valueTargetKey": "diversity.diversity_values",
  "valueValueKey": "value",
  "isTriggerLocalFilterRequired": true,
  "filterTargetKey1": "diversity",
  "pieChartUpdateFilter": "diversity.diversity_param",
  "optionIdKey": "key",
  "optionValueKey": "display",
  "colors": [
    "#525DC2",
    "#649EF5",
    "#59CEE0",
    "#ED8C8C",
    "#A7A7A7"
  ],
  "options": [
    {
      "display": "Gender",
      key: "gender"
    },
    {
      "display": "Ethnicity",
      "key": "ethnicity"
    },
  ],
  "filterTargets": [
    {
      "name": "diversity",
      "target": "diversity.diversity_param",
      "value": "value"
    },
  ],
}

export const DIVERSITY_DATA = [
  {
    "diversity.diversity": {
      "value": "WHITE"
    },
    "diversity.diversity_values": {
      "value": 68487329.62,
      "rendered": "68,487,329.62"
    }
  },
  {
    "diversity.diversity": {
      "value": "LATINO"
    },
    "diversity.diversity_values": {
      "value": 10014491.64,
      "rendered": "10,014,491.64"
    }
  },
  {
    "diversity.diversity": {
      "value": "BLACK"
    },
    "diversity.diversity_values": {
      "value": 6714301.08,
      "rendered": "6,714,301.08"
    }
  },
  {
    "diversity.diversity": {
      "value": "ASIAN"
    },
    "diversity.diversity_values": {
      "value": 3568762.16,
      "rendered": "3,568,762.16"
    }
  },
  {
    "diversity.diversity": {
      "value": "OTHER"
    },
    "diversity.diversity_values": {
      "value": 3467915.5,
      "rendered": "3,467,915.5"
    }
  },
  {
    "diversity.diversity": {
      "value": null,
      "filterable_value": "NULL"
    },
    "diversity.diversity_values": {
      "value": 0,
      "filterable_value": "0.0"
    }
  }
]
