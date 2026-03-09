export const ActiveInJourneyData = {
  title: "Active in Journey",
  value: "7,840",
  color: "#1A202C",
  diff: "14% from last month",
  diffValue: 14,
  showDiffIcon: true,
}

export const FullJourneyHiresData = {
  title: "Full Journey Hires",
  value: 218,
  color: "#1A202C",
  diff: "28% from last month",
  diffValue: 28,
  showDiffIcon: true,
}

export const AvgTimeToHireData = {
  title: "Average E2E Time to Hire",
  value: "31 days",
  color: "#1A202C",
  diff: "17% faster than last month",
  diffValue: 17,
  showDiffIcon: true,
}

export const AITimeSavedData = {
  title: "AI Time Saved",
  value: "2,870 hours",
  color: "#1A202C",
  diff: "21% from last month",
  diffValue: 21,
  showDiffIcon: true,
}


export const InterviewTimeSavedData = {
  title: "Interview Time Saved",
  value: "2,870 hours",
  color: "#1A202C",
  diff: "18% from last month",
  diffValue: 18,
  showDiffIcon: true,
}

export const SchedulingTimeSavedData = {
  title: "Scheduling Saved",
  value: "1,480 hours",
  color: "#1A202C",
  diff: "16% from last month",
  diffValue: 16,
  showDiffIcon: true,
}

export const BotConversationsData = {
  title: "Bot Conversations",
  value: "24,320",
  color: "#1A202C",
  diff: "9% from last month",
  diffValue: 9,
  showDiffIcon: true,
}

export const TotalSavingsData = {
  title: "Total AI Savings",
  value: "$168,400",
  color: "#1A202C",
  diff: "23% from last month",
  diffValue: 23,
  showDiffIcon: true,
}

export const BiggestLeakConfig = {
  showTitle: true,
  title: "Biggest Leak",
  heroText: "44% drop at Screen → Interview",
  color: "rgb(239, 68, 68)",
  subTitle: "Candidates contacted within 24 hrs of screening are 3.2x more likely to complete the AI interview. Current gap: 2.8 days. Closing it to under 1 day could recover ~210 candidates/month.",
};

export const FullAIValueConfig = {
  showTitle: true,
  title: "Full AI Value",
  color: "rgb(34, 197, 94)",
  heroText: "$4,120 saved per hire",
  subTitle: "Full AI journey: 4.5% hire rate at $820/hire. Without AI: 1.1% at $4,940. For 412 monthly hires, the connected flow saves $1.70M/month."
};

export const SpeedAdvantageConfig = {
  showTitle: true,
  title: "Speed Advantage",
  color: "rgb(67, 97, 238)",
  heroText: "76% faster",
  subTitle: "Post-apply to scheduled: 3.4 days with AI vs. 14.2 days manual. Speed advantage is strongest for RN roles (2.6 days AI vs. 17.1 days manual).",
};

export const HiringFunnelData = [
  // {
  //   Metric: "Sources",
  //   SortBy: 0,
  //   Values: 22450,
  //   "Conversion from previous state": null,
  //   "Drop from previous state": null,
  // },
  {
    Metric: "Applied",
    SortBy: 1,
    Values: 10380,
    "Conversion from previous state": "46.2%",
    "Drop from previous state": "53.8%",
  },
  {
    Metric: "Screened",
    SortBy: 2,
    Values: 6228,
    "Conversion from previous state": "60.0%",
    "Drop from previous state": "40.0%",
  },
  {
    Metric: "Interviewed",
    SortBy: 3,
    Values: 3488,
    "Conversion from previous state": "56.0%",
    "Drop from previous state": "44.0%",
  },
  {
    Metric: "Scheduled",
    SortBy: 4,
    Values: 2407,
    "Conversion from previous state": "69.0%",
    "Drop from previous state": "31.0%",
  },
  {
    Metric: "Showed",
    SortBy: 5,
    Values: 2046,
    "Conversion from previous state": "85.0%",
    "Drop from previous state": "15.0%",
  },
  {
    Metric: "Hired",
    SortBy: 6,
    Values: 412,
    "Conversion from previous state": "20.1%",
    "Drop from previous state": "79.9%",
  },
];

export const HiringFunnelConfig = {
  showTitle: true,
  title: "Conversational recruiting funnel",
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
    title: "Source → Apply",
    drop: 54,
  },
  {
    title: "Apply → Screen",
    drop: 40,
  },
  {
    title: "Screen → Interview",
    drop: 44,
  },
  {
    title: "Interview → Schedule",
    drop: 31,
  },
  {
    title: "Schedule → Show",
    drop: 15,
  },
  {
    title: "Show → Hire",
    drop: 80,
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
    value: 3.4,
  },
  {
    title: "Manual",
    value: 14.2,
  },
];

export const AIvsManualConfig = {
  showTitle: true,
  title: "AI vs. Manual (Post-Apply → Scheduled)",
  labelKey: "title",
  valueKey: "value",
  label: "Days",
  text: "76% faster with AI",
  textColor: "#22c55e",
};

export const TimeInStageData = [
  {
    title: "Source → Apply",
    days: 1.0,
  },
  {
    title: "Apply → Screen",
    days: 0.4,
  },
  {
    title: "Screen → Interview",
    days: 2.8,
  },
  {
    title: "Interview → Schedule",
    days: 1.6,
  },
  {
    title: "Schedule → Show",
    days: 2.2,
  },
  {
    title: "Show → Hire",
    days: 23.0,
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
  filters: [
    {
      key: "All sources",
      title: "All sources",
    },
    {
      key: "Referrals",
      title: "Referrals",
    },
    {
      key: "LinkedIn",
      title: "LinkedIn",
    },
    {
      key: "Indeed",
      title: "Indeed",
    },
  ],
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
  ],
  rows: [
    ["Referrals", "16 days", "9.4%", "$180", "$32", 1620, 278, 218],
    ["Career Site", "28 days", "4.2%", "$340", "$27", 1340, 214, 167],
    ["Campaigns", "25 days", "5.1%", "$312", "$29", 1180, 198, 148],
    ["LinkedIn", "34 days", "2.8%", "$450", "$31", 1420, 242, 184],
    ["Indeed", "38 days", "1.7%", "$490", "$35", 980, 168, 124],
  ],
}

export const BreadownByTableData = {
  title: "Breakdown",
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
      "Texas Division",
      16,
      "218 (310)",
      "70%",
      "On-Track",
      2340,
      "34 Days",
      "ICU RNs, OR Techs, ER Nurses",
    ],
    [
      "Florida Division",
      12,
      "164 (230)",
      "71%",
      "On-Track",
      1780,
      "38 Days",
      "ER Nurses, Surgical Techs",
    ],
    [
      "Gulf Coast",
      8,
      "98 (160)",
      "61%",
      "Behind",
      920,
      "46 Days",
      "ICU RNs, Med/Surg RNs",
    ],
    [
      "Oklahoma",
      6,
      "52 (120)",
      "43%",
      "Critical",
      580,
      "54 Days",
      "Imaging Techs, RNs",
    ],
    [
      "Tennessee",
      5,
      "42 (90)",
      "47%",
      "Critical",
      470,
      "51 Days",
      "Pharmacy Techs, ICU RNs",
    ],
  ],
};
