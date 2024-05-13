const COMPETITION_CATEGORY_SUBTEXT_MAP = {
  "Very Dispersed": "Many equal employers",
  Dispersed: "More minor employers",
  "Slightly Dispersed": "More minor employers than major",
  "Slightly Concentrated": "More major employers than minor",
  Concentrated: "More major employers",
  "Very Concentrated": "Few major employers",
};

export const HIRING_DIFFICULTY_BREAKDOWN_CONFIG = {
  showTitle: true,
  title: "Hiring difficulty breakdown",
  hiringDifficultyBreakdownTitleTargetKey: "hiring_difficulty_breakdown.title",
  hiringDifficultyBreakdownValueTargetKey: "hiring_difficulty_breakdown.value",
  hiringDifficultyBreakdownDescriptionTargetKey: "hiring_difficulty_breakdown.description",
  hiringDifficultyBreakdownIconTargetKey: "hiring_difficulty_breakdown.icon",
  valueKey: "value"
};

export const HIRING_DIFFICULTY_BREAKDOWN_DATA = [
  {
    "talent_neuron_supply_demand_ratio.supply_demand_label": {
      value: "Moderate",
    },
    "talent_neuron_supply_demand_ratio.supply_demand_ratio": {
      value: 7.6,
    },
    "talent_neuron_posting_duration.selected_position_label": {
      value: "90 days or less",
    },
    "talent_neuron_posting_duration.selected_position_ratio": {
      value: 78,
    },
    "talent_neuron_posting_duration.posting_duration_label": {
      value: "Average",
    },
    "talent_neuron_competitive_concentration.competition_category": {
      value: "Very Dispersed",
    },
    "talent_neuron_supply_demand_ratio.demand": {
      value: 14160,
      rendered: "14,160",
    },
    "talent_neuron_supply_demand_ratio.month": {
      value: 1,
    },
    "talent_neuron_supply_demand_ratio.demand_difference": {
      value: null,
      filterable_value: "NULL",
    },
    "talent_neuron_supply_demand_ratio.competition_label": {
      value: "Same",
    },
  },
];
