
export const CURRENT_HIRING_PIPELINE_CONFIG = {
  "showTitle": true,
  "title": "Current hiring pipeline",
  "openReqTargetKey": "current_hiring_pipeline.open_jobs",
  "openReqValueKey": "value",
  "activeCandidatesTargetKey": "current_hiring_pipeline.candidate_count",
  "activeCandidatesValueKey": "value",
  "estimatedHireTargetKey": "estimate_hire",
  "estimatedHireValueKey": "value",
  "columns": [
    {
      "title": "Stage",
      "dataTargetKey": "current_hiring_pipeline.stage",
      "dataValueKey": "value"
    },
    {
      "title": "Candidates",
      "dataTargetKey": "current_hiring_pipeline.candidate_count",
      "dataValueKey": "value",
      "type": "number"
    },
    {
      "title": "Percentage of active candidates",
      "dataTargetKey": "percent_of_current_hiring_pipeline_count",
      "dataValueKey": "rendered"
    },
    {
      "title": "Average time in stage",
      "dataTargetKey": "current_hiring_pipeline.average_time_in_stage",
      "dataValueKey": "value",
      "type": "time"
    }
  ]
}

export const CURRENT_HIRING_PIPELINE_DATA = [
  {
    "current_hiring_pipeline.sort_by": {
      "value": 0
    },
    "current_hiring_pipeline.stage": {
      "value": "New"
    },
    "current_hiring_pipeline.candidate_count": {
      "value": 5382,
      "rendered": "5,382"
    },
    "current_hiring_pipeline.average_time_in_stage": {
      "value": 1469,
      "rendered": "1,469"
    },
    "current_hiring_pipeline.open_jobs": {
      "value": 223
    },
    "current_hiring_pipeline.formated_average_duration": {
      "value": 1.0201,
      "rendered": "24:28"
    },
    "percent_of_current_hiring_pipeline_count": {
      "rendered": "26.37%",
      "value": 0.2637071880052918
    },
    "estimate_hire": {
      "rendered": "",
      "value": null
    }
  },
  {
    "current_hiring_pipeline.sort_by": {
      "value": 1
    },
    "current_hiring_pipeline.stage": {
      "value": "Apply Start"
    },
    "current_hiring_pipeline.candidate_count": {
      "value": 0
    },
    "current_hiring_pipeline.average_time_in_stage": {
      "value": 1
    },
    "current_hiring_pipeline.open_jobs": {
      "value": 4
    },
    "current_hiring_pipeline.formated_average_duration": {
      "value": 0.0007,
      "rendered": "00:01"
    },
    "percent_of_current_hiring_pipeline_count": {
      "rendered": "0.00%",
      "value": 0
    },
    "estimate_hire": {
      "rendered": "0",
      "value": 0
    }
  },
  {
    "current_hiring_pipeline.sort_by": {
      "value": 2
    },
    "current_hiring_pipeline.stage": {
      "value": "Applied"
    },
    "current_hiring_pipeline.candidate_count": {
      "value": 6
    },
    "current_hiring_pipeline.average_time_in_stage": {
      "value": 228
    },
    "current_hiring_pipeline.open_jobs": {
      "value": 296
    },
    "current_hiring_pipeline.formated_average_duration": {
      "value": 0.1583,
      "rendered": "03:47"
    },
    "percent_of_current_hiring_pipeline_count": {
      "rendered": "0.03%",
      "value": 0.00029398794649419373
    },
    "estimate_hire": {
      "rendered": "0",
      "value": 0
    }
  },
  {
    "current_hiring_pipeline.sort_by": {
      "value": 3
    },
    "current_hiring_pipeline.stage": {
      "value": "Shortlisted"
    },
    "current_hiring_pipeline.candidate_count": {
      "value": 4317,
      "rendered": "4,317"
    },
    "current_hiring_pipeline.average_time_in_stage": {
      "value": 2372,
      "rendered": "2,372"
    },
    "current_hiring_pipeline.open_jobs": {
      "value": 0
    },
    "current_hiring_pipeline.formated_average_duration": {
      "value": 1.6472,
      "rendered": "39:31"
    },
    "percent_of_current_hiring_pipeline_count": {
      "rendered": "21.15%",
      "value": 0.21152432750257238
    },
    "estimate_hire": {
      "rendered": "0",
      "value": 0.12691459650154344
    }
  },
  {
    "current_hiring_pipeline.sort_by": {
      "value": 4
    },
    "current_hiring_pipeline.stage": {
      "value": "Declined by MFG"
    },
    "current_hiring_pipeline.candidate_count": {
      "value": 8504,
      "rendered": "8,504"
    },
    "current_hiring_pipeline.average_time_in_stage": {
      "value": 3
    },
    "current_hiring_pipeline.open_jobs": {
      "value": 18
    },
    "current_hiring_pipeline.formated_average_duration": {
      "value": 0.0021,
      "rendered": "00:03"
    },
    "percent_of_current_hiring_pipeline_count": {
      "rendered": "41.67%",
      "value": 0.41667891616443725
    },
    "estimate_hire": {
      "rendered": "",
      "value": null
    }
  },
  {
    "current_hiring_pipeline.sort_by": {
      "value": 5
    },
    "current_hiring_pipeline.stage": {
      "value": "Phone Screen"
    },
    "current_hiring_pipeline.candidate_count": {
      "value": 31
    },
    "current_hiring_pipeline.average_time_in_stage": {
      "value": 143
    },
    "current_hiring_pipeline.open_jobs": {
      "value": 0
    },
    "current_hiring_pipeline.formated_average_duration": {
      "value": 0.0993,
      "rendered": "02:22"
    },
    "percent_of_current_hiring_pipeline_count": {
      "rendered": "0.15%",
      "value": 0.0015189377235533344
    },
    "estimate_hire": {
      "rendered": "1",
      "value": 1.2917046401097554
    }
  },
  {
    "current_hiring_pipeline.sort_by": {
      "value": 6
    },
    "current_hiring_pipeline.stage": {
      "value": "Presented"
    },
    "current_hiring_pipeline.candidate_count": {
      "value": 80
    },
    "current_hiring_pipeline.average_time_in_stage": {
      "value": 1343,
      "rendered": "1,343"
    },
    "current_hiring_pipeline.open_jobs": {
      "value": 0
    },
    "current_hiring_pipeline.formated_average_duration": {
      "value": 0.9326,
      "rendered": "22:22"
    },
    "percent_of_current_hiring_pipeline_count": {
      "rendered": "0.39%",
      "value": 0.00391983928658925
    },
    "estimate_hire": {
      "rendered": "0",
      "value": 0.012151501788426675
    }
  },
  {
    "current_hiring_pipeline.sort_by": {
      "value": 7
    },
    "current_hiring_pipeline.stage": {
      "value": "Hired - Push to Workday",
      "filterable_value": "\"Hired - Push to Workday\""
    },
    "current_hiring_pipeline.candidate_count": {
      "value": 144
    },
    "current_hiring_pipeline.average_time_in_stage": {
      "value": 2086,
      "rendered": "2,086"
    },
    "current_hiring_pipeline.open_jobs": {
      "value": 0
    },
    "current_hiring_pipeline.formated_average_duration": {
      "value": 1.4486,
      "rendered": "34:45"
    },
    "percent_of_current_hiring_pipeline_count": {
      "rendered": "0.71%",
      "value": 0.00705571071586065
    },
    "estimate_hire": {
      "rendered": "0",
      "value": 0.0564456857268852
    }
  },
  {
    "current_hiring_pipeline.sort_by": {
      "value": 8
    },
    "current_hiring_pipeline.stage": {
      "value": "Accepted"
    },
    "current_hiring_pipeline.candidate_count": {
      "value": 1158,
      "rendered": "1,158"
    },
    "current_hiring_pipeline.average_time_in_stage": {
      "value": 300
    },
    "current_hiring_pipeline.open_jobs": {
      "value": 7
    },
    "current_hiring_pipeline.formated_average_duration": {
      "value": 0.2083,
      "rendered": "04:59"
    },
    "percent_of_current_hiring_pipeline_count": {
      "rendered": "5.67%",
      "value": 0.05673967367337939
    },
    "estimate_hire": {
      "rendered": "1",
      "value": 0.8170513008966633
    }
  },
  {
    "current_hiring_pipeline.sort_by": {
      "value": 9
    },
    "current_hiring_pipeline.stage": {
      "value": "Rejected by HM"
    },
    "current_hiring_pipeline.candidate_count": {
      "value": 787
    },
    "current_hiring_pipeline.average_time_in_stage": {
      "value": 64
    },
    "current_hiring_pipeline.open_jobs": {
      "value": 0
    },
    "current_hiring_pipeline.formated_average_duration": {
      "value": 0.0444,
      "rendered": "01:03"
    },
    "percent_of_current_hiring_pipeline_count": {
      "rendered": "3.86%",
      "value": 0.03856141898182174
    },
    "estimate_hire": {
      "rendered": "",
      "value": null
    }
  }
]