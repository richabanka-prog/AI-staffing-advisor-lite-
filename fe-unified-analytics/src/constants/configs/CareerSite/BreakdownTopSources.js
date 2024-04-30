export const BREAKDOWN_TOP_SOURCES_CONFIG = {
  showTitle: true,
  title: "Top sources (By conversion)",
  labelTargetKey: "publisher_analysis.publisher",
  labelValueKey: "value",
  valueTargetKey: "publisher_analysis.value",
  valueValueKey: "value",
  colors: ["#7681E8", "#649EF5", "#59CEE0", "#C5E08C", "#9FA6B2"]
}

export const BREAKDOWN_TOP_SOURCES_DATA = [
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
