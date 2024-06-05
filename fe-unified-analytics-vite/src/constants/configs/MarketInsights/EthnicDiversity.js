export const ETHNIC_DIVERSITY_CONFIG = {
  showTitle: true,
  title: "Ethnic diversity",
  dataMap: [
    {
      label: "Asian",
      dataTargetKey: "talent_neuron_ethnic_diversity.asian",
      dataValueKey: "value",
      color: '#525DC2',
    },
    {
      label: "White",
      dataTargetKey: "talent_neuron_ethnic_diversity.white",
      dataValueKey: "value",
      color: '#7681E8',
    },
    {
      label: "Black",
      dataTargetKey: "talent_neuron_ethnic_diversity.black",
      dataValueKey: "value",
      color: '#649EF5',
    },
    {
      label: "Latino",
      dataTargetKey: "talent_neuron_ethnic_diversity.latino",
      dataValueKey: "value",
      color: '#83B2F9',
    },
    {
      label: "Other",
      dataTargetKey: "talent_neuron_ethnic_diversity.other",
      dataValueKey: "value",
      color: '#59CEE0',
    },
  ],
  colors: ["#4DCFE1", "#5C6BC0", "#64B4F6", "#4DCFE1", "#5C6BC0"],
};

export const ETHNIC_DIVERSITY_DATA = [
  {
    "talent_neuron_ethnic_diversity.asian": {
      value: 1,
      filterable_value: "1.0",
    },
    "talent_neuron_ethnic_diversity.white": {
      value: 91,
      filterable_value: "91.0",
    },
    "talent_neuron_ethnic_diversity.black": {
      value: 1,
      filterable_value: "1.0",
    },
    "talent_neuron_ethnic_diversity.latino": {
      value: 6,
      filterable_value: "6.0",
    },
    "talent_neuron_ethnic_diversity.other": {
      value: 1,
      filterable_value: "1.0",
    },
  },
];
