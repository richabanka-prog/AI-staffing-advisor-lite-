export const GENDER_DIVERSITY_CONFIG = {
  showTitle: true,
  title: "Gender diversity",
  dataMap: [
    {
      label: "Male Candidates",
      dataTargetKey: "talent_neuron_gender_diversity.men",
      dataValueKey: "rendered",
    },
    {
      label: "Female Candidates",
      dataTargetKey: "talent_neuron_gender_diversity.women",
      dataValueKey: "rendered",
    },
  ],
  colors: ["#4DCFE1", "#5C6BC0", "#64B4F6"],
};

export const GENDER_DIVERSITY_DATA = [
  {
    "talent_neuron_gender_diversity.men": {
      value: 56.669793621013135,
      rendered: "56.67",
    },
    "talent_neuron_gender_diversity.women": {
      value: 43.330206378986865,
      rendered: "43.33",
    },
  },
];
