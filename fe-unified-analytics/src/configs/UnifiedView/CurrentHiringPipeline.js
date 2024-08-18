
export const CURRENT_HIRING_PIPELINE_CONFIG = {
  "showTitle": true,
  "title": "Current hiring pipeline",
  "openReqTargetKey": "current_open_req.current_open_req",
  openReqValueKey: "value",
  activeCandidatesTargetKey: "current_hiring_pipeline.candidate_count",
  activeCandidatesValueKey: "value",
  estimatedHireTargetKey: "current_open_req.estimate_hire",
  estimatedHireValueKey: "value",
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

export const CURRENT_HIRING_PIPELINE_DATA = []

// export const CURRENT_HIRING_PIPELINE_DATA = [
//   {
//     "current_hiring_pipeline.stage": {
//       "value": "APPLY"
//     },
//     "current_hiring_pipeline.candidate_count": {
//       "value": 9249,
//       "rendered": "9,249"
//     },
//     "current_hiring_pipeline.average_time_in_stage": {
//       "value": 67.853774,
//       "rendered": "68"
//     },
//     "current_open_req.current_open_req": {
//       "value": 217,
//       "filterable_value": "217.0"
//     },
//     "current_open_req.estimate_hire": {
//       "value": 117,
//       "filterable_value": "117.0"
//     },
//     "percent_of_current_hiring_pipeline_count": {
//       "rendered": "25.72%",
//       "value": 0.2572239063325639
//     }
//   },
//   {
//     "current_hiring_pipeline.stage": {
//       "value": "New"
//     },
//     "current_hiring_pipeline.candidate_count": {
//       "value": 9231,
//       "rendered": "9,231"
//     },
//     "current_hiring_pipeline.average_time_in_stage": {
//       "value": 41486.520846,
//       "rendered": "41,487"
//     },
//     "current_open_req.current_open_req": {
//       "value": 0,
//       "filterable_value": "0.0"
//     },
//     "current_open_req.estimate_hire": {
//       "value": 0,
//       "filterable_value": "0.0"
//     },
//     "percent_of_current_hiring_pipeline_count": {
//       "rendered": "25.67%",
//       "value": 0.2567233083961398
//     }
//   },
//   {
//     "current_hiring_pipeline.stage": {
//       "value": "Declined by MFG"
//     },
//     "current_hiring_pipeline.candidate_count": {
//       "value": 6982,
//       "rendered": "6,982"
//     },
//     "current_hiring_pipeline.average_time_in_stage": {
//       "value": 291.242248,
//       "rendered": "291"
//     },
//     "current_open_req.current_open_req": {
//       "value": 0,
//       "filterable_value": "0.0"
//     },
//     "current_open_req.estimate_hire": {
//       "value": 0,
//       "filterable_value": "0.0"
//     },
//     "percent_of_current_hiring_pipeline_count": {
//       "rendered": "19.42%",
//       "value": 0.19417637733960008
//     }
//   },
//   {
//     "current_hiring_pipeline.stage": {
//       "value": "Short List"
//     },
//     "current_hiring_pipeline.candidate_count": {
//       "value": 5379,
//       "rendered": "5,379"
//     },
//     "current_hiring_pipeline.average_time_in_stage": {
//       "value": 58020.46219,
//       "rendered": "58,020"
//     },
//     "current_open_req.current_open_req": {
//       "value": 0,
//       "filterable_value": "0.0"
//     },
//     "current_open_req.estimate_hire": {
//       "value": 0,
//       "filterable_value": "0.0"
//     },
//     "percent_of_current_hiring_pipeline_count": {
//       "rendered": "14.96%",
//       "value": 0.14959535000139054
//     }
//   },
//   {
//     "current_hiring_pipeline.stage": {
//       "value": "Phone Screen"
//     },
//     "current_hiring_pipeline.candidate_count": {
//       "value": 1430,
//       "rendered": "1,430"
//     },
//     "current_hiring_pipeline.average_time_in_stage": {
//       "value": 14896.279441,
//       "rendered": "14,896"
//     },
//     "current_open_req.current_open_req": {
//       "value": 0,
//       "filterable_value": "0.0"
//     },
//     "current_open_req.estimate_hire": {
//       "value": 0,
//       "filterable_value": "0.0"
//     },
//     "percent_of_current_hiring_pipeline_count": {
//       "rendered": "3.98%",
//       "value": 0.03976972494924493
//     }
//   },
//   {
//     "current_hiring_pipeline.stage": {
//       "value": "Presented"
//     },
//     "current_hiring_pipeline.candidate_count": {
//       "value": 1237,
//       "rendered": "1,237"
//     },
//     "current_hiring_pipeline.average_time_in_stage": {
//       "value": 56239.299111,
//       "rendered": "56,239"
//     },
//     "current_open_req.current_open_req": {
//       "value": 0,
//       "filterable_value": "0.0"
//     },
//     "current_open_req.estimate_hire": {
//       "value": 0,
//       "filterable_value": "0.0"
//     },
//     "percent_of_current_hiring_pipeline_count": {
//       "rendered": "3.44%",
//       "value": 0.03440220263092027
//     }
//   },
//   {
//     "current_hiring_pipeline.stage": {
//       "value": "Hired - Push to Workday",
//       "filterable_value": "\"Hired - Push to Workday\""
//     },
//     "current_hiring_pipeline.candidate_count": {
//       "value": 963
//     },
//     "current_hiring_pipeline.average_time_in_stage": {
//       "value": 153012.279446,
//       "rendered": "153,012"
//     },
//     "current_open_req.current_open_req": {
//       "value": 0,
//       "filterable_value": "0.0"
//     },
//     "current_open_req.estimate_hire": {
//       "value": 0,
//       "filterable_value": "0.0"
//     },
//     "percent_of_current_hiring_pipeline_count": {
//       "rendered": "2.68%",
//       "value": 0.02678198959868732
//     }
//   },
//   {
//     "current_hiring_pipeline.stage": {
//       "value": "Accepted"
//     },
//     "current_hiring_pipeline.candidate_count": {
//       "value": 923
//     },
//     "current_hiring_pipeline.average_time_in_stage": {
//       "value": 29453.247253,
//       "rendered": "29,453"
//     },
//     "current_open_req.current_open_req": {
//       "value": 0,
//       "filterable_value": "0.0"
//     },
//     "current_open_req.estimate_hire": {
//       "value": 0,
//       "filterable_value": "0.0"
//     },
//     "percent_of_current_hiring_pipeline_count": {
//       "rendered": "2.57%",
//       "value": 0.025669549739967185
//     }
//   },
//   {
//     "current_hiring_pipeline.stage": {
//       "value": "Rejected by HM"
//     },
//     "current_hiring_pipeline.candidate_count": {
//       "value": 563
//     },
//     "current_hiring_pipeline.average_time_in_stage": {
//       "value": 7527.650667,
//       "rendered": "7,528"
//     },
//     "current_open_req.current_open_req": {
//       "value": 0,
//       "filterable_value": "0.0"
//     },
//     "current_open_req.estimate_hire": {
//       "value": 0,
//       "filterable_value": "0.0"
//     },
//     "percent_of_current_hiring_pipeline_count": {
//       "rendered": "1.57%",
//       "value": 0.015657591011485943
//     }
//   }
// ]
