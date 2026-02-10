export const ActiveCampaignsData = {
  title: "Active Campaigns",
  value: "14",
  color: "#1A202C",
  diff: "25% from last month",
  diffValue: 25,
  showDiffIcon: true,
}

export const CandidatesReachedData = {
  title: "Candidates Reached",
  value: "18,200",
  color: "#1A202C",
  diff: "25% from last month",
  diffValue: 25,
  showDiffIcon: true,
}

export const ApplicationsData = {
  title: "Applications",
  value: "2,140",
  color: "#1A202C",
  diff: "25% from last month",
  diffValue: 25,
  showDiffIcon: true,
}

export const AvgCostPerHireData = {
  title: "Avg Cost/Hire",
  value: "$340",
  color: "#1A202C",
  diff: "25% from last month",
  diffValue: 25,
  showDiffIcon: true,
}

export const ReEngagementOpportunityData = [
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

export const ReEngagementOpportunityConfig = {
  showTitle: true,
  showSubtitle: true,
  title: "Re-engagement Opportunity",
  subTitleHeading: "Optimization Insights",
  colors: ["#6E78D9"],
  // subTitle: `
  //   <span style="color: #388E3C; font-weight: 600; font-size: 14px;">Indeed Events deliver 31% lower CPA than LinkedIn</span> 
  //   across Nursing campaigns. Texas ($156 cost-per-hire) vs 
  //   North Carolina ($378). 
  //   Reallocate $147K LinkedIn→Indeed for <span style="color: #388E3C; font-weight: 600; font-size: 14px;">234 additional hires quarterly</span>.
  // `,
  subTitle: "2,340 nurses inactive 30-60 days — the sweet spot. Targeted WhatsApp campaign could yield ~150 applications.",
  valueKey: "Cost",
  seriesName: "Cost per Hire (Lower the better)",
  columnKey: "Division",
  orientation: "horizontal",
};

export const CampaignVsOrganicData = [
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

export const CampaignVsOrganicConfig = {
  showTitle: true,
  showSubtitle: true,
  title: "Campaign vs Organic",
  subTitleHeading: "Optimization Insights",
  colors: ["#6E78D9"],
  // subTitle: `
  //   <span style="color: #388E3C; font-weight: 600; font-size: 14px;">Indeed Events deliver 31% lower CPA than LinkedIn</span> 
  //   across Nursing campaigns. Texas ($156 cost-per-hire) vs 
  //   North Carolina ($378). 
  //   Reallocate $147K LinkedIn→Indeed for <span style="color: #388E3C; font-weight: 600; font-size: 14px;">234 additional hires quarterly</span>.
  // `,
  subTitle: "Campaigns deliver 2.1x more hires per dollar than organic job board postings for RN roles.",
  valueKey: "Cost",
  seriesName: "Cost per Hire (Lower the better)",
  columnKey: "Division",
  orientation: "horizontal",
};

export const HiringFunnelData = [
  {
    Metric: "Reached",
    SortBy: 0,
    Values: 18200,
    "Conversion from previous state": null,
    "Drop from previous state": null,
  },
  {
    Metric: "Engaged",
    SortBy: 1,
    Values: 8400,
    "Conversion from previous state": "25.0%",
    "Drop from previous state": "54%",
  },
  {
    Metric: "Applied",
    SortBy: 2,
    Values: 2140,
    "Conversion from previous state": "58.4%",
    "Drop from previous state": "75%",
  },
  {
    Metric: "Hired",
    SortBy: 3,
    Values: 111,
    "Conversion from previous state": "67.3%",
    "Drop from previous state": "95%",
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

export const PerformanceData = [
  {
    name: "TX Nursing Summit",
    count: 1200,
  },
  {
    name: "FL Health Fair",
    count: 950,
  },
  {
    name: "Gulf Coast RN",
    count: 800,
  },
  {
    name: "Central TX Med",
    count: 1100,
  },
  {
    name: "NC Health Unite",
    count: 740,
  },
  {
    name: "VA Health Expo",
    count: 820,
  },
  {
    name: "TN Valley Fair",
    count: 810,
  },
  {
    name: "South Atlantic",
    count: 1250,
  },
]

export const PerformanceConfig = {
  showTitle: true,
  title: "Performance",
  valueKey: "count",
  labelKey: "name",
  label: "Applications",
};

export const SourceAttributionData = [
  {
    name: "Indeed Events",
    count: 5800,
  },
  {
    name: "Facebook/Meta",
    count: 4600,
  },
  {
    name: "LinkedIn",
    count: 2800,
  },
  {
    name: "Google Ads",
    count: 1600,
  },
  {
    name: "Programmatic",
    count: 1200,
  },
]

export const SourceAttributionConfig = {
  showTitle: true,
  title: "Source Attribution",
  valueKey: "count",
  labelKey: "name",
  label: "Applications",
}

export const BreadownByTableData = {
  title: "Campaign Breakdown",
  columns: [
    {
      key: "Campaign",
      type: "textBold",
    },
    {
      key: "Reach",
      type: "number",
    },
    {
      key: "CTR",
      type: "text",
    },
    {
      key: "Applications",
      type: "text",
    },
    {
      key: "Hires",
      type: "text",
    },
    {
      key: "Cost/Hire",
      type: "text",
    },
    {
      key: "Status",
      type: "chip",
    },
  ],
  rows: [
    [
      "CNA Referral Drive",
      "5,200",
      "8.2%",
      "412",
      "38",
      "$89",
      "On-Track",
    ],
    [
      "RN Night Shift",
      "3,800",
      "6.1%",
      "310",
      "22",
      "$210",
      "On-Track",
    ],
    [
      "Dallas Urgent Care",
      "2,900",
      "7.4%",
      "280",
      "19",
      "$190",
      "On-Track",
    ],
    [
      "Allied Email Blast",
      "4,100",
      "2.1%",
      "145",
      "4",
      "$1,800",
      "Critical",
    ],
    [
      "OK General Drive",
      "2,200",
      "3.2%",
      "92",
      "5",
      "$1,540",
      "Critical",
    ],
    [
      "Brand Awareness Q1",
      "8,400",
      "0.4%",
      "7",
      "3",
      "$2,100",
      "Behind",
    ],
  ],
};

export const ReEngagementData = [
  {
    name: "30 - 60 Days",
    count: 18,
  },
  {
    name: "60 - 90 Days",
    count: 9,
  },
  {
    name: "90+ Days",
    count: 4,
  },
]

export const ReEngagementConfig = {
  showTitle: true,
  title: "Re-engagement by Dormancy",
  valueKey: "count",
  labelKey: "name",
  label: "Re-engagement rate",
};

export const WeeklyTrendData = [
  {
    name: "W1",
    applications: 480,
    hires: 22,
  },
  {
    name: "W2",
    applications: 520,
    hires: 28,
  },
  {
    name: "W3",
    applications: 610,
    hires: 31,
  },
  {
    name: "W4",
    applications: 530,
    hires: 30,
  },
]

export const WeeklyTrendConfig = {
  showTitle: true,
  title: "Weekly Trend",
  series: [
    {
      name: "Applications",
      type: "column",
      labelKey: "name",
      valueKey: "applications",
      label: "Applications",
      color: "#6E78D9"
    },
    {
      name: "Hires",
      type: "line",
      labelKey: "name",
      valueKey: "hires",
      label: "Hires",
      color: "#30388D80"
    }
  ]
};
