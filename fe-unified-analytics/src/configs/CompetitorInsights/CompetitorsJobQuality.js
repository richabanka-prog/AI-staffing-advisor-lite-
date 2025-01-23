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
  "showEntryForEmptyValues": true,
  "emptyValueTooltipText": "No data available",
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
      "value": "T-Mobile",
      "filterable_value": "\"T-Mobile\""
    },
    "job_quality.original_job_overall_score": {
      "value": null,
      "filterable_value": "NULL"
    }
  },
  {
    "job_quality_score.client_name": {
      "value": "Spectrum"
    },
    "job_quality.original_job_overall_score": {
      "value": 0.7,
      "rendered": "70%"
    }
  },
  {
    "job_quality_score.client_name": {
      "value": "Comcast"
    },
    "job_quality.original_job_overall_score": {
      "value": 0.67,
      "rendered": "67%"
    }
  },
  {
    "job_quality_score.client_name": {
      "value": "AT&T",
      "filterable_value": "\"AT&T\""
    },
    "job_quality.original_job_overall_score": {
      "value": 0.64,
      "rendered": "64%"
    }
  },
  {
    "job_quality_score.client_name": {
      "value": "Verizon - Exchange",
      "filterable_value": "\"Verizon - Exchange\""
    },
    "job_quality.original_job_overall_score": {
      "value": 0.61,
      "rendered": "61%"
    }
  }
]