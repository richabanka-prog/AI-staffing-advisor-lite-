export const ActiveInJourneyData = {
  title: "Active in Journey",
  value: "6,420",
  color: "#1A202C",
  diff: "25% from last month",
  diffValue: 25,
  showDiffIcon: true,
}

export const FullJourneyHiresData = {
  title: "Full Journey Hires",
  value: 187,
  color: "#1A202C",
  diff: "24% from last month",
  diffValue: 25,
  showDiffIcon: true,
}

export const AvgTimeToHireData = {
  title: "Average E2E Time to Hire",
  value: "34 days",
  color: "#1A202C",
  diff: "25% from last month",
  diffValue: 25,
  showDiffIcon: true,
}

export const AITimeSavedData = {
  title: "AI Time Saved",
  value: "2,340 hours",
  color: "#1A202C",
  diff: "25% from last month",
  diffValue: 25,
  showDiffIcon: true,
}

export const BiggestLeakData = [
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

export const BiggestLeakConfig = {
  showTitle: true,
  showSubtitle: true,
  title: "Biggest Leak",
  subTitle: "Screened → Interviewed: 46% drop. Candidates contacted within 24hrs are 3x more likely to complete AI interview. Current avg: 3.2 days.",
  // subTitleHeading: "5 of 14 Divisions Below Q3 Hiring Target",
  colors: ["#3f51b5", "#2196f3"],
  valueKeys: ["Target", "Current"],
  columnKey: "Division",
  orientation: "horizontal",
};

export const ConnectedValueData = [
  {
    Division: "Texas",
    Cost: 156,
  },
  {
    Division: "Florida",
    Cost: 189,
  },
  {
    Division: "Gulf Coast",
    Cost: 167,
  },
  {
    Division: "North Carolina",
    Cost: 378,
  },
  {
    Division: "Tennessee",
    Cost: 234,
  },
];

export const ConnectedValueConfig = {
  showTitle: true,
  showSubtitle: true,
  title: "Connected Value",
  subTitleHeading: "Optimization Insights",
  colors: ["#6E78D9"],
  subTitle: "Full AI journey: 4.1% hire rate, $890/hire. No AI: 1.3%, $4,700. Saves $3,810 per hire → $1.33M/month.",
  // subTitle: `
  //   <span style="color: #388E3C; font-weight: 600; font-size: 14px;">Indeed Events deliver 31% lower CPA than LinkedIn</span> 
  //   across Nursing campaigns. Texas ($156 cost-per-hire) vs 
  //   North Carolina ($378). 
  //   Reallocate $147K LinkedIn→Indeed for <span style="color: #388E3C; font-weight: 600; font-size: 14px;">234 additional hires quarterly</span>.
  // `,
  valueKey: "Cost",
  seriesName: "Cost per Hire (Lower the better)",
  columnKey: "Division",
  orientation: "horizontal",
};

export const SpeedGainData = [
  {
    Division: "Texas",
    Cost: 156,
  },
  {
    Division: "Florida",
    Cost: 189,
  },
  {
    Division: "Gulf Coast",
    Cost: 167,
  },
  {
    Division: "North Carolina",
    Cost: 378,
  },
  {
    Division: "Tennessee",
    Cost: 234,
  },
];

export const SpeedGainConfig = {
  showTitle: true,
  showSubtitle: true,
  title: "Speed Gain",
  subTitleHeading: "Optimization Insights",
  colors: ["#6E78D9"],
  subTitle: "Post-apply → scheduled: 3.8 days with AI vs. 14 days manual. 73% faster.",
  // subTitle: `
  //   <span style="color: #388E3C; font-weight: 600; font-size: 14px;">Indeed Events deliver 31% lower CPA than LinkedIn</span> 
  //   across Nursing campaigns. Texas ($156 cost-per-hire) vs 
  //   North Carolina ($378). 
  //   Reallocate $147K LinkedIn→Indeed for <span style="color: #388E3C; font-weight: 600; font-size: 14px;">234 additional hires quarterly</span>.
  // `,
  valueKey: "Cost",
  seriesName: "Cost per Hire (Lower the better)",
  columnKey: "Division",
  orientation: "horizontal",
};

export const HiringFunnelData = [
  {
    Metric: "Sources",
    SortBy: 0,
    Values: 18200,
    "Conversion from previous state": null,
    "Drop from previous state": null,
  },
  {
    Metric: "Applied",
    SortBy: 1,
    Values: 8400,
    "Conversion from previous state": "25.0%",
    "Drop from previous state": "54%",
  },
  {
    Metric: "Screened",
    SortBy: 2,
    Values: 5040,
    "Conversion from previous state": "58.4%",
    "Drop from previous state": "40%",
  },
  {
    Metric: "Interviewed",
    SortBy: 3,
    Values: 2710,
    "Conversion from previous state": "67.3%",
    "Drop from previous state": "46%",
  },
  {
    Metric: "Scheduled",
    SortBy: 4,
    Values: 1870,
    "Conversion from previous state": "20.0%",
    "Drop from previous state": "31%",
  },
  {
    Metric: "Showed",
    SortBy: 5,
    Values: 1580,
    "Conversion from previous state": "10.6%",
    "Drop from previous state": "15%",
  },
  {
    Metric: "Hired",
    SortBy: 6,
    Values: 350,
    "Conversion from previous state": "10.6%",
    "Drop from previous state": "78%",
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

export const StageDropOffAnalysisData = [
  {
    title: "Source -> Apply",
    drop: 54,
  },
  {
    title: "Apply -> Screen",
    drop: 40,
  },
  {
    title: "Screen -> Interview",
    drop: 46,
  },
  {
    title: "Interview -> Schedule",
    drop: 31,
  },
  {
    title: "Schedule -> Show",
    drop: 15,
  },
  {
    title: "Show -> Hire",
    drop: 78,
  },
]

export const StageDropOffAnalysisConfig = {
  showTitle: true,
  title: "Stage drop-off analysis",
  labelKey: "title",
  valueKey: "drop",
  label: "Drop",
};

export const AIvsManualData = [
  {
    title: "AI-Assisted",
    value: 3.8,
  },
  {
    title: "Manual",
    value: 14,
  },
];

export const AIvsManualConfig = {
  showTitle: true,
  title: "AI vs. Manual (Post-Apply → Scheduled)",
  labelKey: "title",
  valueKey: "value",
  label: "Days",
};

export const TimeInStageData = [
  {
    title: "Source -> Apply",
    days: 1.2,
  },
  {
    title: "Apply -> Screen",
    days: 3.2,
  },
  {
    title: "Screen -> Interview",
    days: 1.8,
  },
  {
    title: "Interview -> Schedule",
    days: 0.7,
  },
  {
    title: "Schedule -> Show",
    days: 0.5,
  },
  {
    title: "Show -> Hire",
    days: 5,
  },
]

export const TimeInStageConfig = {
  showTitle: true,
  title: "Time in Stage (days)",
  labelKey: "title",
  valueKey: "days",
  label: "Days"
};

export const SourceToHireJourneyData = {
  title: "Source to hire journey",
  columns: [
    {
      key: "Source",
      type: "textBold",
    },
    {
      key: "Avg E2E Time",
      type: "text",
    },
    {
      key: "Hire Rate",
      type: "number",
    },
    {
      key: "Cost/Hire",
      type: "text",
    },
    // {
    //   key: "Average cost (per source)",
    //   type: "currencyWithTooltip",
    //   tooltipText: "Facebook Ads $52<br>Indeed hiring Events $34<br>LinkedIn Ads $16"
    // },
    // {
    //   key: "Attended",
    //   type: "number",
    // },
    // {
    //   key: "Interviewed",
    //   type: "number",
    // },
    // {
    //   key: "Hired",
    //   type: "number",
    // },
  ],
  rows: [
    ["Referrals", "18 days", "8.2%", "$210", "$34", 1389, 234, 187],
    ["Career Site", "31 days", "3.8%", "$380", "$28", 1124, 189, 142],
    ["Campaigns", "28 days", "4.5%", "$340", "$31", 987, 167, 123],
    ["LinkedIn", "36 days", "3.1%", "$470", "$29", 1298, 223, 168],
    ["Indeed", "41 days", "1.9%", "$520", "$37", 892, 145, 108],
    // ["VA Health Expo", "/virginia-health", 1923, "Online", "$26", 1167, 198, 154],
    // ["TN Valley Fair", "/tennessee-health", 1634, "Hiring", "$33", 1023, 176, 132],
    // ["South Atlantic", "/south-atlantic-health", 2234, "Online", "$24", 1456, 267, 198],
    // ["Texas Regional Fair", "/texas-regional", 1198, "Mixer", "$42", 734, 123, 89],
    // ["Florida Coastal Event", "/florida-coastal", 987, "Mixer", "$38", 612, 98, 76],
  ],
};

export const InterviewTimeSavedData = {
  title: "Interview Time Saved",
  value: "2,340 hours",
  color: "#1A202C",
  diff: "15% from last month",
  diffValue: 25,
  showDiffIcon: true,
}

export const SchedulingTimeSavedData = {
  title: "Scheduling Saved",
  value: "1,240 hours",
  color: "#1A202C",
  diff: "10% from last month",
  diffValue: 25,
  showDiffIcon: true,
}

export const BotConversationsData = {
  title: "Bot Conversations",
  value: "21,073",
  color: "#1A202C",
  diff: "5% from last month",
  diffValue: 25,
  showDiffIcon: true,
}

export const TotalSavingsData = {
  title: "Total AI Savings",
  value: "$143,200",
  color: "#1A202C",
  diff: "25% from last month",
  diffValue: 25,
  showDiffIcon: true,
}

export const BreadownByTableData = {
  title: "Breakdown by",
  // filters: [
  //   {
  //     key: "Division",
  //     title: "Division",
  //   },
  //   {
  //     key: "Hospitals",
  //     title: "Hospitals",
  //   }
  // ],
  columns: [
    {
      key: "Division",
      type: "textBold",
    },
    {
      key: "Hospitals",
      type: "number",
    },
    {
      key: "Current (target)",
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
