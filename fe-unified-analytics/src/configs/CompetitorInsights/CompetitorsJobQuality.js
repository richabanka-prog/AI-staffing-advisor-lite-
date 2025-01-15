export const COMPETITORS_JOB_QUALITY_CONFIG = {
  showTitle: true,
  title: "Job quality of competitors",
  xAxisTargetKey: "clients.client_name",
  xAxisValueKey: "value",
  yAxisTargetKey: "job_quality.original_job_overall_score",
  yAxisValueKey: "value",
  yAxisType: "percentage",
  yAxisTitle: "Job quality",
  convertToPercentage: true,
  showDataLabels: false,
  colors: [
    "#4FAD53",
    "#D3D57C",
    "#FFCC69",
    "#ED8C8C",
    "#E74B4B"
  ],
  chartHeight: 300,
}

export const COMPETITORS_JOB_QUALITY_DATA = [
  {
    "clients.client_name": {
      "value": "Comcast"
    },
    "job_quality.original_job_overall_score": {
      "value": 0.32,
      "filterable_value": "NULL"
    }
  },
  {
    "clients.client_name": {
      "value": "T-Mobile",
      "filterable_value": "\"T-Mobile\""
    },
    "job_quality.original_job_overall_score": {
      "value": null,
      "filterable_value": "NULL"
    }
  },
  {
    "clients.client_name": {
      "value": "AT&T",
      "filterable_value": "\"AT&T\""
    },
    "job_quality.original_job_overall_score": {
      "value": null,
      "filterable_value": "NULL"
    }
  },
  {
    "clients.client_name": {
      "value": "Spectrum"
    },
    "job_quality.original_job_overall_score": {
      "value": null,
      "filterable_value": "NULL"
    }
  },
  {
    "clients.client_name": {
      "value": "Vitalia UK"
    },
    "job_quality.original_job_overall_score": {
      "value": 0.62,
      "rendered": "62%"
    }
  }
]