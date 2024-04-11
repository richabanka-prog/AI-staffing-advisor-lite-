export const HIRING_DIFFICULTY_BREAKDOWN_CONFIG = {
  showTitle: true,
  title: "Hiring difficulty breakdown",
  titleTargetKey: "publisher_analysis.publisher",
  titleValueKey: "value",
  ratingTargetKey: "publisher_analysis.value",
  ratingValueKey: "value",
  descriptionTargetKey: "publisher_analysis.desc",
  descriptionValueKey: "value",
  icon: "report"
}

export const HIRING_DIFFICULTY_BREAKDOWN_DATA = [
  {
    "publisher_analysis.publisher": {
      "value": "Relative supply"
    },
    "publisher_analysis.value": {
      "value": "Moderate"
    },
    "publisher_analysis.desc": {
      "value": "84 candidates per opening"
    }
  },
  {
    "publisher_analysis.publisher": {
      "value": "Typical posting duration"
    },
    "publisher_analysis.value": {
      "value": "Average"
    },
    "publisher_analysis.desc": {
      "value": "84 days"
    }
  },
  {
    "publisher_analysis.publisher": {
      "value": "Your competition"
    },
    "publisher_analysis.value": {
      "value": "Decreasing"
    },
    "publisher_analysis.desc": {
      "value": "26% lower"
    }
  },
  {
    "publisher_analysis.publisher": {
      "value": "Competitive concentration"
    },
    "publisher_analysis.value": {
      "value": "Slightly dispersed"
    },
    "publisher_analysis.desc": {
      "value": "Mix of minor and major employers"
    }
  }
]
