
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
      "value": 7645,
      "rendered": "7,645"
    },
    "current_hiring_pipeline.average_time_in_stage": {
      "value": 21304.170287,
      "rendered": "21,304"
    },
    "current_open_req.current_open_req": {
      "value": 0,
      "filterable_value": "0.0"
    },
    "current_open_req.estimate_hire": {
      "value": 0,
      "filterable_value": "0.0"
    },
    "percent_of_current_hiring_pipeline_count": {
      "rendered": "29.53%",
      "value": 0.29527635085550963
    },
    "estimate_hire": {
      "rendered": "",
      "value": null
    }
  },
  {
    "current_hiring_pipeline.stage": {
      "value": "APPLY"
    },
    "current_hiring_pipeline.candidate_count": {
      "value": 7258,
      "rendered": "7,258"
    },
    "current_hiring_pipeline.average_time_in_stage": {
      "value": 1843.390641,
      "rendered": "1,843"
    },
    "current_open_req.current_open_req": {
      "value": 306,
      "filterable_value": "306.0"
    },
    "current_open_req.estimate_hire": {
      "value": 117,
      "filterable_value": "117.0"
    },
    "percent_of_current_hiring_pipeline_count": {
      "rendered": "28.03%",
      "value": 0.28032907187825884
    },
    "estimate_hire": {
      "rendered": "2,143",
      "value": 2143.1157545092888
    }
  },
  {
    "current_hiring_pipeline.stage": {
      "value": "Short List"
    },
    "current_hiring_pipeline.candidate_count": {
      "value": 4130,
      "rendered": "4,130"
    },
    "current_hiring_pipeline.average_time_in_stage": {
      "value": 8437.555004,
      "rendered": "8,438"
    },
    "current_open_req.current_open_req": {
      "value": 0,
      "filterable_value": "0.0"
    },
    "current_open_req.estimate_hire": {
      "value": 0,
      "filterable_value": "0.0"
    },
    "percent_of_current_hiring_pipeline_count": {
      "rendered": "15.95%",
      "value": 0.1595148893437874
    },
    "estimate_hire": {
      "rendered": "1,158",
      "value": 1157.759066857209
    }
  },
  {
    "current_hiring_pipeline.stage": {
      "value": "Declined by MFG"
    },
    "current_hiring_pipeline.candidate_count": {
      "value": 3031,
      "rendered": "3,031"
    },
    "current_hiring_pipeline.average_time_in_stage": {
      "value": 14.714246,
      "rendered": "15"
    },
    "current_open_req.current_open_req": {
      "value": 0,
      "filterable_value": "0.0"
    },
    "current_open_req.estimate_hire": {
      "value": 0,
      "filterable_value": "0.0"
    },
    "percent_of_current_hiring_pipeline_count": {
      "rendered": "11.71%",
      "value": 0.11706770692518635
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
      "value": 1132,
      "rendered": "1,132"
    },
    "current_hiring_pipeline.average_time_in_stage": {
      "value": 1539.928453,
      "rendered": "1,540"
    },
    "current_open_req.current_open_req": {
      "value": 0,
      "filterable_value": "0.0"
    },
    "current_open_req.estimate_hire": {
      "value": 0,
      "filterable_value": "0.0"
    },
    "percent_of_current_hiring_pipeline_count": {
      "rendered": "4.37%",
      "value": 0.04372175659495578
    },
    "estimate_hire": {
      "rendered": "133",
      "value": 132.52064423931094
    }
  },
  {
    "current_hiring_pipeline.stage": {
      "value": "Presented"
    },
    "current_hiring_pipeline.candidate_count": {
      "value": 1019,
      "rendered": "1,019"
    },
    "current_hiring_pipeline.average_time_in_stage": {
      "value": 3625.966571,
      "rendered": "3,626"
    },
    "current_open_req.current_open_req": {
      "value": 0,
      "filterable_value": "0.0"
    },
    "current_open_req.estimate_hire": {
      "value": 0,
      "filterable_value": "0.0"
    },
    "percent_of_current_hiring_pipeline_count": {
      "rendered": "3.94%",
      "value": 0.039357305627438104
    },
    "estimate_hire": {
      "rendered": "45",
      "value": 44.55246997025994
    }
  },
  {
    "current_hiring_pipeline.stage": {
      "value": "Hired - Push to Workday",
      "filterable_value": "\"Hired - Push to Workday\""
    },
    "current_hiring_pipeline.candidate_count": {
      "value": 672
    },
    "current_hiring_pipeline.average_time_in_stage": {
      "value": 101734.678218,
      "rendered": "101,735"
    },
    "current_open_req.current_open_req": {
      "value": 0,
      "filterable_value": "0.0"
    },
    "current_open_req.estimate_hire": {
      "value": 0,
      "filterable_value": "0.0"
    },
    "percent_of_current_hiring_pipeline_count": {
      "rendered": "2.60%",
      "value": 0.0259549650457688
    },
    "estimate_hire": {
      "rendered": "26",
      "value": 26.448109381638407
    }
  },
  {
    "current_hiring_pipeline.stage": {
      "value": "Accepted"
    },
    "current_hiring_pipeline.candidate_count": {
      "value": 622
    },
    "current_hiring_pipeline.average_time_in_stage": {
      "value": 6411.807163,
      "rendered": "6,412"
    },
    "current_open_req.current_open_req": {
      "value": 0,
      "filterable_value": "0.0"
    },
    "current_open_req.estimate_hire": {
      "value": 0,
      "filterable_value": "0.0"
    },
    "percent_of_current_hiring_pipeline_count": {
      "rendered": "2.40%",
      "value": 0.024023792051291955
    },
    "estimate_hire": {
      "rendered": "16",
      "value": 16.14398825846819
    }
  },
  {
    "current_hiring_pipeline.stage": {
      "value": "Rejected by HM"
    },
    "current_hiring_pipeline.candidate_count": {
      "value": 382
    },
    "current_hiring_pipeline.average_time_in_stage": {
      "value": 43.655488,
      "rendered": "44"
    },
    "current_open_req.current_open_req": {
      "value": 0,
      "filterable_value": "0.0"
    },
    "current_open_req.estimate_hire": {
      "value": 0,
      "filterable_value": "0.0"
    },
    "percent_of_current_hiring_pipeline_count": {
      "rendered": "1.48%",
      "value": 0.014754161677803098
    },
    "estimate_hire": {
      "rendered": "",
      "value": null
    }
  }
]