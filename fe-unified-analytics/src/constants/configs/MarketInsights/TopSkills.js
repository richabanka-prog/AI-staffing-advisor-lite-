export const TOP_SKILLS_CONFIG = {
  showTitle: true,
  title: "Top skills",
  columns: [
    {
      title: "Title",
      dataTargetKey: "talent_neuron_skill_ranking.skill_label",
      dataValueKey: "value",
    },
    {
      title: "# of job postings",
      dataTargetKey: "talent_neuron_skill_ranking.total_demand",
      dataValueKey: "rendered",
      // type: "number",
    },
  ],
};

export const TOP_SKILLS_DATA = [
  {
    "talent_neuron_skill_ranking.skill_label": {
      value: "Detail-oriented",
      filterable_value: '"Detail-oriented"',
    },
    "talent_neuron_skill_ranking.total_demand": {
      value: 5460,
      rendered: "5,460",
    },
  },
  {
    "talent_neuron_skill_ranking.skill_label": {
      value: "Written communications",
    },
    "talent_neuron_skill_ranking.total_demand": {
      value: 5440,
      rendered: "5,440",
    },
  },
  {
    "talent_neuron_skill_ranking.skill_label": {
      value: "Problem solving",
    },
    "talent_neuron_skill_ranking.total_demand": {
      value: 5440,
      rendered: "5,440",
    },
  },
  {
    "talent_neuron_skill_ranking.skill_label": {
      value: "Microsoft Excel",
    },
    "talent_neuron_skill_ranking.total_demand": {
      value: 5440,
      rendered: "5,440",
    },
  },
  {
    "talent_neuron_skill_ranking.skill_label": {
      value: "Verbal communications",
    },
    "talent_neuron_skill_ranking.total_demand": {
      value: 5440,
      rendered: "5,440",
    },
  },
  {
    "talent_neuron_skill_ranking.skill_label": {
      value: "Communication",
    },
    "talent_neuron_skill_ranking.total_demand": {
      value: 5440,
      rendered: "5,440",
    },
  },
  {
    "talent_neuron_skill_ranking.skill_label": {
      value: "Monitoring",
    },
    "talent_neuron_skill_ranking.total_demand": {
      value: 5440,
      rendered: "5,440",
    },
  },
  {
    "talent_neuron_skill_ranking.skill_label": {
      value: "Analysis",
    },
    "talent_neuron_skill_ranking.total_demand": {
      value: 5440,
      rendered: "5,440",
    },
  },
];
