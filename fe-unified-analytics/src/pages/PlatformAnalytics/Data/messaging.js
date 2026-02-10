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

export const HandoffResponseTimeData = [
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

export const HandoffResponseTimeConfig = {
  showTitle: true,
  showSubtitle: true,
  width: "200px",
  title: "Handoff Response Time",
  subTitle: "Candidates waiting >2hrs after recruiter handoff are 3x more likely to go unresponsive. 4 recruiters avg >8hr response time.",
  // subTitleHeading: "5 of 14 Divisions Below Q3 Hiring Target",
  colors: ["#3f51b5", "#2196f3"],
  valueKeys: ["Target", "Current"],
  columnKey: "Division",
  orientation: "horizontal",
};

export const OptimalSendTimeData = [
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

export const OptimalSendTimeConfig = {
  showTitle: true,
  showSubtitle: true,
  title: "Optimal Send Time",
  subTitleHeading: "Optimization Insights",
  colors: ["#6E78D9"],
  // subTitle: `
  //   <span style="color: #388E3C; font-weight: 600; font-size: 14px;">Indeed Events deliver 31% lower CPA than LinkedIn</span> 
  //   across Nursing campaigns. Texas ($156 cost-per-hire) vs 
  //   North Carolina ($378). 
  //   Reallocate $147K LinkedIn→Indeed for <span style="color: #388E3C; font-weight: 600; font-size: 14px;">234 additional hires quarterly</span>.
  // `,
  subTitle: "Night-shift nurses respond 2.8x more to messages sent 6-7 AM. 68% of RN messages sent at 10 AM — shifting could add ~40 responses/week.",
  valueKey: "Cost",
  seriesName: "Cost per Hire (Lower the better)",
  columnKey: "Division",
  orientation: "horizontal",
};

export const InactiveRecruitersData = [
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

export const InactiveRecruitersConfig = {
  showTitle: true,
  showSubtitle: true,
  title: "Inactive Recruiters",
  subTitleHeading: "Optimization Insights",
  colors: ["#6E78D9"],
  // subTitle: `
  //   <span style="color: #388E3C; font-weight: 600; font-size: 14px;">Indeed Events deliver 31% lower CPA than LinkedIn</span> 
  //   across Nursing campaigns. Texas ($156 cost-per-hire) vs 
  //   North Carolina ($378). 
  //   Reallocate $147K LinkedIn→Indeed for <span style="color: #388E3C; font-weight: 600; font-size: 14px;">234 additional hires quarterly</span>.
  // `,
  subTitle: "4 recruiters inactive 14+ days. 127 candidates uncontacted — ~18 potential hires sitting idle.",
  valueKey: "Cost",
  seriesName: "Cost per Hire (Lower the better)",
  columnKey: "Division",
  orientation: "horizontal",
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
  optionSelection: true,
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
    Division: "Texas",
    Target: 892,
    Current: 567,
  },
  {
    Division: "Florida",
    Target: 734,
    Current: 589,
  },
  {
    Division: "Gulf Coast",
    Target: 567,
    Current: 423,
  },
  {
    Division: "North Carolina",
    Target: 445,
    Current: 334,
  },
  {
    Division: "Tennessee",
    Target: 398,
    Current: 298,
  },
];

export const ChannelPerformanceConfig = {
  showTitle: true,
  showSubtitle: true,
  width: "200px",
  title: "Channel Performance",
  subTitle:
    "Texas Division is 325 hires behind target, followed by Florida (145) and Gulf Coast (144), consider starting new campaigns and plan for events to fill this defecit.",
  subTitleHeading: "5 of 14 Divisions Below Q3 Hiring Target",
  colors: ["#3f51b5", "#2196f3"],
  valueKeys: ["Target", "Current"],
  columnKey: "Division",
  orientation: "horizontal",
};

export const TemplatePerformanceData = [
  {
    title: "Interview Confirm + tips",
    value: 52,
  },
  {
    title: "Screening Invite",
    value: 38,
  },
  {
    title: "Schedule Reminder",
    value: 34,
  },
  {
    title: "Generic Reminder",
    value: 24,
  },
  {
    title: "Followup nudge",
    value: 21,
  },
]

export const TemplatePerformanceConfig = {
  showTitle: true,
  title: "Template Performance",
  valueKey: "value",
  labelKey: "title",
  label: "Response",
}

export const responseTimeHeatmapData = [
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

export const responseTimeHeatmapConfig = {
  showTitle: true,
  title: "Response Rate Heatmap",
  valueKey: "Response",
  timeSlotKey: "Time Split",
  chartHeight: 280,
  label: "Response rate on"
};

export const optOutRateData = [
  {
    Week: "W1",
    Value: 1.2,
  },
  {
    Week: "W2",
    Value: 1.5,
  },
  {
    Week: "W3",
    Value: 1.3,
  },
  {
    Week: "W4",
    Value: 1.4,
  },
];
export const optOutRateConfig = {
  showTitle: true,
  title: "Opt-out Rate",
  colors: ["#388E3C"],
  valueKey: "Value",
  columnKey: "Week",
  label: "Opt-out Rate",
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