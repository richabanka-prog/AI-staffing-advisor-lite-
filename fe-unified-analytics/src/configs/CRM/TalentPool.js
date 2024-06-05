export const TALENT_POOL_CONFIG = {
  showTitle: true,
  title: "Talent pool",
  valueKey: "value",
  renderedKey: "rendered",
  orientation: "vertical",
  descriptionSuffix: " from previous period",
  iconHeight: 24,
  iconWidth: 24,
  isDiffIconRequired: true,
  descriptionDefaultText: "No change from previous period",
  dataConfig: [
    {
      countTargetKey: "crm_talent_pool_data.total_size",
      countValueKey: "rendered",
      descriptionTargetKey: "total_size_diff_from_previous_month",
      descriptionValueKey: "rendered",
      title: "Total Size",
      icon: "CRM__totalSize",
    },
    {
      countTargetKey: "crm_talent_pool_data.total_active",
      countValueKey: "rendered",
      descriptionTargetKey: "active_diff_from_previous_month",
      descriptionValueKey: "rendered",
      title: "Active",
      icon: "CRM__active",
    },
    {
      countTargetKey: "crm_talent_pool_data.total_relevant",
      countValueKey: "rendered",
      descriptionTargetKey: "relevant_diff_from_previous_month",
      descriptionValueKey: "rendered",
      title: "Relevant",
      icon: "CRM__relevant",
    },
    {
      countTargetKey: "crm_talent_pool_data.total_outreach",
      countValueKey: "rendered",
      descriptionTargetKey: "outreach_diff_from_previous_month",
      descriptionValueKey: "rendered",
      title: "Outreach",
      icon: "CRM__outreach",
    },
  ],
};

export const TALENT_POOL_DATA = [
  {
    "crm_talent_pool_data.created_month": {
      value: "2024-04",
    },
    "crm_talent_pool_data.total_size": {
      value: 1649,
      rendered: "1,649",
    },
    "crm_talent_pool_data.total_active": {
      value: 1322,
      rendered: "1,322",
    },
    "crm_talent_pool_data.total_outreach": {
      value: 591,
    },
    "crm_talent_pool_data.total_relevant": {
      value: 1305,
      rendered: "1,305",
    },
    total_size_diff_from_previous_month: {
      value: null,
      rendered: "null",
    },
    active_diff_from_previous_month: {
      value: null,
      rendered: "null",
    },
    outreach_diff_from_previous_month: {
      value: null,
      rendered: "null",
    },
    relevant_diff_from_previous_month: {
      value: null,
      rendered: "null",
    },
  },
  {
    "crm_talent_pool_data.created_month": {
      value: "2024-05",
    },
    "crm_talent_pool_data.total_size": {
      value: 7337,
      rendered: "7,337",
    },
    "crm_talent_pool_data.total_active": {
      value: 6972,
      rendered: "6,972",
    },
    "crm_talent_pool_data.total_outreach": {
      value: 1343,
      rendered: "1,343",
    },
    "crm_talent_pool_data.total_relevant": {
      value: 6970,
      rendered: "6,970",
    },
    total_size_diff_from_previous_month: {
      value: -3.4493632504548213,
      rendered: "344.94%",
    },
    active_diff_from_previous_month: {
      value: 4.273827534039334,
      rendered: "427.38%",
    },
    outreach_diff_from_previous_month: {
      value: 1.272419627749577,
      rendered: "127.24%",
    },
    relevant_diff_from_previous_month: {
      value: 4.340996168582375,
      rendered: "434.10%",
    },
  },
];
