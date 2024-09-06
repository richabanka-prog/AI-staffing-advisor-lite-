export const JOB_SEARCH_PERFORMANCE_CONFIG = {
  showTitle: true,
  title: "Job Search Performance",
  metrics: [
    {
      title: "Total searches",
      icon: "search_green",
      metricTargetKey: "job_search_performance.total_searches",
      metricValueKey: "value",
      diffTargetKey: "total_searches_diff",
      diffValueKey: "rendered",
    },
    {
      title: "Search efficiency",
      icon: "settings",
      metricTargetKey: "job_search_performance.search_efficiency",
      metricValueKey: "rendered",
      diffTargetKey: "search_efficiency_diff",
      diffValueKey: "rendered",
    },
    {
      title: "Search with zero result",
      icon: "late",
      metricTargetKey: "job_search_performance.search_with_zero_result",
      metricValueKey: "value",
      parseInt: true,
      diffTargetKey: "search_with_zero_result_diff",
      diffValueKey: "rendered",
    },
    {
      title: "Avg search depth",
      icon: "cpc_blue",
      metricTargetKey: "job_search_performance.avg_search_depth",
      metricValueKey: "value",
      parseInt: true,
      diffTargetKey: "avg_search_depth_diff",
      diffValueKey: "rendered",
    },
  ],
};

export const JOB_SEARCH_PERFORMANCE_DATA = [
  {
    "job_search_performance.prev_current": {
      value: "Current",
    },
    "job_search_performance.total_searches": {
      value: 12532,
      rendered: "12,532",
    },
    "job_search_performance.search_efficiency": {
      value: 0.62,
    },
    "job_search_performance.search_with_zero_result": {
      value: 0.11,
    },
    "job_search_performance.avg_search_depth": {
      value: 1.5,
    },
    total_searches_diff: {
      value: null,
      rendered: "null",
    },
    search_efficiency_diff: {
      value: null,
      rendered: "∅",
    },
    search_with_zero_result_diff: {
      value: null,
      rendered: "∅",
    },
    avg_search_depth_diff: {
      value: null,
      rendered: "∅",
    },
  },
];