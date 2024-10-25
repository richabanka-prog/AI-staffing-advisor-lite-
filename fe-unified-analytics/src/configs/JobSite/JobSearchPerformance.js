export const JOB_SEARCH_PERFORMANCE_CONFIG = {
  "showTitle": true,
  "title": "Job Search Performance",
  diffType : "normal",
  "metrics": [
      {
          "title": "Total searches",
          "icon": "search_green",
          "metricTargetKey": "job_search_performance.total_searches",
          "metricValueKey": "value",
          "diffTargetKey": "total_searches_diff",
          "diffValueKey": "rendered",
          "parseInt": true,
      },
      {
          "title": "Search efficiency",
          "icon": "settings",
          "metricTargetKey": "search_efficiency.search_efficiency",
          "metricValueKey": "rendered",
          "diffTargetKey": "search_efficiency_diff",
          "diffValueKey": "rendered"
      },
      {
          "title": "Search with zero result",
          "icon": "late",
          "metricTargetKey": "search_with_zero_result",
          "metricValueKey": "rendered",
          "diffTargetKey": "search_with_zero_result_diff",
          "diffValueKey": "rendered"
      },
      {
          "title": "Avg search depth",
          "icon": "cpc_blue",
          "metricTargetKey": "job_search_performance.avg_search_depth",
          "metricValueKey": "value",
          "parseInt": true,
          "diffTargetKey": "avg_search_depth_diff",
          "diffValueKey": "rendered"
      }
  ]
}

export const JOB_SEARCH_PERFORMANCE_DATA = [
  {
      "job_search_performance.prev_current": {
          "value": "Previous"
      },
      "job_search_performance.total_searches": {
          "value": 132
      },
      "search_efficiency.search_efficiency": {
          "value": 0.22818933333333333,
          "rendered": "22.82%"
      },
      "job_search_performance.search_with_zero_result": {
          "value": 0
      },
      "job_search_performance.avg_search_depth": {
          "value": 1,
          "rendered": "1",
          "filterable_value": "1.0"
      },
      "search_with_zero_result": {
          "rendered": "0.00%",
          "value": 0
      },
      "total_searches_diff": {
          "rendered": "null",
          "value": null
      },
      "search_efficiency_diff": {
          "rendered": "",
          "value": null
      },
      "search_with_zero_result_diff": {
          "rendered": "",
          "value": null
      },
      "avg_search_depth_diff": {
          "rendered": "",
          "value": null
      }
  },
  {
      "job_search_performance.prev_current": {
          "value": "Current"
      },
      "job_search_performance.total_searches": {
          "value": 157
      },
      "search_efficiency.search_efficiency": {
          "value": 0.2747013333333333,
          "rendered": "27.47%"
      },
      "job_search_performance.search_with_zero_result": {
          "value": 6
      },
      "job_search_performance.avg_search_depth": {
          "value": 3.445859872611465,
          "rendered": "3"
      },
      "search_with_zero_result": {
          "rendered": "3.82%",
          "value": 0.03821656050955414
      },
      "total_searches_diff": {
          "rendered": "25",
          "value": 25
      },
      "search_efficiency_diff": {
          "rendered": "20.38%",
          "value": 0.2038307370487664
      },
      "search_with_zero_result_diff": {
          "rendered": "",
          "value": null
      },
      "avg_search_depth_diff": {
          "rendered": "244.59%",
          "value": 2.445859872611465
      }
  }
]