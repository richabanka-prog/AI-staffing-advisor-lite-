export const POSTING_DURATION_BREAKDOWN_CONFIG = {
  showTitle: true,
  title: "Posting duration breakdown",
  labelTargetKey: "publisher_analysis.publisher",
  labelValueKey: "value",
  valueTargetKey: "publisher_analysis.value",
  valueValueKey: "value",
  colors: ["#4FAD53", "#C7E473", "#FFCC69", "#ED8C8C", "#E74B4B"],
  dataMap: [
    {
      label: "< 30 days",
      dataTargetKey: "talent_neuron_posting_duration.less_than_30_days",
      dataValueKey: "value",
    },
    {
      label: "30 to 90 days",
      dataTargetKey: "talent_neuron_posting_duration.30_to_90_days",
      dataValueKey: "value",
    },
    {
      label: "90 to 180 days",
      dataTargetKey: "talent_neuron_posting_duration.90_to_180_days",
      dataValueKey: "value",
    },
    {
      label: "180 and above",
      dataTargetKey: "talent_neuron_posting_duration.more_than_180_days",
      dataValueKey: "value",
    },
  ],
};

export const POSTING_DURATION_BREAKDOWN_DATA = [
  {
    "talent_neuron_posting_duration.less_than_30_days": {
      value: 38516,
      rendered: "38,516",
    },
    "talent_neuron_posting_duration.30_to_90_days": {
      value: 30396,
      rendered: "30,396",
    },
    "talent_neuron_posting_duration.90_to_180_days": {
      value: 10728,
      rendered: "10,728",
    },
    "talent_neuron_posting_duration.more_than_180_days": {
      value: 445792,
      rendered: "445,792",
    },
  },
];
