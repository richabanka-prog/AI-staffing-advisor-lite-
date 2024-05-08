export const ESTIMATED_SALARY_DETAILS_CONFIG = {
  showTitle: true,
  title: "Estimated salary details",
  currencyTargetKey: "talent_neuron_compensation.currency_symbol",
  currencyValueKey: "value",
  lowSalaryTargetKey: "talent_neuron_compensation.salary_percentile25",
  lowSalaryValueKey: "value",
  medianSalaryTargetKey: "talent_neuron_compensation.salary_percentile75",
  medianSalaryValueKey: "value",
  highSalaryTargetKey: "talent_neuron_compensation.salary_percentile50",
  highSalaryValueKey: "value",
  locationTargetKey: "talent_neuron_compensation.talent_profile_label",
  locationValueKey: "value",
  colorAxis: [
    {
      label: "Low",
      align: "left",
      bgColor: "#B8BDEB",
    },
    {
      label: "Medium",
      align: "center",
      bgColor: "#6E78D9",
    },
    {
      label: "High",
      align: "right",
      bgColor: "#414ED1",
    },
  ],
};

export const ESTIMATED_SALARY_DETAILS_DATA = [
  {
    "talent_neuron_compensation.currency_symbol": {
      value: "$",
    },
    "talent_neuron_compensation.salary_percentile25": {
      value: 86900,
      rendered: "86,900",
    },
    "talent_neuron_compensation.salary_percentile75": {
      value: 136450,
      rendered: "136,450",
    },
    "talent_neuron_compensation.salary_percentile50": {
      value: 108900,
      rendered: "108,900",
    },
    "talent_neuron_compensation.salary_range": {
      value: "87K - 136K",
      filterable_value: '"87K - 136K"',
    },
  },
];
