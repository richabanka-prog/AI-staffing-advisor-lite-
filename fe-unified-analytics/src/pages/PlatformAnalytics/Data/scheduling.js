export const TotalScheduledData = {
  title: "Total Scheduled",
  value: "1,870",
  color: "#1A202C",
  diff: "25% from last month",
  diffValue: 25,
  showDiffIcon: true,
}

export const SelfServiceData = {
  title: "Self Service",
  value: "72%",
  color: "#1A202C",
  diff: "25% from last month",
  diffValue: 25,
  showDiffIcon: true,
}

export const ShowRateData = {
  title: "Show Rate",
  value: "84%",
  color: "#1A202C",
  diff: "25% from last month",
  diffValue: 25,
  showDiffIcon: true,
}

export const AvgTimeToBookData = {
  title: "Avg Time to Book",
  value: "5.1 hrs",
  color: "#1A202C",
  diff: "25% from last month",
  diffValue: 25,
  showDiffIcon: true,
}

export const ReminderImpactData = [
  // {
  //   Division: "Texas",
  //   Target: 892,
  //   Current: 567,
  // },
  // {
  //   Division: "Florida",
  //   Target: 734,
  //   Current: 589,
  // },
  // {
  //   Division: "Gulf Coast",
  //   Target: 567,
  //   Current: 423,
  // },
  // {
  //   Division: "North Carolina",
  //   Target: 445,
  //   Current: 334,
  // },
  // {
  //   Division: "Tennessee",
  //   Target: 398,
  //   Current: 298,
  // },
];

export const ReminderImpactConfig = {
  showTitle: true,
  showSubtitle: true,
  width: "200px",
  title: "Reminder Impact",
  subTitle: "WhatsApp reminders improved show rates 76% → 93%. All-hospital rollout could prevent ~80 no-shows/month, saving ~60 HM hours.",
  // subTitleHeading: "5 of 14 Divisions Below Q3 Hiring Target",
  colors: ["#3f51b5", "#2196f3"],
  valueKeys: ["Target", "Current"],
  columnKey: "Division",
  orientation: "horizontal",
};

export const AdoptionGapData = [
  // {
  //   Division: "Texas",
  //   Cost: 156,
  // },
  // {
  //   Division: "Florida",
  //   Cost: 189,
  // },
  // {
  //   Division: "Gulf Coast",
  //   Cost: 167,
  // },
  // {
  //   Division: "North Carolina",
  //   Cost: 378,
  // },
  // {
  //   Division: "Tennessee",
  //   Cost: 234,
  // },
];

export const AdoptionGapConfig = {
  showTitle: true,
  showSubtitle: true,
  title: "Adoption Gap",
  subTitleHeading: "Optimization Insights",
  colors: ["#6E78D9"],
  // subTitle: `
  //   <span style="color: #388E3C; font-weight: 600; font-size: 14px;">Indeed Events deliver 31% lower CPA than LinkedIn</span> 
  //   across Nursing campaigns. Texas ($156 cost-per-hire) vs 
  //   North Carolina ($378). 
  //   Reallocate $147K LinkedIn→Indeed for <span style="color: #388E3C; font-weight: 600; font-size: 14px;">234 additional hires quarterly</span>.
  // `,
  subTitle: "3 facilities at 0% AI scheduling adoption (OKC, Tulsa South, Plano). Est. waste: 120 coordinator hours/month in manual booking.",
  valueKey: "Cost",
  seriesName: "Cost per Hire (Lower the better)",
  columnKey: "Division",
  orientation: "horizontal",
};

export const SlotOptimisationData = [
  // {
  //   Division: "Texas",
  //   Cost: 156,
  // },
  // {
  //   Division: "Florida",
  //   Cost: 189,
  // },
  // {
  //   Division: "Gulf Coast",
  //   Cost: 167,
  // },
  // {
  //   Division: "North Carolina",
  //   Cost: 378,
  // },
  // {
  //   Division: "Tennessee",
  //   Cost: 234,
  // },
];

export const SlotOptimisationConfig = {
  showTitle: true,
  showSubtitle: true,
  title: "Slot Optimisation",
  subTitleHeading: "Optimization Insights",
  colors: ["#6E78D9"],
  // subTitle: `
  //   <span style="color: #388E3C; font-weight: 600; font-size: 14px;">Indeed Events deliver 31% lower CPA than LinkedIn</span> 
  //   across Nursing campaigns. Texas ($156 cost-per-hire) vs 
  //   North Carolina ($378). 
  //   Reallocate $147K LinkedIn→Indeed for <span style="color: #388E3C; font-weight: 600; font-size: 14px;">234 additional hires quarterly</span>.
  // `,
  subTitle: "Monday 7 AM at Dallas General: 3.2x avg no-show rate. Consider removing early Monday slots for this market.",
  valueKey: "Cost",
  seriesName: "Cost per Hire (Lower the better)",
  columnKey: "Division",
  orientation: "horizontal",
};

export const HiringFunnelData = [
  {
    Metric: "Link Sent",
    SortBy: 0,
    Values: 2600,
    "Conversion from previous state": null,
    "Drop from previous state": null,
  },
  {
    Metric: "Opened",
    SortBy: 1,
    Values: 2340,
    "Conversion from previous state": "25.0%",
    "Drop from previous state": "10%",
  },
  {
    Metric: "Booked",
    SortBy: 2,
    Values: 1870,
    "Conversion from previous state": "58.4%",
    "Drop from previous state": "20%",
  },
  {
    Metric: "Reminded",
    SortBy: 3,
    Values: 1780,
    "Conversion from previous state": "67.3%",
    "Drop from previous state": "5%",
  },
  {
    Metric: "Showed Up",
    SortBy: 4,
    Values: 1580,
    "Conversion from previous state": "20.0%",
    "Drop from previous state": "11%",
  },
  {
    Metric: "Completed",
    SortBy: 5,
    Values: 1520,
    "Conversion from previous state": "10.6%",
    "Drop from previous state": "4%",
  },
];

export const HiringFunnelConfig = {
  showTitle: true,
  title: "Hiring funnel",
  viewMore: true,
  dataConfig: {
    titleKey: "Metric",
    statKey: "Values",
    conversionKey: "Conversion from previous state",
    dropKey: "Drop from previous state",
  },
  viewMoreDisabled: false,
  showLogScale: false,
};

export const SelfScheduleVsManualData = [
  {
    Month: "Aug",
    Value: 42,
  },
  {
    Month: "Sep",
    Value: 48,
  },
  {
    Month: "Oct",
    Value: 58,
  },
  {
    Month: "Nov",
    Value: 62,
  },
  {
    Month: "Dec",
    Value: 68,
  },
  {
    Month: "Jan",
    Value: 72,
  }
];

export const SelfScheduleVsManualConfig = {
  showTitle: true,
  title: "Self Schedule vs Manual",
  colors: ["#388E3C"],
  valueKey: "Value",
  columnKey: "Month",
  label: "Self Scheduled",
  orientation: "horizontal",
};

export const ShowRateTrendData = [
  {
    Week: "W1",
    Value: 79,
  },
  {
    Week: "W2",
    Value: 81,
  },
  {
    Week: "W3",
    Value: 82,
  },
  {
    Week: "W4",
    Value: 84,
  },
];
export const ShowRateTrendConfig = {
  showTitle: true,
  title: "Show Rate Trend",
  colors: ["#388E3C"],
  valueKey: "Value",
  columnKey: "Week",
  label: "Show Rate",
  orientation: "horizontal",
};

export const SchedulingOutcomesData = [
  {
    name: "Showed",
    count: 70,
  },
  {
    name: "Cancelled",
    count: 50,
  },
  {
    name: "Rescheduled",
    count: 30,
  },
  {
    name: "No-show",
    count: 23,
  },
]

export const SchedulingOutcomesConfig = {
  showTitle: true,
  title: "Scheduling Outcomes",
  labelKey: "name",
  valueKey: "count",
  innerText: "Total",
  colors: ["#6E78D9", "#649EF5"],
}

export const SlotPopularityData = [
  {
    "Time Split": "00:00 - 03:00",
    "Currency": "₹",
    "Response": {
      "Monday": 317,
      "Tuesday": 315,
      "Wednesday": 310,
      "Thursday": 367,
      "Friday": 289,
      "Saturday": 274,
      "Sunday": 292
    },
  },
  {
    "Time Split": "03:00 - 06:00",
    "Currency": "₹",
    "Response": {
      "Monday": 275,
      "Tuesday": 262,
      "Wednesday": 269,
      "Thursday": 303,
      "Friday": 239,
      "Saturday": 235,
      "Sunday": 236
    },
  },
  {
    "Time Split": "06:00 - 09:00",
    "Currency": "₹",
    "Response": {
      "Monday": 218,
      "Tuesday": 256,
      "Wednesday": 222,
      "Thursday": 238,
      "Friday": 240,
      "Saturday": 222,
      "Sunday": 188
    },
  },
  {
    "Time Split": "09:00 - 12:00",
    "Currency": "₹",
    "Response": {
      "Monday": 259,
      "Tuesday": 304,
      "Wednesday": 305,
      "Thursday": 286,
      "Friday": 304,
      "Saturday": 231,
      "Sunday": 210
    },
  },
  {
    "Time Split": "12:00 - 15:00",
    "Currency": "₹",
    "Response": {
      "Monday": 325,
      "Tuesday": 372,
      "Wednesday": 364,
      "Thursday": 386,
      "Friday": 374,
      "Saturday": 247,
      "Sunday": 253
    },
  },
  {
    "Time Split": "15:00 - 18:00",
    "Currency": "₹",
    "Response": {
      "Monday": 417,
      "Tuesday": 437,
      "Wednesday": 395,
      "Thursday": 464,
      "Friday": 454,
      "Saturday": 273,
      "Sunday": 316
    },
  },
  {
    "Time Split": "18:00 - 21:00",
    "Currency": "₹",
    "Response": {
      "Monday": 402,
      "Tuesday": 416,
      "Wednesday": 390,
      "Thursday": 454,
      "Friday": 431,
      "Saturday": 304,
      "Sunday": 301
    },
  },
  {
    "Time Split": "21:00 - 24:00",
    "Currency": "₹",
    "Response": {
      "Monday": 337,
      "Tuesday": 360,
      "Wednesday": 363,
      "Thursday": 413,
      "Friday": 356,
      "Saturday": 272,
      "Sunday": 343
    },
  }
]

export const SlotPopularityConfig = {
  showTitle: true,
  title: "Slot Popularity (Show rate)",
  valueKey: "Response",
  timeSlotKey: "Time Split",
  chartHeight: 300,
  label: "Response rate on"
};

export const ReminderImpactChartData = [
  {
    name: "With Reminder",
    count: 93,
  },
  {
    name: "Without Reminder",
    count: 76,
  }, ,
]

export const ReminderImpactChartConfig = {
  showTitle: true,
  title: "Reminder Impact",
  valueKey: "count",
  labelKey: "name",
  label: "Shows",
  colors: ["#6E78D9", "#649EF5"],
};

export const HoursSavedData = {
  title: "Hours Saved",
  value: "1,240 hrs",
  color: "#1A202C",
  diff: "25% from last month",
  diffValue: 25,
  showDiffIcon: true,
}

export const RescheduleRateData = {
  title: "Reschedule Rate",
  value: "4.8%",
  color: "#1A202C",
  diff: "25% from last month",
  diffValue: 25,
  showDiffIcon: true,
}

export const NoShowRateData = {
  title: "No-show Rate",
  value: "8%",
  color: "#1A202C",
  diff: "25% from last month",
  diffValue: 25,
  showDiffIcon: true,
}

export const CancelRateData = {
  title: "Cancel Rate",
  value: "3%",
  color: "#1A202C",
  diff: "25% from last month",
  diffValue: 25,
  showDiffIcon: true,
}

export const BreadownByTableData = {
  title: "Breakdown by",
  columns: [
    {
      key: "Facility",
      type: "textBold",
    },
    {
      key: "Hospitals",
      type: "number",
    },
    {
      key: "Jobs Active (Total)",
      type: "text",
    },
    {
      key: "Progress",
      type: "progressBar",
    },
    {
      key: "Status",
      type: "chip",
    },
    {
      key: "Applications",
      type: "number",
    },
    {
      key: "Avg time to hire",
      type: "text",
    },
    {
      key: "Critical roles",
      type: "textWithTooltip",
    },
  ],
  rows: [
    [
      "TX Nursing Summit",
      76,
      "567 (892)",
      "64%",
      "Behind",
      1247,
      "42 Days",
      "ICU RNs, OR Techs...",
    ],
    [
      "FL Health Fair",
      51,
      "589 (734)",
      "80%",
      "On-Track",
      967,
      "38 Days",
      "ER Nurses",
    ],
    [
      "Gulf Coast RN",
      32,
      "423 (567)",
      "75%",
      "Critical",
      834,
      "51 Days",
      "ICU RNs, Med/Surg...",
    ],
    [
      "NC Health Unite",
      23,
      "334 (445)",
      "75%",
      "Critical",
      789,
      "47 Days",
      "Imaging Techs, RNs...",
    ],
    [
      "TN Valley Fair",
      18,
      "298 (398)",
      "75%",
      "Critical",
      876,
      "44 Days",
      "Pharmacy Techs, Imagin Techs, ICU RNs, MED/Surg RNs",
    ],
  ],
};