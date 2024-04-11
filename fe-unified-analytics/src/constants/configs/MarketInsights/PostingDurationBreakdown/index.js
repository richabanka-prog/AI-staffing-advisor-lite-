export const POSTING_DURATION_BREAKDOWN_CONFIG = {
  showTitle: true,
  title: "Posting duration breakdown",
  labelTargetKey: "publisher_analysis.publisher",
  labelValueKey: "value",
  valueTargetKey: "publisher_analysis.value",
  valueValueKey: "value",
  colors: ["#4FAD53", "#C7E473", "#FFCC69", "#ED8C8C", "#E74B4B"]
}

export const POSTING_DURATION_BREAKDOWN_DATA = [
  {
    "publisher_analysis.publisher": {
      "value": "180 and above"
    },
    "publisher_analysis.value": {
      "value": 43
    }
  },
  {
    "publisher_analysis.publisher": {
      "value": "120 to 180 days"
    },
    "publisher_analysis.value": {
      "value": 4
    }
  },
  {
    "publisher_analysis.publisher": {
      "value": "90 to 120 days"
    },
    "publisher_analysis.value": {
      "value": 62
    }
  },
  {
    "publisher_analysis.publisher": {
      "value": "30 to 90 days"
    },
    "publisher_analysis.value": {
      "value": 8
    }
  },
  {
    "publisher_analysis.publisher": {
      "value": "< 30 days"
    },
    "publisher_analysis.value": {
      "value": 87
    }
  }
]
