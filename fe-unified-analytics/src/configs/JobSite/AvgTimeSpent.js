export const AVG_TIME_SPENT_CONFIG = {
  showTitle: true,
  title: "Avg time spent on Application form",
  colors: ["#4FAD53", "#C7E473", "#FFCC69", "#ED8C8C", "#E74B4B"],
  pieChartUpdateFilter: "crm_talent_pool_data.candidates_param",
  optionValueKey: "label",
  optionIdKey: "key",
  isTriggerLocalFilterRequired: true,
  filterTargetKey1: "breakdownBy",
  screenName: "Job Site",
  showStat: true,
  statValueTargetKey: "crm_talent_pool_data.candidates",
  statValueValueKey: "value",
  statLabel: "Avg time spent on Application form",
  filterTargets: [
    {
      name: "breakdownBy",
      target: "crm_talent_pool_data.candidates_param",
      value: "value",
    },
  ],
  labelTargetKey: "crm_talent_pool_data.source",
  labelValueKey: "value",
  valueTargetKey: "crm_talent_pool_data.candidates",
  valueValueKey: "value",
};

export const AVG_TIME_SPENT_DATA = [
  {
    "crm_talent_pool_data.source": {
      value: "Sign up (30s)",
    },
    "crm_talent_pool_data.candidates": {
      value: 6513,
      rendered: "6,513",
    },
  },
  {
    "crm_talent_pool_data.source": {
      value: "Personal details (2 mins)",
    },
    "crm_talent_pool_data.candidates": {
      value: 3353,
      rendered: "3,353",
    },
  },
  {
    "crm_talent_pool_data.source": {
      value: "Resume upload (15s)",
    },
    "crm_talent_pool_data.candidates": {
      value: 3025,
      rendered: "3,025",
    },
  },
  {
    "crm_talent_pool_data.source": {
      value: "Cover letter upload (15s)",
    },
    "crm_talent_pool_data.candidates": {
      value: 6,
    },
  },
];
