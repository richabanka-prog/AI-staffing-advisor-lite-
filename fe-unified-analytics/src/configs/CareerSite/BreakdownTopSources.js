export const BREAKDOWN_TOP_SOURCES_CONFIG = {
  showTitle: true,
  title: "Posting duration breakdown",
  labelTargetKey: "publisher_analysis.publisher",
  labelValueKey: "value",
  valueTargetKey: "publisher_analysis.value",
  valueValueKey: "value",
  colors: [
    "#7681E8",
    "#649EF5",
    "#59CEE0",
    "#C5E08C",
    "#9FA6B2"
  ],
  dataMap: [
    {
      label: "< 30 days",
      dataTargetKey: "talent_neuron_posting_duration.less_than_30_days",
      dataValueKey: "value"
    },
    {
      label: "30 to 90 days",
      dataTargetKey: "talent_neuron_posting_duration.30_to_90_days",
      dataValueKey: "value"
    },
    {
      label: "90 to 180 days",
      dataTargetKey: "talent_neuron_posting_duration.90_to_180_days",
      dataValueKey: "value"
    },
    {
      label: "180 days and above",
      dataTargetKey: "talent_neuron_posting_duration.more_than_180_days",
      dataValueKey: "value"
    }
  ]
}

export const BREAKDOWN_TOP_SOURCES_DATA = [
  {
    "talent_neuron_posting_duration.date": {
      "value": "2024-03-01"
    },
    "talent_neuron_posting_duration.less_than_30_days": {
      "value": 5
    },
    "talent_neuron_posting_duration.30_to_90_days": {
      "value": 5
    },
    "talent_neuron_posting_duration.90_to_180_days": {
      "value": 1
    },
    "talent_neuron_posting_duration.more_than_180_days": {
      "value": 0
    },
    "talent_neuron_posting_duration.posting_duration_total": {
      "value": 33
    }
  }
]
