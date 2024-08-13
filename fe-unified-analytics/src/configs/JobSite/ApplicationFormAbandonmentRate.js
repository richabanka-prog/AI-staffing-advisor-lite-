export const APPLICATION_FORM_ABANDONMENT_RATE_CONFIG = {
  showTitle: true,
  title: "Application form abandonment rate",
  xAxisTargetKey: "form_completion_rate.prev_current",
  xAxisValueKey: "value",
  showStat: true,
  scoreTargetKey: "form_completion_rate.additional_info_rate",
  scoreValueKey: "value",
  scoreType : "percentage",
  statLabel: "Avg time spent on Application form",
  xAxisLabelFormatNotRequired: true,
  tooltipFormatNotRequired: true,
  yAxisTargetKey: "form_completion_rate.application_completed_rate",
  yAxisValueKey: "value",
  yAxistype: "percentage",
};

export const APPLICATION_FORM_ABANDONMENT_RATE_DATA = [
  {
    "form_completion_rate.prev_current": {
      value: "Current",
    },
    "form_completion_rate.application_completed_rate": {
      value: 0.310475,
      rendered: "31.05%",
    },
    "form_completion_rate.personal_details_rate": {
      value: 0.543331,
      rendered: "54.33%",
    },
    "form_completion_rate.resume_upload_rate": {
      value: 0.655614,
      rendered: "65.56%",
    },
    "form_completion_rate.work_exp_rate": {
      value: 0.470987,
      rendered: "47.10%",
    },
    "form_completion_rate.cover_letter_rate": {
      value: 0.414469,
      rendered: "41.45%",
    },
    "form_completion_rate.additional_info_rate": {
      value: 0.084401,
      rendered: "8.44%",
    },
    application_completion_diff: {
      value: null,
      rendered: "∅",
    },
  },
];