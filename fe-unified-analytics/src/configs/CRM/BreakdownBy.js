export const BREAKDOWN_BY_CONFIG = {
  showTitle: true,
  title: "Breakdown by",
  colors: ["#4FAD53", "#C7E473", "#FFCC69", "#ED8C8C", "#E74B4B"],
  optionSelection: true,
  pieChartUpdateFilter: "breakdown_candidates",
  optionValueKey: "label",
  optionIdKey: "key",
  isTriggerLocalFilterRequired: true,
  filterTargetKey1: "breakdownBy",
  filterTargets: [
    {
      name: "breakdownBy",
      target: "crm_talent_pool_data.candidates_param",
      value: "value",
    },
  ],
  options: [
    {
      key: "total^_candidates",
      label: "Total candidates",
    },
    {
      key: "active^_candidates",
      label: "Active candidates",
    },
    {
      key: "relevant^_candidates",
      label: "Relevant candidates",
    },
    {
      key: "outreached^_candidates",
      label: "Outreached candidates",
    },
  ],
  labelTargetKey: "crm_talent_pool_data.source",
  labelValueKey: "value",
  valueTargetKey: "crm_talent_pool_data.candidates",
  valueValueKey: "value",
};

export const BREAKDOWN_BY_DATA = [
  {
    "crm_talent_pool_data.source": {
      value: "Organic Apply",
    },
    "crm_talent_pool_data.candidates": {
      value: 5098,
      rendered: "5,098",
    },
  },
  {
    "crm_talent_pool_data.source": {
      value: "Programmatic Apply",
    },
    "crm_talent_pool_data.candidates": {
      value: 2631,
      rendered: "2,631",
    },
  },
  {
    "crm_talent_pool_data.source": {
      value: "Organic Talent",
    },
    "crm_talent_pool_data.candidates": {
      value: 101,
    },
  },
];
