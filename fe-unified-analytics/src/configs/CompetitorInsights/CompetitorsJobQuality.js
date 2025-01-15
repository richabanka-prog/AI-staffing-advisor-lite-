export const COMPETITORS_JOB_QUALITY_CONFIG = {
  "showTitle": true,
  "title": "Job quality of competitors",
  "xAxisTargetKey": "job_quality_score.client_name",
  "xAxisValueKey": "value",
  "yAxisTargetKey": "job_quality.original_job_overall_score",
  "yAxisValueKey": "value",
  "yAxisType": "percentage",
  "yAxisTitle": "Job quality",
  "convertToPercentage": true,
  "showDataLabels": false,
  "colors": [
    "#4FAD53",
    "#D3D57C",
    "#FFCC69",
    "#ED8C8C",
    "#E74B4B"
  ],
  "chartHeight": 300
}

export const COMPETITORS_JOB_QUALITY_DATA = [
  {
    "job_quality_score.client_name": {
      "value": "AT&T",
      "filterable_value": "\"AT&T\""
    },
    "job_quality.original_job_overall_score": {
      "value": 0.77,
      "rendered": "77%"
    }
  },
  {
    "job_quality_score.client_name": {
      "value": "Spectrum"
    },
    "job_quality.original_job_overall_score": {
      "value": 0.68,
      "rendered": "68%"
    }
  }
]