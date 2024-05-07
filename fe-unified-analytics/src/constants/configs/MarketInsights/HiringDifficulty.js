export const HIRING_DIFFICULTY_CONFIG = {
  showTitle: true,
  title: "Hiring difficulty",
  hiringDifficultyLabelTargetKey:
    "talent_neuron_hiring_difficulty.hiring_difficulty_label",
  hiringDifficultyLabelValueKey: "value",
  hiringDifficultyScoreTargetKey:
    "talent_neuron_hiring_difficulty.hiring_difficulty_score",
  hiringDifficultyScoreValueKey: "value",
  supplyDemandRatioTargetKey:
    "talent_neuron_supply_demand_ratio.supply_demand_ratio",
  supplyDemandRatioValueKey: "value",
  hiringDifficultyLocationLabelTargetKey:
    "talent_neuron_hiring_difficulty.location_label",
  hiringDifficultyLocationLabelValueKey: "value",
  colors: ["#4FAD53", "#D3D57C", "#FFCC69", "#ED8C8C", "#E74B4B"],
  textColors: ["#4EAA52", "#B6B837", "#E2A736", "#E55757", "#D55555"],
  legends: ["Less difficult", "Very difficult"],
  scale: [30, 20, 20, 20],
  hiringDifficultyScoreMap: [4, 6, 8, 10],
};

export const HIRING_DIFFICULTY_DATA = [
  {
    "talent_neuron_hiring_difficulty.hiring_difficulty_label": {
      value: "Difficult",
    },
    "talent_neuron_hiring_difficulty.hiring_difficulty_score": {
      value: "7",
    },
    "talent_neuron_supply_demand_ratio.supply_demand_ratio": {
      value: 7.6,
    },
    "talent_neuron_hiring_difficulty.avg_difficulty_score": {
      value: 7,
      filterable_value: "7.0",
    },
  },
];
