export const CONVERSION_CONFIG = {
  showTitle: true,
  title: "Conversion",
  orientation: "vertical",
  isDiffIconRequired: true,
  descriptionSuffix: " from previous period",
  descriptionDefaultText: "No change from previous period",
  dataConfig: [
    {
      countTargetKey: "conversions.job_site_visits",
      countValueKey: "rendered",
      // descriptionTargetKey: "total_size_diff_from_previous_month",
      // descriptionValueKey: "rendered",
      title: "Visitors added to talent pool",
    },
    {
      countTargetKey: "conversions.apply_started",
      countValueKey: "rendered",
      // descriptionTargetKey: "active_diff_from_previous_month",
      // descriptionValueKey: "rendered",
      title: "Visitors start the application",
      
    },
    {
      countTargetKey: "conversions.apply_completed",
      countValueKey: "rendered",
      // descriptionTargetKey: "outreach_diff_from_previous_month",
      // descriptionValueKey: "rendered",
      title: "Visitors complete the application",
      
    },
  ],
};

export const CONVERSION_DATA = [
  {
    "conversions.prev_current": {
      value: "Previous",
    },
    "conversions.unique_visitors": {
      value: 5044,
      rendered: "5,044",
    },
    "conversions.job_site_visits": {
      value: 11560,
      rendered: "11,560",
    },
    "conversions.apply_started": {
      value: 2820,
      rendered: "2,820",
    },
    "conversions.apply_completed": {
      value: 1727,
      rendered: "1,727",
    },
  },
  {
    "conversions.prev_current": {
      value: "Current",
    },
    "conversions.unique_visitors": {
      value: 3060,
      rendered: "3,060",
    },
    "conversions.job_site_visits": {
      value: 6135,
      rendered: "6,135",
    },
    "conversions.apply_started": {
      value: 1773,
      rendered: "1,773",
    },
    "conversions.apply_completed": {
      value: 1112,
      rendered: "1,112",
    },
  },
];