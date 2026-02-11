export const MessagesSentData = {
  title: "Messages Sent",
  value: "28,450",
  color: "#1A202C",
  diff: "25% from last month",
  diffValue: 25,
  showDiffIcon: true,
}

export const CandidatesReachedData = {
  title: "Candidates Reached",
  value: "12,380",
  color: "#1A202C",
  diff: "25% from last month",
  diffValue: 25,
  showDiffIcon: true,
}

export const RecruiterAdoptionData = {
  title: "Recruiter Adoption",
  value: "14/18",
  color: "#1A202C",
  diff: "25% from last month",
  diffValue: 25,
  showDiffIcon: true,
}

export const BotResolutionData = {
  title: "Bot Resolution",
  value: "74%",
  color: "#1A202C",
  diff: "25% from last month",
  diffValue: 25,
  showDiffIcon: true,
}

export const DeliveryRateData = {
  title: "Delivery Rate",
  value: "94.2%",
  color: "#1A202C",
  diff: "25% from last month",
  diffValue: 25,
  showDiffIcon: true,
  progressColor: "rgb(34, 197, 94)",
  progress: 94.2
}

export const ReadRateData = {
  title: "Read Rate",
  value: "52.3%",
  color: "#1A202C",
  diff: "25% from last month",
  diffValue: 25,
  progressColor: "rgb(67, 97, 238)",
  progress: 52.3
}

export const ResponseRateData = {
  title: "Response Rate",
  value: "26.2%",
  color: "#1A202C",
  diff: "25% from last month",
  diffValue: 25,
  showDiffIcon: true,
  progressColor: "rgb(67, 97, 238)",
  progress: 26.2
}

export const OptOutRateData = {
  title: "Opt Out Rate",
  value: "0.8%",
  color: "#1A202C",
  diff: "25% from last month",
  diffValue: 25,
  showDiffIcon: true,
  progressColor: "rgb(67, 97, 238)",
  progress: 0.8
}

export const HandoffResponseTimeConfig = {
  showTitle: true,
  title: "Handoff Response Risk",
  heroText: "3x more likely to ghost",
  color: "rgb(239, 68, 68)",
  subTitle: "Candidates waiting over 2 hours after bot-to-recruiter handoff are 3x more likely to go unresponsive. 4 recruiters currently averaging over 8 hours — coaching recommended.",

};

export const OptimalSendTimeConfig = {
  showTitle: true,
  title: "Send Time Optimization",
  color: "rgb(67, 97, 238)",
  heroText: "+40 responses/week",
  subTitle: "Night-shift nurses respond 2.8x more to messages at 6-7 AM. Currently 68% of RN messages go out at 10 AM. Shifting send time could add ~40 weekly responses.",
};

export const InactiveRecruitersConfig = {
  showTitle: true,
  title: "Inactive Recruiters",
  heroText: "127 candidates idle",
  color: "rgb(239, 68, 68)",
  subTitle: "4 recruiters haven't sent messages in 14+ days. They own 127 uncontacted candidates — approximately 18 potential hires sitting in limbo.",
};

export const HiringFunnelData = [
  {
    Metric: "Sent",
    SortBy: 0,
    Values: 28450,
    "Conversion from previous state": null,
    "Drop from previous state": null,
  },
  {
    Metric: "Delivered",
    SortBy: 1,
    Values: 26200,
    "Conversion from previous state": "25.0%",
    "Drop from previous state": "8%",
  },
  {
    Metric: "Application start",
    SortBy: 2,
    Values: 18561,
    "Conversion from previous state": "58.4%",
    "Drop from previous state": "42%",
  },
  {
    Metric: "Opened",
    SortBy: 3,
    Values: 17030,
    "Conversion from previous state": "67.3%",
    "Drop from previous state": "36%",
  },
  {
    Metric: "Responded",
    SortBy: 4,
    Values: 7860,
    "Conversion from previous state": "20.0%",
    "Drop from previous state": "54%",
  },
  {
    Metric: "Action Taken",
    SortBy: 5,
    Values: 5240,
    "Conversion from previous state": "10.6%",
    "Drop from previous state": "33%",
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

export const ConversationHandlingData = [
  {
    name: "Recruiter handoff",
    count: 30,
  },
  {
    name: "Bot resolved",
    count: 70,
  },
]

export const ConversationHandlingConfig = {
  showTitle: true,
  title: "Conversation Handling",
  labelKey: "name",
  valueKey: "count",
  innerText: "Total conversations",
  colors: ["#6E78D9", "#649EF5"],
}

export const TopHandoffReasonsData = [
  {
    title: "Scheduling Qs",
    drop: 31,
  },
  {
    title: "Salary/Benefits",
    drop: 28,
  },
  {
    title: "Unit Culture",
    drop: 22,
  },
  {
    title: "Other",
    drop: 19,
  },
]

export const TopHandoffReasonsConfig = {
  showTitle: true,
  title: "Top Handoff Reasons",
  valueKey: "drop",
  labelKey: "title",
  label: "PCT",
}

export const AverageResponseAfterHandoffData = {
  title: "Avg Response after Handoff",
  stat: "4.2hrs",
  statText: "after bot handoff",
  color: "rgb(245, 158, 11)",
  text: "Target : < 2hrs",
  textColor: "red"
}

export const ChannelPerformanceData = [
  {
    Channel: "WhatsApp",
    Deliery: 892,
    Read: 567,
    Response: 456,
  },
  {
    Channel: "SMS",
    Deliery: 1243,
    Read: 987,
    Response: 789,
  },
  {
    Channel: "Email",
    Deliery: 1023,
    Read: 789,
    Response: 678,
  }
];

export const ChannelPerformanceConfig = {
  showTitle: true,
  colors: ["#7681E8", "rgb(131,178,249)", "rgb(124,224,240)"],
  labelKey: "Channel",
  valueKeys: ["Deliery", "Read", "Response"],
};

export const TemplatePerformanceData = {
  title: "Template Breakdown",
  columns: [
    {
      key: "Template",
      type: "textBold",
    },
    {
      key: "Sent",
      type: "text",
    },
    {
      key: "Delivery",
      type: "text",
    },
    {
      key: "Read",
      type: "text",
    },
    {
      key: "Response",
      type: "text",
    },
    {
      key: "Click",
      type: "text",
    },
    {
      key: "Opt-out",
      type: "text",
    },
  ],
  rows: [
    [
      "Interview Confirm + Tips",
      "4,200",
      "96%",
      "68%",
      "52%",
      "34%",
      "0.2%",
    ],
    [
      "Screening Invite",
      "6,800",
      "94%",
      "55%",
      "38%",
      "29%",
      "0.5%",
    ],
    [
      "Schedule Reminder",
      "3,100",
      "95%",
      "62%",
      "34%",
      "41%",
      "0.5%",
    ],
    [
      "Status Update",
      "5,400",
      "93%",
      "48%",
      "24%",
      "15%",
      "0.9%",
    ],
    [
      "Follow-up Nudge",
      "2,100",
      "96%",
      "68%",
      "52%",
      "34%",
      "0.2%",
    ],
  ],
};

export const KnowledgeBaseCoverageConfig = {
  showTitle: true,
  title: "Knowledge base coverage analysis",
  infoText: "% of candidate questions answered by the knowledge base during interviews.",
  tooltipStyle: {
    backgroundColor: "#FFF",
    arrowColor: "#FFF",
    color: "#718096",
    position: "bottom"
  },
  viewMore: true,
  // widgetId: WIDGET_IDENTIFIER,
  pieChartConfig: {
    colors: ["#92C47D", "#F4A582"],
    showTitle: false,
    totalLabel: "Total questions",
    innerSize: "70%",
    value1Key: "Questions covered",
    value1PercentageKey: "Questions covered percent",
    value2Key: "Questions uncovered",
    value2PercentageKey: "Questions uncovered percent",
  },

  lineChartConfig: {
    showTitle: true,
    title: "Uncovered questions over time",
    xAxisKey: "Event Date",
    yAxisKey: "Questions uncovered percent",
    yAxisType: "percentage",
    color: "#6E78D9",
    strokeWidth: 2,
    showTotalStat: false,
    showBottomStats: false,
    yAxisSuffix: "%",
    chartHeight: 120,
  }
}

export const KnowledgeBaseCoverageData = [
  {
    "Event Date": "2026-01-01",
    "Questions uncovered": 10,
    "Questions covered": 5,
    "Questions uncovered percent": 0.666667,
    "Questions covered percent": 0.333333
  },
  {
    "Event Date": "2026-01-02",
    "Questions uncovered": 11,
    "Questions covered": 12,
    "Questions uncovered percent": 0.478261,
    "Questions covered percent": 0.521739
  },
  {
    "Event Date": "2026-01-03",
    "Questions uncovered": 8,
    "Questions covered": 7,
    "Questions uncovered percent": 0.533333,
    "Questions covered percent": 0.466667
  },
  {
    "Event Date": "2026-01-04",
    "Questions uncovered": 10,
    "Questions covered": 14,
    "Questions uncovered percent": 0.416667,
    "Questions covered percent": 0.583333
  },
  {
    "Event Date": "2026-01-05",
    "Questions uncovered": 11,
    "Questions covered": 10,
    "Questions uncovered percent": 0.52381,
    "Questions covered percent": 0.47619
  },
  {
    "Event Date": "2026-01-06",
    "Questions uncovered": 24,
    "Questions covered": 30,
    "Questions uncovered percent": 0.444444,
    "Questions covered percent": 0.555556
  },
  {
    "Event Date": "2026-01-07",
    "Questions uncovered": 13,
    "Questions covered": 28,
    "Questions uncovered percent": 0.317073,
    "Questions covered percent": 0.682927
  },
  {
    "Event Date": "2026-01-08",
    "Questions uncovered": 26,
    "Questions covered": 37,
    "Questions uncovered percent": 0.412698,
    "Questions covered percent": 0.587302
  },
  {
    "Event Date": "2026-01-09",
    "Questions uncovered": 16,
    "Questions covered": 31,
    "Questions uncovered percent": 0.340426,
    "Questions covered percent": 0.659574
  },
  {
    "Event Date": "2026-01-10",
    "Questions uncovered": 18,
    "Questions covered": 48,
    "Questions uncovered percent": 0.272727,
    "Questions covered percent": 0.727273
  },
  {
    "Event Date": "2026-01-11",
    "Questions uncovered": 8,
    "Questions covered": 17,
    "Questions uncovered percent": 0.32,
    "Questions covered percent": 0.68
  },
  {
    "Event Date": "2026-01-12",
    "Questions uncovered": 19,
    "Questions covered": 20,
    "Questions uncovered percent": 0.487179,
    "Questions covered percent": 0.512821
  },
  {
    "Event Date": "2026-01-13",
    "Questions uncovered": 6,
    "Questions covered": 18,
    "Questions uncovered percent": 0.25,
    "Questions covered percent": 0.75
  },
  {
    "Event Date": "2026-01-14",
    "Questions uncovered": 12,
    "Questions covered": 27,
    "Questions uncovered percent": 0.307692,
    "Questions covered percent": 0.692308
  },
  {
    "Event Date": "2026-01-15",
    "Questions uncovered": 10,
    "Questions covered": 16,
    "Questions uncovered percent": 0.384615,
    "Questions covered percent": 0.615385
  },
  {
    "Event Date": "2026-01-16",
    "Questions uncovered": 9,
    "Questions covered": 20,
    "Questions uncovered percent": 0.310345,
    "Questions covered percent": 0.689655
  },
  {
    "Event Date": "2026-01-17",
    "Questions uncovered": 7,
    "Questions covered": 4,
    "Questions uncovered percent": 0.636364,
    "Questions covered percent": 0.363636
  },
  {
    "Event Date": "2026-01-18",
    "Questions uncovered": 5,
    "Questions covered": 32,
    "Questions uncovered percent": 0.135135,
    "Questions covered percent": 0.864865
  },
  {
    "Event Date": "2026-01-19",
    "Questions uncovered": 10,
    "Questions covered": 19,
    "Questions uncovered percent": 0.344828,
    "Questions covered percent": 0.655172
  },
  {
    "Event Date": "2026-01-20",
    "Questions uncovered": 10,
    "Questions covered": 28,
    "Questions uncovered percent": 0.263158,
    "Questions covered percent": 0.736842
  },
  {
    "Event Date": "2026-01-21",
    "Questions uncovered": 9,
    "Questions covered": 15,
    "Questions uncovered percent": 0.375,
    "Questions covered percent": 0.625
  },
  {
    "Event Date": "2026-01-22",
    "Questions uncovered": 14,
    "Questions covered": 22,
    "Questions uncovered percent": 0.388889,
    "Questions covered percent": 0.611111
  },
  {
    "Event Date": "2026-01-23",
    "Questions uncovered": 18,
    "Questions covered": 24,
    "Questions uncovered percent": 0.428571,
    "Questions covered percent": 0.571429
  },
  {
    "Event Date": "2026-01-24",
    "Questions uncovered": 23,
    "Questions covered": 34,
    "Questions uncovered percent": 0.403509,
    "Questions covered percent": 0.596491
  },
  {
    "Event Date": "2026-01-25",
    "Questions uncovered": 7,
    "Questions covered": 20,
    "Questions uncovered percent": 0.259259,
    "Questions covered percent": 0.740741
  },
  {
    "Event Date": "2026-01-26",
    "Questions uncovered": 20,
    "Questions covered": 33,
    "Questions uncovered percent": 0.377358,
    "Questions covered percent": 0.622642
  },
  {
    "Event Date": "2026-01-27",
    "Questions uncovered": 21,
    "Questions covered": 25,
    "Questions uncovered percent": 0.456522,
    "Questions covered percent": 0.543478
  },
  {
    "Event Date": "2026-01-28",
    "Questions uncovered": 15,
    "Questions covered": 16,
    "Questions uncovered percent": 0.483871,
    "Questions covered percent": 0.516129
  },
  {
    "Event Date": "2026-01-29",
    "Questions uncovered": 13,
    "Questions covered": 22,
    "Questions uncovered percent": 0.371429,
    "Questions covered percent": 0.628571
  },
  {
    "Event Date": "2026-01-30",
    "Questions uncovered": 9,
    "Questions covered": 12,
    "Questions uncovered percent": 0.428571,
    "Questions covered percent": 0.571429
  },
  {
    "Event Date": "2026-01-31",
    "Questions uncovered": 12,
    "Questions covered": 5,
    "Questions uncovered percent": 0.705882,
    "Questions covered percent": 0.294118
  }
]

export const ResponseTimeHeatmapData = [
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

export const ResponseTimeHeatmapConfig = {
  showTitle: true,
  title: "Response Rate Heatmap",
  valueKey: "Response",
  timeSlotKey: "Time Split",
  chartHeight: 280,
  label: "Response rate on"
};

export const BreadownByTableData = {
  title: "Breakdown by",
  columns: [
    {
      key: "Recruiter",
      type: "textBold",
    },
    {
      key: "Messages Sent",
      type: "text",
    },
    {
      key: "Avg Response Time",
      type: "text",
    },
    {
      key: "Activity",
      type: "progressBar",
    },
    {
      key: "Status",
      type: "chip",
    },
    {
      key: "Candidates Reached",
      type: "text",
    },
    {
      key: "Top Channel",
      type: "text",
    },
  ],
  rows: [
    [
      "Sarah Martinez",
      "2,340",
      "2.1 hrs",
      "64%",
      "Behind",
      "12,380",
      "WhatsApp",
      "ICU RNs, OR Techs...",
    ],
    [
      "Michael Chen",
      "1,890",
      "3.2 hrs",
      "80%",
      "On-Track",
      "9,450",
      "SMS",
      "ER Nurses",
    ],
    [
      "Jessica Williams",
      "1,650",
      "4.8 hrs",
      "75%",
      "Critical",
      "8,120",
      "WhatsApp",
      "ICU RNs, Med/Surg...",
    ],
    [
      "David Kim",
      "420",
      "8.4 hrs",
      "75%",
      "Critical",
      "2,100",
      "Email",
      "Imaging Techs, RNs...",
    ],
    [
      "Emily Rodriguez",
      "0",
      "-",
      "0%",
      "Critical",
      "0",
      "-",
      "Pharmacy Techs, Imagin Techs, ICU RNs, MED/Surg RNs",
    ],
    [
      "James Wilson",
      "0",
      "-",
      "0%",
      "Critical",
      "0",
      "-",
      "Imaging Techs, RNs...",
    ],
  ],
};


