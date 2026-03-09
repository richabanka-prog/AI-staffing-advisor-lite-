export const MessagesSentData = {
  title: "Messages Sent",
  value: "34,280",
  color: "#1A202C",
  diff: "15% from last month",
  diffValue: 15,
  showDiffIcon: true,
}

export const CandidatesReachedData = {
  title: "Candidates Reached",
  value: "14,720",
  color: "#1A202C",
  diff: "9% from last month",
  diffValue: 9,
  showDiffIcon: true,
}

export const RecruiterAdoptionData = {
  title: "Recruiter Adoption",
  value: "16/21",
  color: "#1A202C",
  diff: "76% active",
  diffValue: 8,
  showDiffIcon: true,
}

export const BotResolutionData = {
  title: "Bot Resolution",
  value: "71%",
  color: "#1A202C",
  diff: "4% from last month",
  diffValue: 4,
  showDiffIcon: true,
}

export const DeliveryRateData = {
  title: "Delivery Rate",
  value: "93.8%",
  color: "#1A202C",
  diff: "1.2% from last month",
  diffValue: 1.2,
  showDiffIcon: true,
  progressColor: "rgb(34, 197, 94)",
  progress: 93.8
}

export const ReadRateData = {
  title: "Read Rate",
  value: "54.7%",
  color: "#1A202C",
  diff: "6.3% from last month",
  diffValue: 6.3,
  progressColor: "rgb(67, 97, 238)",
  progress: 54.7
}

export const ResponseRateData = {
  title: "Response Rate",
  value: "28.1%",
  color: "#1A202C",
  diff: "3.8% from last month",
  diffValue: 3.8,
  showDiffIcon: true,
  progressColor: "rgb(67, 97, 238)",
  progress: 28.1
}

export const OptOutRateData = {
  title: "Opt Out Rate",
  value: "0.6%",
  color: "#1A202C",
  diff: "0.2% from last month",
  diffValue: -0.2,
  showDiffIcon: true,
  progressColor: "rgb(67, 97, 238)",
  progress: 0.6
}

export const HandoffResponseTimeConfig = {
  showTitle: true,
  title: "Handoff Response Risk",
  heroText: "3.4x drop-off after 2 hrs",
  color: "rgb(239, 68, 68)",
  subTitle: "Candidates waiting 2+ hours post-handoff are 3.4x more likely to disengage. Five recruiters currently average over 6 hours — targeted coaching could recover ~35 candidates weekly.",
};

export const OptimalSendTimeConfig = {
  showTitle: true,
  title: "Send Time Optimization",
  color: "rgb(67, 97, 238)",
  heroText: "+52 responses/week",
  subTitle: "Night-shift RNs respond 3.1x more to messages sent at 6–7 AM. Currently 72% of outreach goes out at 10 AM — adjusting send windows could yield 52 additional weekly responses.",
};

export const InactiveRecruitersConfig = {
  showTitle: true,
  title: "Inactive Recruiters",
  heroText: "143 candidates uncontacted",
  color: "rgb(239, 68, 68)",
  subTitle: "5 recruiters have sent zero messages in 14+ days. Their combined pipeline holds 143 candidates — an estimated 21 hires sitting idle.",
};

export const HiringFunnelData = [
  {
    Metric: "Sent",
    SortBy: 0,
    Values: 34280,
    "Conversion from previous state": null,
    "Drop from previous state": null,
  },
  {
    Metric: "Delivered",
    SortBy: 1,
    Values: 32185,
    "Conversion from previous state": "93.9%",
    "Drop from previous state": "6.1%",
  },
  {
    Metric: "Opened",
    SortBy: 2,
    Values: 17602,
    "Conversion from previous state": "54.7%",
    "Drop from previous state": "45.3%",
  },
  {
    Metric: "Responded",
    SortBy: 3,
    Values: 9042,
    "Conversion from previous state": "51.4%",
    "Drop from previous state": "48.6%",
  },
  {
    Metric: "Action Taken",
    SortBy: 4,
    Values: 6148,
    "Conversion from previous state": "68.0%",
    "Drop from previous state": "32.0%",
  },
];

export const HiringFunnelConfig = {
  showTitle: true,
  title: "Messaging funnel",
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
    count: 29,
  },
  {
    name: "Bot resolved",
    count: 71,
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
    drop: 34,
  },
  {
    title: "Salary/Benefits",
    drop: 26,
  },
  {
    title: "Unit Culture",
    drop: 23,
  },
  {
    title: "Other",
    drop: 17,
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
  stat: "3.8 hrs",
  statText: "after bot handoff",
  color: "rgb(245, 158, 11)",
  text: "Target : < 2 hrs",
  textColor: "red"
}

export const ChannelPerformanceData = [
  {
    Channel: "WhatsApp",
    Delivery: 11240,
    Read: 7180,
    Response: 4270,
  },
  {
    Channel: "SMS",
    Delivery: 14620,
    Read: 6540,
    Response: 3120,
  },
  {
    Channel: "Email",
    Delivery: 6325,
    Read: 3882,
    Response: 1652,
  }
];

export const ChannelPerformanceConfig = {
  showTitle: true,
  colors: ["#7681E8", "rgb(131,178,249)", "rgb(124,224,240)"],
  labelKey: "Channel",
  valueKeys: ["Delivery", "Read", "Response"],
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
      "5,180",
      "97%",
      "71%",
      "54%",
      "38%",
      "0.1%",
    ],
    [
      "Screening Invite",
      "8,420",
      "95%",
      "58%",
      "36%",
      "26%",
      "0.4%",
    ],
    [
      "Schedule Reminder",
      "3,760",
      "96%",
      "64%",
      "41%",
      "44%",
      "0.2%",
    ],
    [
      "Status Update",
      "6,840",
      "94%",
      "46%",
      "22%",
      "13%",
      "0.7%",
    ],
    [
      "Follow-up Nudge",
      "2,930",
      "93%",
      "42%",
      "19%",
      "11%",
      "1.2%",
    ],
    [
      "Offer Letter Prep",
      "1,420",
      "98%",
      "82%",
      "68%",
      "52%",
      "0.0%",
    ],
  ],
};

export const KnowledgeBaseCoverageConfig = {
  showTitle: true,
  title: "Knowledge base coverage analysis",
  infoText: "% of candidate questions answered by the knowledge base during messaging conversations.",
  tooltipStyle: {
    backgroundColor: "#FFF",
    arrowColor: "#FFF",
    color: "#718096",
    position: "bottom"
  },
  viewMore: true,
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
    "Questions uncovered": 18,
    "Questions covered": 24,
    "Questions uncovered percent": 0.428571,
    "Questions covered percent": 0.571429
  },
  {
    "Event Date": "2026-01-02",
    "Questions uncovered": 15,
    "Questions covered": 27,
    "Questions uncovered percent": 0.357143,
    "Questions covered percent": 0.642857
  },
  {
    "Event Date": "2026-01-03",
    "Questions uncovered": 13,
    "Questions covered": 21,
    "Questions uncovered percent": 0.382353,
    "Questions covered percent": 0.617647
  },
  {
    "Event Date": "2026-01-04",
    "Questions uncovered": 16,
    "Questions covered": 34,
    "Questions uncovered percent": 0.32,
    "Questions covered percent": 0.68
  },
  {
    "Event Date": "2026-01-05",
    "Questions uncovered": 11,
    "Questions covered": 22,
    "Questions uncovered percent": 0.333333,
    "Questions covered percent": 0.666667
  },
  {
    "Event Date": "2026-01-06",
    "Questions uncovered": 24,
    "Questions covered": 52,
    "Questions uncovered percent": 0.315789,
    "Questions covered percent": 0.684211
  },
  {
    "Event Date": "2026-01-07",
    "Questions uncovered": 17,
    "Questions covered": 44,
    "Questions uncovered percent": 0.278689,
    "Questions covered percent": 0.721311
  },
  {
    "Event Date": "2026-01-08",
    "Questions uncovered": 22,
    "Questions covered": 51,
    "Questions uncovered percent": 0.30137,
    "Questions covered percent": 0.69863
  },
  {
    "Event Date": "2026-01-09",
    "Questions uncovered": 14,
    "Questions covered": 39,
    "Questions uncovered percent": 0.264151,
    "Questions covered percent": 0.735849
  },
  {
    "Event Date": "2026-01-10",
    "Questions uncovered": 19,
    "Questions covered": 54,
    "Questions uncovered percent": 0.260274,
    "Questions covered percent": 0.739726
  },
  {
    "Event Date": "2026-01-11",
    "Questions uncovered": 9,
    "Questions covered": 26,
    "Questions uncovered percent": 0.257143,
    "Questions covered percent": 0.742857
  },
  {
    "Event Date": "2026-01-12",
    "Questions uncovered": 13,
    "Questions covered": 38,
    "Questions uncovered percent": 0.254902,
    "Questions covered percent": 0.745098
  },
  {
    "Event Date": "2026-01-13",
    "Questions uncovered": 20,
    "Questions covered": 58,
    "Questions uncovered percent": 0.25641,
    "Questions covered percent": 0.74359
  },
  {
    "Event Date": "2026-01-14",
    "Questions uncovered": 12,
    "Questions covered": 41,
    "Questions uncovered percent": 0.226415,
    "Questions covered percent": 0.773585
  },
  {
    "Event Date": "2026-01-15",
    "Questions uncovered": 10,
    "Questions covered": 35,
    "Questions uncovered percent": 0.222222,
    "Questions covered percent": 0.777778
  },
  {
    "Event Date": "2026-01-16",
    "Questions uncovered": 15,
    "Questions covered": 50,
    "Questions uncovered percent": 0.230769,
    "Questions covered percent": 0.769231
  },
  {
    "Event Date": "2026-01-17",
    "Questions uncovered": 8,
    "Questions covered": 28,
    "Questions uncovered percent": 0.222222,
    "Questions covered percent": 0.777778
  },
  {
    "Event Date": "2026-01-18",
    "Questions uncovered": 11,
    "Questions covered": 42,
    "Questions uncovered percent": 0.207547,
    "Questions covered percent": 0.792453
  },
  {
    "Event Date": "2026-01-19",
    "Questions uncovered": 14,
    "Questions covered": 46,
    "Questions uncovered percent": 0.233333,
    "Questions covered percent": 0.766667
  },
  {
    "Event Date": "2026-01-20",
    "Questions uncovered": 10,
    "Questions covered": 44,
    "Questions uncovered percent": 0.185185,
    "Questions covered percent": 0.814815
  },
  {
    "Event Date": "2026-01-21",
    "Questions uncovered": 8,
    "Questions covered": 32,
    "Questions uncovered percent": 0.2,
    "Questions covered percent": 0.8
  },
  {
    "Event Date": "2026-01-22",
    "Questions uncovered": 12,
    "Questions covered": 47,
    "Questions uncovered percent": 0.203390,
    "Questions covered percent": 0.796610
  },
  {
    "Event Date": "2026-01-23",
    "Questions uncovered": 15,
    "Questions covered": 56,
    "Questions uncovered percent": 0.211268,
    "Questions covered percent": 0.788732
  },
  {
    "Event Date": "2026-01-24",
    "Questions uncovered": 9,
    "Questions covered": 42,
    "Questions uncovered percent": 0.176471,
    "Questions covered percent": 0.823529
  },
  {
    "Event Date": "2026-01-25",
    "Questions uncovered": 6,
    "Questions covered": 28,
    "Questions uncovered percent": 0.176471,
    "Questions covered percent": 0.823529
  },
  {
    "Event Date": "2026-01-26",
    "Questions uncovered": 16,
    "Questions covered": 62,
    "Questions uncovered percent": 0.205128,
    "Questions covered percent": 0.794872
  },
  {
    "Event Date": "2026-01-27",
    "Questions uncovered": 11,
    "Questions covered": 48,
    "Questions uncovered percent": 0.186441,
    "Questions covered percent": 0.813559
  },
  {
    "Event Date": "2026-01-28",
    "Questions uncovered": 9,
    "Questions covered": 41,
    "Questions uncovered percent": 0.18,
    "Questions covered percent": 0.82
  },
  {
    "Event Date": "2026-01-29",
    "Questions uncovered": 12,
    "Questions covered": 52,
    "Questions uncovered percent": 0.1875,
    "Questions covered percent": 0.8125
  },
  {
    "Event Date": "2026-01-30",
    "Questions uncovered": 7,
    "Questions covered": 36,
    "Questions uncovered percent": 0.162791,
    "Questions covered percent": 0.837209
  },
  {
    "Event Date": "2026-01-31",
    "Questions uncovered": 10,
    "Questions covered": 48,
    "Questions uncovered percent": 0.172414,
    "Questions covered percent": 0.827586
  }
]

export const ResponseTimeHeatmapData = [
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
      "Monday": 387,
      "Tuesday": 412,
      "Wednesday": 398,
      "Thursday": 425,
      "Friday": 378,
      "Saturday": 234,
      "Sunday": 198
    },
  },
  {
    "Time Split": "09:00 - 12:00",
    "Currency": "₹",
    "Response": {
      "Monday": 456,
      "Tuesday": 489,
      "Wednesday": 478,
      "Thursday": 512,
      "Friday": 467,
      "Saturday": 289,
      "Sunday": 245
    },
  },
  {
    "Time Split": "12:00 - 15:00",
    "Currency": "₹",
    "Response": {
      "Monday": 523,
      "Tuesday": 548,
      "Wednesday": 534,
      "Thursday": 567,
      "Friday": 512,
      "Saturday": 312,
      "Sunday": 278
    },
  },
  {
    "Time Split": "15:00 - 18:00",
    "Currency": "₹",
    "Response": {
      "Monday": 478,
      "Tuesday": 501,
      "Wednesday": 489,
      "Thursday": 524,
      "Friday": 498,
      "Saturday": 267,
      "Sunday": 234
    },
  },
  {
    "Time Split": "18:00 - 21:00",
    "Currency": "₹",
    "Response": {
      "Monday": 345,
      "Tuesday": 367,
      "Wednesday": 356,
      "Thursday": 389,
      "Friday": 412,
      "Saturday": 298,
      "Sunday": 276
    },
  },
  {
    "Time Split": "21:00 - 24:00",
    "Currency": "₹",
    "Response": {
      "Monday": 234,
      "Tuesday": 251,
      "Wednesday": 245,
      "Thursday": 278,
      "Friday": 298,
      "Saturday": 187,
      "Sunday": 156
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
      "3,120",
      "1.8 hrs",
      "94%",
      "On-Track",
      "1,840",
      "WhatsApp",
    ],
    [
      "Michael Chen",
      "2,540",
      "2.4 hrs",
      "87%",
      "On-Track",
      "1,520",
      "SMS",
    ],
    [
      "Jessica Williams",
      "2,180",
      "3.1 hrs",
      "79%",
      "On-Track",
      "1,290",
      "WhatsApp",
    ],
    [
      "David Kim",
      "1,340",
      "5.6 hrs",
      "52%",
      "Behind",
      "780",
      "SMS",
    ],
    [
      "Priya Sharma",
      "890",
      "7.2 hrs",
      "34%",
      "Behind",
      "420",
      "Email",
    ],
    [
      "Emily Rodriguez",
      "0",
      "-",
      "0%",
      "Critical",
      "0",
      "-",
    ],
  ],
};
