
export const CURRENT_HIRING_PIPELINE_CONFIG = {
  "showTitle": true,
  "title": "Current hiring pipeline",
  "openReqTargetKey": "current_hiring_pipeline.current_open_req",
  openReqValueKey: "value",
  activeCandidatesTargetKey: "current_hiring_pipeline.count",
  activeCandidatesValueKey: "value",
  estimatedHireTargetKey: "current_hiring_pipeline.estimated_hire",
  estimatedHireValueKey: "value",
  "columns": [
    {
      "title": "Stage",
      "dataTargetKey": "current_hiring_pipeline.stage",
      "dataValueKey": "value"
    },
    {
      "title": "Candidates",
      "dataTargetKey": "current_hiring_pipeline.count",
      "dataValueKey": "value"
    },
    {
      "title": "Percentage of active candidates",
      "dataTargetKey": "percent_of_current_hiring_pipeline_count",
      "dataValueKey": "rendered",
    },
    {
      "title": "Average time in stage",
      "dataTargetKey": "current_hiring_pipeline.average_time_in_stage",
      "dataValueKey": "value",
      "type": "time"
    },
  ],
}

export const CURRENT_HIRING_PIPELINE_DATA = [
  {
    "current_hiring_pipeline.stage": {
      "value": "APPLY"
    },
    "current_hiring_pipeline.count": {
      "value": 13185,
      "rendered": "13,185"
    },
    "current_hiring_pipeline.average_time_in_stage": {
      "value": 70.22899,
      "rendered": "70"
    },
    "current_hiring_pipeline.current_open_req": {
      "value": 2702,
      "rendered": "2,702",
      "filterable_value": "2702.0"
    },
    "percent_of_current_hiring_pipeline_count": {
      "value": 0.28999692077596445,
      "rendered": "29.00%"
    }
  },
  {
    "current_hiring_pipeline.stage": {
      "value": "New"
    },
    "current_hiring_pipeline.count": {
      "value": 13155,
      "rendered": "13,155"
    },
    "current_hiring_pipeline.average_time_in_stage": {
      "value": 42079.933215,
      "rendered": "42,080"
    },
    "current_hiring_pipeline.current_open_req": {
      "value": 2672,
      "rendered": "2,672",
      "filterable_value": "2672.0"
    },
    "percent_of_current_hiring_pipeline_count": {
      "value": 0.28933708705406236,
      "rendered": "28.93%"
    }
  },
  {
    "current_hiring_pipeline.stage": {
      "value": "Declined by MFG"
    },
    "current_hiring_pipeline.count": {
      "value": 8822,
      "rendered": "8,822"
    },
    "current_hiring_pipeline.average_time_in_stage": {
      "value": 320.975819,
      "rendered": "321"
    },
    "current_hiring_pipeline.current_open_req": {
      "value": 795,
      "filterable_value": "795.0"
    },
    "percent_of_current_hiring_pipeline_count": {
      "value": 0.19403510315400518,
      "rendered": "19.40%"
    }
  },
  {
    "current_hiring_pipeline.stage": {
      "value": "Short List"
    },
    "current_hiring_pipeline.count": {
      "value": 5842,
      "rendered": "5,842"
    },
    "current_hiring_pipeline.average_time_in_stage": {
      "value": 57065.755942,
      "rendered": "57,066"
    },
    "current_hiring_pipeline.current_open_req": {
      "value": 1006,
      "rendered": "1,006",
      "filterable_value": "1006.0"
    },
    "percent_of_current_hiring_pipeline_count": {
      "value": 0.12849162011173185,
      "rendered": "12.85%"
    }
  },
  {
    "current_hiring_pipeline.stage": {
      "value": "Phone Screen"
    },
    "current_hiring_pipeline.count": {
      "value": 1303,
      "rendered": "1,303"
    },
    "current_hiring_pipeline.average_time_in_stage": {
      "value": 14962.83694,
      "rendered": "14,963"
    },
    "current_hiring_pipeline.current_open_req": {
      "value": 147,
      "filterable_value": "147.0"
    },
    "percent_of_current_hiring_pipeline_count": {
      "value": 0.028658777987947037,
      "rendered": "2.87%"
    }
  },
  {
    "current_hiring_pipeline.stage": {
      "value": "Presented"
    },
    "current_hiring_pipeline.count": {
      "value": 1112,
      "rendered": "1,112"
    },
    "current_hiring_pipeline.average_time_in_stage": {
      "value": 53365.446648,
      "rendered": "53,365"
    },
    "current_hiring_pipeline.current_open_req": {
      "value": 111,
      "filterable_value": "111.0"
    },
    "percent_of_current_hiring_pipeline_count": {
      "value": 0.024457836625170457,
      "rendered": "2.45%"
    }
  },
  {
    "current_hiring_pipeline.stage": {
      "value": "Hired - Push to Workday",
      "filterable_value": "\"Hired - Push to Workday\""
    },
    "current_hiring_pipeline.count": {
      "value": 811
    },
    "current_hiring_pipeline.average_time_in_stage": {
      "value": 143033.965665,
      "rendered": "143,034"
    },
    "current_hiring_pipeline.current_open_req": {
      "value": 37,
      "filterable_value": "37.0"
    },
    "percent_of_current_hiring_pipeline_count": {
      "value": 0.017837504948752914,
      "rendered": "1.78%"
    }
  },
  {
    "current_hiring_pipeline.stage": {
      "value": "Accepted"
    },
    "current_hiring_pipeline.count": {
      "value": 756
    },
    "current_hiring_pipeline.average_time_in_stage": {
      "value": 28315.47216,
      "rendered": "28,315"
    },
    "current_hiring_pipeline.current_open_req": {
      "value": 36,
      "filterable_value": "36.0"
    },
    "percent_of_current_hiring_pipeline_count": {
      "value": 0.016627809791932433,
      "rendered": "1.66%"
    }
  },
  {
    "current_hiring_pipeline.stage": {
      "value": "Rejected by HM"
    },
    "current_hiring_pipeline.count": {
      "value": 480
    },
    "current_hiring_pipeline.average_time_in_stage": {
      "value": 8506.204698,
      "rendered": "8,506"
    },
    "current_hiring_pipeline.current_open_req": {
      "value": 81,
      "filterable_value": "81.0"
    },
    "percent_of_current_hiring_pipeline_count": {
      "value": 0.010557339550433292,
      "rendered": "1.06%"
    }
  }
]