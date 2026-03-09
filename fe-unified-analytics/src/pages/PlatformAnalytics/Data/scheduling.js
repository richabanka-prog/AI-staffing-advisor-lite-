export const TotalScheduledData = {
  title: "Total Scheduled",
  value: "2,247",
  color: "#1A202C",
  diff: "22% from last month",
  diffValue: 22,
  showDiffIcon: true,
}

export const SelfServiceData = {
  title: "Self Service",
  value: "76%",
  color: "#1A202C",
  diff: "8% from last month",
  diffValue: 8,
  showDiffIcon: true,
}

export const ShowRateData = {
  title: "Show Rate",
  value: "86%",
  color: "#1A202C",
  diff: "4% from last month",
  diffValue: 4,
  showDiffIcon: true,
}

export const AvgTimeToBookData = {
  title: "Avg Time to Book",
  value: "4.3 hrs",
  color: "#1A202C",
  diff: "18% faster than last month",
  diffValue: 18,
  showDiffIcon: true,
}

export const HoursSavedData = {
  title: "Hours Saved",
  value: "1,480 hrs",
  color: "#1A202C",
  diff: "16% from last month",
  diffValue: 16,
  showDiffIcon: true,
}

export const RescheduleRateData = {
  title: "Reschedule Rate",
  value: "5.2%",
  color: "#1A202C",
  diff: "0.6% from last month",
  diffValue: -0.6,
  showDiffIcon: true,
}

export const NoShowRateData = {
  title: "No-show Rate",
  value: "6.8%",
  color: "#1A202C",
  diff: "1.4% from last month",
  diffValue: -1.4,
  showDiffIcon: true,
}

export const CancelRateData = {
  title: "Cancel Rate",
  value: "2.7%",
  color: "#1A202C",
  diff: "0.3% from last month",
  diffValue: -0.3,
  showDiffIcon: true,
}

export const ReminderImpactConfig = {
  showTitle: true,
  title: "Reminder Impact",
  heroText: "78% → 94% show rate",
  color: "rgb(34, 197, 94)",
  subTitle: "Automated WhatsApp reminders lifted show rates by 16 points at Dallas General. Scaling to all facilities could prevent ~95 no-shows/month, saving 70+ hiring manager hours.",
};

export const AdoptionGapConfig = {
  showTitle: true,
  title: "Adoption Gap",
  heroText: "3 facilities at 0%",
  color: "rgb(239, 68, 68)",
  subTitle: "Oklahoma City, Tulsa South, and Plano are still fully manual. Combined waste: 140 coordinator hours/month in scheduling back-and-forth.",
};

export const MondayMorningConfig = {
  showTitle: true,
  title: "Monday Mornings",
  color: "rgb(67, 97, 238)",
  heroText: "2.8x avg no-shows",
  subTitle: "Monday 7 AM slots carry 2.8x the average no-show rate. Consider removing early Monday availability or adding a same-day confirmation prompt."
};

export const HiringFunnelData = [
  {
    Metric: "Link Sent",
    SortBy: 0,
    Values: 3120,
    "Conversion from previous state": null,
    "Drop from previous state": null,
  },
  {
    Metric: "Opened",
    SortBy: 1,
    Values: 2808,
    "Conversion from previous state": "90.0%",
    "Drop from previous state": "10.0%",
  },
  {
    Metric: "Booked",
    SortBy: 2,
    Values: 2247,
    "Conversion from previous state": "80.0%",
    "Drop from previous state": "20.0%",
  },
  {
    Metric: "Reminded",
    SortBy: 3,
    Values: 2135,
    "Conversion from previous state": "95.0%",
    "Drop from previous state": "5.0%",
  },
  {
    Metric: "Showed Up",
    SortBy: 4,
    Values: 1897,
    "Conversion from previous state": "88.9%",
    "Drop from previous state": "11.1%",
  },
  {
    Metric: "Completed",
    SortBy: 5,
    Values: 1821,
    "Conversion from previous state": "96.0%",
    "Drop from previous state": "4.0%",
  },
];

export const HiringFunnelConfig = {
  showTitle: true,
  title: "Scheduling pipeline",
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
    Value: 38,
  },
  {
    Month: "Sep",
    Value: 45,
  },
  {
    Month: "Oct",
    Value: 54,
  },
  {
    Month: "Nov",
    Value: 61,
  },
  {
    Month: "Dec",
    Value: 69,
  },
  {
    Month: "Jan",
    Value: 76,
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
    Value: 81,
  },
  {
    Week: "W2",
    Value: 83,
  },
  {
    Week: "W3",
    Value: 85,
  },
  {
    Week: "W4",
    Value: 86,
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
    count: 84,
  },
  {
    name: "Cancelled",
    count: 3,
  },
  {
    name: "Rescheduled",
    count: 6,
  },
  {
    name: "No-show",
    count: 7,
  },
]

export const SchedulingOutcomesConfig = {
  showTitle: true,
  title: "Scheduling Outcomes",
  labelKey: "name",
  valueKey: "count",
  innerText: "Total",
  colors: ["#6E78D9", "#649EF5"],
  chartHeight: 280,
  chartWidth: 280,
}

export const SlotPopularityData = [
  {
    "Time Split": "00:00 - 03:00",
    "Currency": "₹",
    "Response": {
      "Monday": 142,
      "Tuesday": 138,
      "Wednesday": 151,
      "Thursday": 167,
      "Friday": 128,
      "Saturday": 89,
      "Sunday": 74
    },
  },
  {
    "Time Split": "03:00 - 06:00",
    "Currency": "₹",
    "Response": {
      "Monday": 198,
      "Tuesday": 212,
      "Wednesday": 205,
      "Thursday": 221,
      "Friday": 189,
      "Saturday": 112,
      "Sunday": 96
    },
  },
  {
    "Time Split": "06:00 - 09:00",
    "Currency": "₹",
    "Response": {
      "Monday": 68,
      "Tuesday": 78,
      "Wednesday": 82,
      "Thursday": 80,
      "Friday": 72,
      "Saturday": 0,
      "Sunday": 0
    },
  },
  {
    "Time Split": "09:00 - 12:00",
    "Currency": "₹",
    "Response": {
      "Monday": 89,
      "Tuesday": 92,
      "Wednesday": 94,
      "Thursday": 91,
      "Friday": 88,
      "Saturday": 0,
      "Sunday": 0
    },
  },
  {
    "Time Split": "12:00 - 15:00",
    "Currency": "₹",
    "Response": {
      "Monday": 91,
      "Tuesday": 93,
      "Wednesday": 95,
      "Thursday": 92,
      "Friday": 87,
      "Saturday": 0,
      "Sunday": 0
    },
  },
  {
    "Time Split": "15:00 - 18:00",
    "Currency": "₹",
    "Response": {
      "Monday": 86,
      "Tuesday": 90,
      "Wednesday": 92,
      "Thursday": 89,
      "Friday": 84,
      "Saturday": 0,
      "Sunday": 0
    },
  },
  {
    "Time Split": "18:00 - 21:00",
    "Currency": "₹",
    "Response": {
      "Monday": 74,
      "Tuesday": 82,
      "Wednesday": 85,
      "Thursday": 81,
      "Friday": 71,
      "Saturday": 0,
      "Sunday": 0
    },
  },
  {
    "Time Split": "21:00 - 24:00",
    "Currency": "₹",
    "Response": {
      "Monday": 89,
      "Tuesday": 92,
      "Wednesday": 94,
      "Thursday": 91,
      "Friday": 88,
      "Saturday": 0,
      "Sunday": 0
    },
  }
]

export const SlotPopularityConfig = {
  showTitle: true,
  title: "Slot Popularity (Show rate)",
  valueKey: "Response",
  timeSlotKey: "Time Split",
  chartHeight: 300,
  label: "Show rate on"
};

export const ReminderImpactChartData = [
  {
    name: "With Reminder",
    count: 94,
  },
  {
    name: "Without Reminder",
    count: 78,
  },
]

export const ReminderImpactChartConfig = {
  showTitle: true,
  title: "Reminder Impact",
  valueKey: "count",
  labelKey: "name",
  label: "Shows",
  colors: ["#6E78D9", "#649EF5"],
};

export const BreadownByTableData = {
  title: "Breakdown by",
  columns: [
    {
      key: "Facility",
      type: "textBold",
    },
    {
      key: "Scheduled",
      type: "number",
    },
    {
      key: "Self-Service Rate",
      type: "text",
    },
    {
      key: "Adoption",
      type: "progressBar",
    },
    {
      key: "Status",
      type: "chip",
    },
    {
      key: "Show Rate",
      type: "text",
    },
    {
      key: "Avg Time to Book",
      type: "text",
    },
    {
      key: "Top Issue",
      type: "textWithTooltip",
    },
  ],
  rows: [
    [
      "Dallas General",
      812,
      "82%",
      "89%",
      "On-Track",
      "92%",
      "3.4 hrs",
      "Monday early no-shows",
    ],
    [
      "Houston Medical Center",
      548,
      "74%",
      "81%",
      "On-Track",
      "88%",
      "4.1 hrs",
      "Rescheduling frequency",
    ],
    [
      "Oklahoma City",
      0,
      "0%",
      "0%",
      "Critical",
      "-",
      "Manual",
      "No adoption — fully manual",
    ],
    [
      "Tulsa South",
      0,
      "0%",
      "0%",
      "Critical",
      "-",
      "Manual",
      "No adoption — fully manual",
    ],
    [
      "Plano Center",
      0,
      "0%",
      "0%",
      "Critical",
      "-",
      "Manual",
      "No adoption — fully manual",
    ],
  ],
};
