const COMPETITION_CATEGORY_SUBTEXT_MAP = {
  "Very Dispersed": "Many equal employers",
  Dispersed: "More minor employers",
  "Slightly Dispersed": "More minor employers than major",
  "Slightly Concentrated": "More major employers than minor",
  Concentrated: "More major employers",
  "Very Concentrated": "Few major employers",
};

const POSTING_DURATION_LABEL_TEXT_MAP = {
  "30 days or less": "less than 30 days",
  "90 days or less": "less than 90 days",
  "180 days or less": "less than 180 days",
};

export const HIRING_DIFFICULTY_BREAKDOWN_CONFIG = {
  showTitle: true,
  title: "Hiring difficulty: deep dive",
  relativeSupplyIcon: "demand",
  postingDurationIcon: "postingDuration",
  competitionIcon: "competition",
  competitiveConcentrationIcon: "competitiveConcentration",
  relativeSupplyDemandLabelTargetKey:
    "talent_neuron_supply_demand_ratio.supply_demand_label",
  relativeSupplyDemandLabelValueKey: "value",
  relativeSupplyDemandRatioTargetKey:
    "talent_neuron_supply_demand_ratio.supply_demand_ratio",
  relativeSupplyDemandRatioValueKey: "value",
  postingDurationLabelTargetKey:
    "talent_neuron_posting_duration.posting_duration_label",
  postingDurationLabelValueKey: "value",
  postingDurationJobsLessThanTargetKey:
    "talent_neuron_posting_duration.selected_position_ratio",
  postingDurationJobsLessThanValueKey: "value",
  postingPositionLabelTargetKey:
    "talent_neuron_posting_duration.selected_position_label",
  postingPositionLabelValueKey: "value",
  supplyDemandCompetitionLabelTargetKey:
    "talent_neuron_supply_demand_ratio.competition_label",
  supplyDemandCompetitionLabelValueKey: "value",
  demandDifferenceTargetKey:
    "talent_neuron_supply_demand_ratio.demand_difference",
  demandDifferenceValueKey: "value",
  competitionCategoryTargetKey:
    "talent_neuron_competitive_concentration.competition_category",
  competitionCategoryValueKey: "value",
  COMPETITION_CATEGORY_SUBTEXT_MAP,
  POSTING_DURATION_LABEL_TEXT_MAP,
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
