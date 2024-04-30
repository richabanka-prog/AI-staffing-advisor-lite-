export const HIRING_DIFFICULTY_WIDGET_CONFIG = {
  showTitle: true,
  title: "Overall score"
}





export const TRAFFIC_AND_REACH_CONFIG = {
  showTitle: true,
  title: "Traffic and Reach",
  optionSelection: true,
  titleTargetKey: "publisher_analysis.publisher",
  titleValueKey: "value",
  ratingTargetKey: "publisher_analysis.value",
  ratingValueKey: "value",
  descriptionTargetKey: "publisher_analysis.desc",
  descriptionValueKey: "value",
  statTargetKey: "publisher_analysis.publisher",
  statValueKey: "value",
  plotTargetKey: "publisher_analysis.value",
  plotValueKey: "value"
}

export const POSTING_DURATION_DATA = [
  {
    "publisher_analysis.publisher": {
      "value": "59 days"
    },
    "publisher_analysis.value": {
      "value": 34
    },
  },
  {
    "publisher_analysis.publisher": {
      "value": "59 days"
    },
    "publisher_analysis.value": {
      "value": 12
    },
  },
  {
    "publisher_analysis.publisher": {
      "value": "59 days"
    },
    "publisher_analysis.value": {
      "value": 87
    },
  },
  {
    "publisher_analysis.publisher": {
      "value": "59 days"
    },
    "publisher_analysis.value": {
      "value": 2
    },
  },
  {
    "publisher_analysis.publisher": {
      "value": "59 days"
    },
    "publisher_analysis.value": {
      "value": 65
    },
  },
]





export const BREAKDOWN_BY_CAMPAIGN_CONFIG = {
  showTitle: true,
  title: "Breakdown by campaign",
  optionSelection: true,
  options: [
    {
      name: "All campaigns"
    },
    {
      name: "Mumbai"
    }
  ]
}

export const BREAKDOWN_TRAFFIC_CONFIG = {
  showTitle: true,
  title: "Traffic",
  optionSelection: true,
  options: [
    {
      name: "Total unique visitors"
    },
    {
      name: "Mumbai"
    }
  ],
  xAxisTargetKey: "job_count_and_stats.applies",
  xAxisalueKey: "value",
  yAxisTargetKey: "job_count_and_stats.clicks",
  yAxisValueKey: "value",
}





