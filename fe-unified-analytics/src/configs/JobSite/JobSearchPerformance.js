export const JOB_SEARCH_PERFORMANCE_CONFIG = {
  showTitle: true,
  title: "Job Search Performance",
  metrics: [
    {
      title: "Total searches",
      icon: "spend",
      metricTargetKey: "entity_performance.spend_converted",
      metricValueKey: "value",
      diffTargetKey: "Spend_converted_diff",
      diffValueKey: "rendered",
    },
    {
      title: "Search efficiency",
      icon: "spend",
      metricTargetKey: "entity_performance.CPC",
      metricValueKey: "rendered",
      diffTargetKey: "CPC_converted_diff",
      diffValueKey: "rendered",
    },
    {
      title: "Search with zero result",
      icon: "spend",
      metricTargetKey: "entity_performance.CPA",
      metricValueKey: "value",
      diffTargetKey: "CPA_converted_diff",
      diffValueKey: "rendered",
    },
    {
      title: "Avg search depth",
      icon: "spend",
      metricTargetKey: "entity_performance.CPH",
      metricValueKey: "value",
      diffTargetKey: "CPH_converted_diff",
      diffValueKey: "rendered",
    },
  ],
};

export const JOB_SEARCH_PERFORMANCE_DATA = [
  {
    "entity_performance.prev_current": {
      value: "Previous",
    },
    "entity_performance.spend_converted": {
      value: 426585.09,
      rendered: "426,585.09",
    },
    "entity_performance.CPC": {
      value: 1.71,
      rendered: "1.71%",
    },
    "entity_performance.CPA": {
      value: 67.8,
    },
    "entity_performance.CPH": {
      value: 0,
      filterable_value: "0.0",
    },
    "entity_performance.currency": {
      value: "$",
    },
    Spend_converted_diff: {
      rendered: "",
      value: null,
    },
    CPC_converted_diff: {
      rendered: "",
      value: null,
    },
    CPA_converted_diff: {
      rendered: "",
      value: null,
    },
    CPH_converted_diff: {
      rendered: "",
      value: null,
    },
  },
  {
    "entity_performance.prev_current": {
      value: "Current",
    },
    "entity_performance.spend_converted": {
      value: 355618.08,
      rendered: "355,618.08",
    },
    "entity_performance.CPC": {
      value: 1.38,
    },
    "entity_performance.CPA": {
      value: 58.13,
    },
    "entity_performance.CPH": {
      value: 0,
      filterable_value: "0.0",
    },
    "entity_performance.currency": {
      value: "$",
    },
    Spend_converted_diff: {
      rendered: "-16.64%",
      value: -0.16636073708061386,
    },
    CPC_converted_diff: {
      rendered: "-19.30%",
      value: -0.19298245614035092,
    },
    CPA_converted_diff: {
      rendered: "-14.26%",
      value: -0.14262536873156334,
    },
    CPH_converted_diff: {
      rendered: "",
      value: null,
    },
  },
];
