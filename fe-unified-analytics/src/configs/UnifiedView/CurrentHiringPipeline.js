
export const CURRENT_HIRING_PIPELINE_CONFIG = {
  "showTitle": true,
  "title": "Current hiring pipeline",
  "openReqTargetKey": "current_open_req.current_open_req",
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
      "dataValueKey": "value"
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
    "current_hiring_pipeline.stage": {
      "value": "New"
    },
    "current_hiring_pipeline.candidate_count": {
      "value": 10495,
      "rendered": "10,495"
    },
    "current_hiring_pipeline.formated_average_duration": {
      "value": 0.214843475753,
      "rendered": "05:09:22"
    },
    "current_hiring_pipeline.average_time_in_stage": {
      "value": 18562.474562,
      "rendered": "18,562"
    },
    "current_open_req.current_open_req": {
      "value": 0,
      "filterable_value": "0.0"
    },
    "percent_of_current_hiring_pipeline_count": {
      "rendered": "29.49%",
      "value": 0.2948779185749206
    },
    "estimate_hire": {
      "rendered": "",
      "value": null
    }
  },
  {
    "current_hiring_pipeline.stage": {
      "value": "Applied"
    },
    "current_hiring_pipeline.candidate_count": {
      "value": 10123,
      "rendered": "10,123"
    },
    "current_hiring_pipeline.formated_average_duration": {
      "value": 0.015308685426,
      "rendered": "00:22:03"
    },
    "current_hiring_pipeline.average_time_in_stage": {
      "value": 1322.670062,
      "rendered": "1,323"
    },
    "current_open_req.current_open_req": {
      "value": 371,
      "filterable_value": "371.0"
    },
    "percent_of_current_hiring_pipeline_count": {
      "rendered": "28.44%",
      "value": 0.28442583799275095
    },
    "estimate_hire": {
      "rendered": "2,985",
      "value": 2985.0491697339216
    }
  },
  {
    "current_hiring_pipeline.stage": {
      "value": "Shortlisted"
    },
    "current_hiring_pipeline.candidate_count": {
      "value": 5564,
      "rendered": "5,564"
    },
    "current_hiring_pipeline.formated_average_duration": {
      "value": 0.272877064418,
      "rendered": "06:32:57"
    },
    "current_hiring_pipeline.average_time_in_stage": {
      "value": 23576.565563,
      "rendered": "23,577"
    },
    "current_open_req.current_open_req": {
      "value": 0,
      "filterable_value": "0.0"
    },
    "percent_of_current_hiring_pipeline_count": {
      "rendered": "15.63%",
      "value": 0.1563316568795482
    },
    "estimate_hire": {
      "rendered": "1,583",
      "value": 1582.5453625916664
    }
  },
  {
    "current_hiring_pipeline.stage": {
      "value": "Declined by MFG"
    },
    "current_hiring_pipeline.candidate_count": {
      "value": 3927,
      "rendered": "3,927"
    },
    "current_hiring_pipeline.formated_average_duration": {
      "value": 0.00018841296,
      "rendered": "00:00:16"
    },
    "current_hiring_pipeline.average_time_in_stage": {
      "value": 16.278167,
      "rendered": "16"
    },
    "current_open_req.current_open_req": {
      "value": 0,
      "filterable_value": "0.0"
    },
    "percent_of_current_hiring_pipeline_count": {
      "rendered": "11.03%",
      "value": 0.11033688291983929
    },
    "estimate_hire": {
      "rendered": "",
      "value": null
    }
  },
  {
    "current_hiring_pipeline.stage": {
      "value": "Phone Screen"
    },
    "current_hiring_pipeline.candidate_count": {
      "value": 1607,
      "rendered": "1,607"
    },
    "current_hiring_pipeline.formated_average_duration": {
      "value": 0.038123900817,
      "rendered": "00:54:54"
    },
    "current_hiring_pipeline.average_time_in_stage": {
      "value": 3293.907235,
      "rendered": "3,294"
    },
    "current_open_req.current_open_req": {
      "value": 0,
      "filterable_value": "0.0"
    },
    "percent_of_current_hiring_pipeline_count": {
      "rendered": "4.52%",
      "value": 0.04515186423534039
    },
    "estimate_hire": {
      "rendered": "177",
      "value": 177.31137085218174
    }
  },
  {
    "current_hiring_pipeline.stage": {
      "value": "Presented"
    },
    "current_hiring_pipeline.candidate_count": {
      "value": 1441,
      "rendered": "1,441"
    },
    "current_hiring_pipeline.formated_average_duration": {
      "value": 0.038175578114,
      "rendered": "00:54:58"
    },
    "current_hiring_pipeline.average_time_in_stage": {
      "value": 3298.367515,
      "rendered": "3,298"
    },
    "current_open_req.current_open_req": {
      "value": 0,
      "filterable_value": "0.0"
    },
    "percent_of_current_hiring_pipeline_count": {
      "rendered": "4.05%",
      "value": 0.04048776376050125
    },
    "estimate_hire": {
      "rendered": "65",
      "value": 65.0638363631255
    }
  },
  {
    "current_hiring_pipeline.stage": {
      "value": "Hired - Push to Workday",
      "filterable_value": "\"Hired - Push to Workday\""
    },
    "current_hiring_pipeline.candidate_count": {
      "value": 993
    },
    "current_hiring_pipeline.formated_average_duration": {
      "value": 1.241990691304,
      "rendered": "29:48:28"
    },
    "current_hiring_pipeline.average_time_in_stage": {
      "value": 107307.995652,
      "rendered": "107,308"
    },
    "current_open_req.current_open_req": {
      "value": 0,
      "filterable_value": "0.0"
    },
    "percent_of_current_hiring_pipeline_count": {
      "rendered": "2.79%",
      "value": 0.027900311876598017
    },
    "estimate_hire": {
      "rendered": "40",
      "value": 40.20434941417774
    }
  },
  {
    "current_hiring_pipeline.stage": {
      "value": "Accepted"
    },
    "current_hiring_pipeline.candidate_count": {
      "value": 900
    },
    "current_hiring_pipeline.formated_average_duration": {
      "value": 0.041256236655,
      "rendered": "00:59:25"
    },
    "current_hiring_pipeline.average_time_in_stage": {
      "value": 3564.537367,
      "rendered": "3,565"
    },
    "current_open_req.current_open_req": {
      "value": 0,
      "filterable_value": "0.0"
    },
    "percent_of_current_hiring_pipeline_count": {
      "rendered": "2.53%",
      "value": 0.025287291731055605
    },
    "estimate_hire": {
      "rendered": "25",
      "value": 25.110280688938214
    }
  },
  {
    "current_hiring_pipeline.stage": {
      "value": "Rejected by HM"
    },
    "current_hiring_pipeline.candidate_count": {
      "value": 541
    },
    "current_hiring_pipeline.formated_average_duration": {
      "value": 0.000608665272,
      "rendered": "00:00:53"
    },
    "current_hiring_pipeline.average_time_in_stage": {
      "value": 52.587866,
      "rendered": "53"
    },
    "current_open_req.current_open_req": {
      "value": 0,
      "filterable_value": "0.0"
    },
    "percent_of_current_hiring_pipeline_count": {
      "rendered": "1.52%",
      "value": 0.015200472029445647
    },
    "estimate_hire": {
      "rendered": "",
      "value": null
    }
  }
]