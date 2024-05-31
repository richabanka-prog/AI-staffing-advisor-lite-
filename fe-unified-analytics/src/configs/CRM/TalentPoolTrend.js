export const TALENT_POOL_TREND_CONFIG = {
  periodSelection: false,
  showTitle: true,
  title: "Talent pool trend",
  dateTargetKey: "crm_talent_pool_data.created_date",
  dateValueKey: "value",
  candidateCountTargetKey: "crm_talent_pool_data.candidates",
  candidateCountValueKey: "value",
  locationUpdateFilter: "crm_talent_pool_data.country",
  metricUpdateFilter: "crm_talent_pool_data.candidates_param",
  isTriggerLocalFilterRequired: true,
  optionSelection: true,
  optionValueKey: "label",
  lookerUrl: "https://looker.analytics.joveo.com",
  optionIdKey: "key",
  filterTargetKey1: "breakdownBy",
  filterTargetKey2: "country",
  filterTargets: [
    {
      name: "date",
      target: "crm_talent_pool_data.created_date",
      value: "value",
    },
    {
      name: "lookerAccessToken",
      target: "crm_talent_pool_data.access_token",
      value: "value",
    },
    {
      name: "breakdownBy",
      target: "crm_talent_pool_data.candidates_param",
      value: "value",
    },
    {
      name: "country",
      target: "crm_talent_pool_data.country",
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
  dynamicDropdownOptions: true,
};

export const TALENT_POOL_TREND_DATA = [
  {
    "crm_talent_pool_data.created_date": {
      value: "2024-05-01",
    },
    "crm_talent_pool_data.candidates": {
      value: 133,
    },
  },
  {
    "crm_talent_pool_data.created_date": {
      value: "2024-05-02",
    },
    "crm_talent_pool_data.candidates": {
      value: 117,
    },
  },
  {
    "crm_talent_pool_data.created_date": {
      value: "2024-05-03",
    },
    "crm_talent_pool_data.candidates": {
      value: 119,
    },
  },
  {
    "crm_talent_pool_data.created_date": {
      value: "2024-05-04",
    },
    "crm_talent_pool_data.candidates": {
      value: 90,
    },
  },
  {
    "crm_talent_pool_data.created_date": {
      value: "2024-05-05",
    },
    "crm_talent_pool_data.candidates": {
      value: 102,
    },
  },
  {
    "crm_talent_pool_data.created_date": {
      value: "2024-05-06",
    },
    "crm_talent_pool_data.candidates": {
      value: 92,
    },
  },
  {
    "crm_talent_pool_data.created_date": {
      value: "2024-05-07",
    },
    "crm_talent_pool_data.candidates": {
      value: 135,
    },
  },
  {
    "crm_talent_pool_data.created_date": {
      value: "2024-05-08",
    },
    "crm_talent_pool_data.candidates": {
      value: 121,
    },
  },
  {
    "crm_talent_pool_data.created_date": {
      value: "2024-05-09",
    },
    "crm_talent_pool_data.candidates": {
      value: 63,
    },
  },
  {
    "crm_talent_pool_data.created_date": {
      value: "2024-05-10",
    },
    "crm_talent_pool_data.candidates": {
      value: 20,
    },
  },
  {
    "crm_talent_pool_data.created_date": {
      value: "2024-05-11",
    },
    "crm_talent_pool_data.candidates": {
      value: 17,
    },
  },
  {
    "crm_talent_pool_data.created_date": {
      value: "2024-05-12",
    },
    "crm_talent_pool_data.candidates": {
      value: 15,
    },
  },
  {
    "crm_talent_pool_data.created_date": {
      value: "2024-05-13",
    },
    "crm_talent_pool_data.candidates": {
      value: 21,
    },
  },
  {
    "crm_talent_pool_data.created_date": {
      value: "2024-05-14",
    },
    "crm_talent_pool_data.candidates": {
      value: 372,
    },
  },
  {
    "crm_talent_pool_data.created_date": {
      value: "2024-05-15",
    },
    "crm_talent_pool_data.candidates": {
      value: 418,
    },
  },
  {
    "crm_talent_pool_data.created_date": {
      value: "2024-05-16",
    },
    "crm_talent_pool_data.candidates": {
      value: 346,
    },
  },
  {
    "crm_talent_pool_data.created_date": {
      value: "2024-05-17",
    },
    "crm_talent_pool_data.candidates": {
      value: 263,
    },
  },
  {
    "crm_talent_pool_data.created_date": {
      value: "2024-05-18",
    },
    "crm_talent_pool_data.candidates": {
      value: 218,
    },
  },
  {
    "crm_talent_pool_data.created_date": {
      value: "2024-05-19",
    },
    "crm_talent_pool_data.candidates": {
      value: 216,
    },
  },
  {
    "crm_talent_pool_data.created_date": {
      value: "2024-05-20",
    },
    "crm_talent_pool_data.candidates": {
      value: 430,
    },
  },
  {
    "crm_talent_pool_data.created_date": {
      value: "2024-05-21",
    },
    "crm_talent_pool_data.candidates": {
      value: 499,
    },
  },
  {
    "crm_talent_pool_data.created_date": {
      value: "2024-05-22",
    },
    "crm_talent_pool_data.candidates": {
      value: 169,
    },
  },
  {
    "crm_talent_pool_data.created_date": {
      value: "2024-05-23",
    },
    "crm_talent_pool_data.candidates": {
      value: 23,
    },
  },
];
