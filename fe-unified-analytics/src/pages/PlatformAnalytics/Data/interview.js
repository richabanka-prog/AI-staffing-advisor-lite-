export const TotalInterviewsData = {
  title: "Total Interviews",
  value: "4,231",
  color: "#1A202C",
  diff: "25% from last month",
  diffValue: 25,
  showDiffIcon: true,
}

export const JobsActiveData = {
  title: "Jobs Active",
  value: "312/800",
  color: "#1A202C",
  diff: "25% from last month",
  diffValue: 25,
  showDiffIcon: true,
}

export const PassRateData = {
  title: "Pass Rate",
  value: "64%",
  color: "#1A202C",
  diff: "25% from last month",
  diffValue: 25,
  showDiffIcon: true,
}

export const AverageScoreData = {
  title: "Average Score",
  value: "3.1/5",
  color: "#1A202C",
  diff: "25% from last month",
  diffValue: 25,
  showDiffIcon: true,
}

export const CompetencyPredictorData = [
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

export const CompetencyPredictorConfig = {
  showTitle: true,
  showSubtitle: true,
  width: "200px",
  title: "Competency Predictor",
  subTitle: "Candidates scoring 4+ on Client Focus have 91% human-round pass rate vs. 54% for <3. Strongest predictor of hiring success.",
  // subTitleHeading: "5 of 14 Divisions Below Q3 Hiring Target",
  colors: ["#3f51b5", "#2196f3"],
  valueKeys: ["Target", "Current"],
  columnKey: "Division",
  orientation: "horizontal",
};

export const KBCoverageGapData = [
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

export const KBCoverageGapConfig = {
  showTitle: true,
  showSubtitle: true,
  title: "KB Coverage Gap",
  subTitleHeading: "Optimization Insights",
  colors: ["#6E78D9"],
  // subTitle: `
  //   <span style="color: #388E3C; font-weight: 600; font-size: 14px;">Indeed Events deliver 31% lower CPA than LinkedIn</span> 
  //   across Nursing campaigns. Texas ($156 cost-per-hire) vs 
  //   North Carolina ($378). 
  //   Reallocate $147K LinkedIn→Indeed for <span style="color: #388E3C; font-weight: 600; font-size: 14px;">234 additional hires quarterly</span>.
  // `,
  subTitle: "14% of candidate questions unanswered. Top gaps: Shift differential pay (38), Tuition reimbursement (27), Weekend rotation policy (19)",
  valueKey: "Cost",
  seriesName: "Cost per Hire (Lower the better)",
  columnKey: "Division",
  orientation: "horizontal",
};

export const SourceQualityData = [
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

export const SourceQualityConfig = {
  showTitle: true,
  showSubtitle: true,
  title: "Source Quality",
  subTitleHeading: "Optimization Insights",
  colors: ["#6E78D9"],
  // subTitle: `
  //   <span style="color: #388E3C; font-weight: 600; font-size: 14px;">Indeed Events deliver 31% lower CPA than LinkedIn</span> 
  //   across Nursing campaigns. Texas ($156 cost-per-hire) vs 
  //   North Carolina ($378). 
  //   Reallocate $147K LinkedIn→Indeed for <span style="color: #388E3C; font-weight: 600; font-size: 14px;">234 additional hires quarterly</span>.
  // `,
  subTitle: "Referrals score 3.8/5 avg — 1.0 points higher than Indeed (2.8/5). Consider increasing referral bonus for RN roles.",
  valueKey: "Cost",
  seriesName: "Cost per Hire (Lower the better)",
  columnKey: "Division",
  orientation: "horizontal",
};

export const HiringFunnelData = [
  {
    Metric: "Invited",
    SortBy: 0,
    Values: 5200,
    "Conversion from previous state": null,
    "Drop from previous state": null,
  },
  {
    Metric: "Started",
    SortBy: 1,
    Values: 4650,
    "Conversion from previous state": "25.0%",
    "Drop from previous state": "11%",
  },
  {
    Metric: "Completed",
    SortBy: 2,
    Values: 4231,
    "Conversion from previous state": "58.4%",
    "Drop from previous state": "9%",
  },
  {
    Metric: "Passed",
    SortBy: 3,
    Values: 2708,
    "Conversion from previous state": "67.3%",
    "Drop from previous state": "36%",
  },
  {
    Metric: "Human round",
    SortBy: 4,
    Values: 1580,
    "Conversion from previous state": "20.0%",
    "Drop from previous state": "42%",
  },
  {
    Metric: "Hired",
    SortBy: 5,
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

export const AvgCompetencyScoresData = [
  {
    title: "Communication",
    value: 3.4,
  },
  {
    title: "Motivation",
    value: 3.2,
  },
  {
    title: "Client Focus",
    value: 3.1,
  },
  {
    title: "Adaptability",
    value: 2.7,
  },
  {
    title: "Techical Expertise",
    value: 2.2,
  },
  {
    title: "Problem Solving",
    value: 2.1,
  },
];

export const AvgCompetencyScoresConfig = {
  showTitle: true,
  title: "Avg Competency Scores (1-5)",
  valueKey: "value",
  labelKey: "title",
  label: "Score",
};

export const DropOffByQuestionData = [
  {
    title: "Q1: Experience",
    value: 3,
  },
  {
    title: "Q2: Availability",
    value: 5,
  },
  {
    title: "Q3: Certification",
    value: 18,
  },
  {
    title: "Q4: Scenario",
    value: 8,
  },
  {
    title: "Q5: Motivation",
    value: 4,
  },
];

export const DropOffByQuestionConfig = {
  showTitle: true,
  title: "Drop-off by Question",
  valueKey: "value",
  labelKey: "title",
  label: "Drops",
};

export const SourceQualityTableData = {
  title: "Source Quality",
  columns: [
    {
      key: "Source",
      type: "textBold",
    },
    {
      key: "Volume",
      type: "text",
    },
    {
      key: "Avg Score",
      type: "number",
    },
    {
      key: "Pass Rate",
      type: "text",
    },
    {
      key: "Hire Rate",
      type: "text",
    },
    {
      key: "Cost/Hire",
      type: "number",
    },
  ],
  rows: [
    ["Referrals", "620", "3.8/5", "78%", "34%", "$210", 234, 187],
    ["Career Site", "1,140", "3.2/5", "67%", "22%", "$380", 189, 142],
    ["LinkedIn", "390", "3.6/5", "71%", "28%", "$470", 167, 123],
    ["Indeed", "1,850", "2.8/5", "52%", "14%", "$520", 223, 168],
    ["Agency", "231", "3.1/5", "61%", "31%", "$2,100", 223, 168],
  ],
};

export const PassRateByJobCategoryData = [
  {
    title: "RN",
    drop: 58,
  },
  {
    title: "CNA",
    drop: 72,
  },
  {
    title: "Allied",
    drop: 61,
  },
  {
    title: "Admin",
    drop: 78,
  },
  {
    title: "Physician",
    drop: 45,
  },
]

export const PassRateByJobCategoryConfig = {
  showTitle: true,
  title: "Pass Rate by Job Category",
  valueKey: "drop",
  labelKey: "title",
  label: "Pass Rate",
};

export const KBCoverageData = {
  title: "Knowledge Base Coverage",
  stat: "86%",
  statText: "answered by KB",
  color: "#6E78D9",
  metrics: [
    {
      label: "Shift differential pay",
      value: "38 instances",
      color: "red"
    },
    {
      label: "Tuition reimbursement",
      value: "27 instances",
      color: "red"
    },
    {
      label: "Weekend rotation policy",
      value: "19 instances",
      color: "red"
    },
  ],
}

export const TimeSavedData = {
  title: "Time Saved",
  value: "2,340 hrs",
  color: "#1A202C",
  diff: "25% from last month",
  diffValue: 25,
  showDiffIcon: true,
}

export const AIQualityCheckData = {
  title: "AI Quality Check",
  value: "87%",
  color: "#1A202C",
  diff: "25% from last month",
  diffValue: 25,
  showDiffIcon: true,
}

export const AverageDurationData = {
  title: "Average Duration",
  value: "11 min",
  color: "#1A202C",
  diff: "25% from last month",
  diffValue: 25,
  showDiffIcon: true,
}

export const CompletionRateData = {
  title: "Completion Rate",
  value: "91%",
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