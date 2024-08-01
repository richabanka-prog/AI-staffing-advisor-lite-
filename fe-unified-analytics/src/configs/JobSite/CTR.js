export const CTR_CONFIG = {
  showTitle: true,
  title: "CTR",
  scoreTargetKey: "crm_talent_quality_score.talent_quality_score",
  scoreValueKey: "value",
  xAxisTargetKey: "crm_talent_quality_score.created_date",
  xAxisValueKey: "value",
  scorePrefix: "Application:",
  optionIdKey: "display",
  optionValueKey: "display",
  progressBarColorRequired: true,
  optionSelection: true,
  legends: [
    {
      name: "CTR",
      color: "#536DFE",
    },
    {
      name: "Applies",
      color: "#90CAF9",
    },
  ],
  options: [
    {
      // targetKey: "career_site_events.unique_users",
      // valueKey: "value",
      display: "Search Results",
    },
    {
      // targetKey: "career_site_events.total_users",
      // valueKey: "value",
      display: "Total visitors",
    },
    {
      // targetKey: "career_site_events.new_users",
      // valueKey: "value",
      display: "New visitors",
    },
    {
      // targetKey: "career_site_events.returning_users",
      // valueKey: "value",
      display: "Returning visitors",
    },
  ],
};

export const CTR_DATA = [
  {
    "crm_talent_quality_score.created_date": {
      value: "2024-07-01",
    },
    "crm_talent_quality_score.talent_quality_score": {
      value: 40.34454142858,
      rendered: "40.34",
    },
    "crm_talent_quality_score.data_completeness": {
      value: 100,
      rendered: "100.00",
    },
    "crm_talent_quality_score.data_engagement_score": {
      value: 0.6755714286,
      rendered: "0.68",
    },
    "crm_talent_quality_score.relevant_users_users_percent": {
      value: 0.4729,
      rendered: "0.47",
    },
    quality_score_sum: {
      rendered: "40.34454142858",
      value: 40.34454142858,
    },
    quality_score: {
      rendered: "40.34",
      value: 40.34454142858,
    },
  },
  {
    "crm_talent_quality_score.created_date": {
      value: "2024-07-02",
    },
    "crm_talent_quality_score.talent_quality_score": {
      value: 98.57143,
      rendered: "98.57",
    },
    "crm_talent_quality_score.data_completeness": {
      value: 100,
      rendered: "100.00",
    },
    "crm_talent_quality_score.data_engagement_score": {
      value: 100,
      rendered: "100.00",
      filterable_value: "100.0",
    },
    "crm_talent_quality_score.relevant_users_users_percent": {
      value: 95.2381,
      rendered: "95.24",
    },
    quality_score_sum: {
      rendered: "138.91597142858",
      value: 138.91597142858,
    },
    quality_score: {
      rendered: "69.46",
      value: 69.45798571429,
    },
  },
];
