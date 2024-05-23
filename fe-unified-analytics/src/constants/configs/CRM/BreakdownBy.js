export const BREAKDOWN_BY_CONFIG = {
  showTitle: true,
  title: "Breakdown by",
  labelTargetKey: "publisher_analysis.publisher",
  labelValueKey: "value",
  valueTargetKey: "publisher_analysis.value",
  valueValueKey: "value",
  colors: ["#4FAD53", "#C7E473", "#FFCC69", "#ED8C8C", "#E74B4B"],
  optionSelection: true,
  breakdownUpdateFilter: "breakdown_candidates",
  options: [
    {
      name: "Total candidates",
    },
    {
      name: "Active candidates",
    },
    {
      name: "Relevant candidates",
    },
    {
      name: "Outreached candidates",
    },
  ],
  labelTargetKey: "crm_talent_pool_data.source",
  labelValueKey: "value",
  dataTargetKey: "crm_talent_pool_data.candidates",
  dataValueKey: "value",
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
