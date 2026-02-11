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

export const PostInterviewSatisfactionConfig = {
  showTitle: true,
  title: "Post-Interview Satisfaction",
  infoText: "Average candidate satisfaction rating based on completed interview feedback.",
  tooltipStyle: {
    backgroundColor: "#FFF",
    arrowColor: "#FFF",
    color: "#718096",
    position: "bottom",
  },
};

export const PostInterviewSatisfactionData = {
  average: 4.2,
  max: 5,
  responsesCount: 1840,
  responsesText: "avg candidate rating (1,840 responses)",
  distribution: [
    { rating: 5, label: "5★", percentage: 42, color: "#5DBB63" },
    { rating: 4, label: "4★", percentage: 33, color: "#7BC96F" },
    { rating: 3, label: "3★", percentage: 15, color: "#F2B94B" },
    { rating: 2, label: "2★", percentage: 7, color: "#E26B5B" },
    { rating: 1, label: "1★", percentage: 3, color: "#E05555" },
  ],
};

export const CompetencyPredictorConfig = {
  showTitle: true,
  title: "Competency Predictor",
  heroText: "91% vs 54%",
  color: "rgb(34, 197, 94)",
  subTitle: "Candidates scoring 4+ on Client Focus have 91% human-round pass rate vs. 54% for those below 3. This is the strongest predictor of hiring success for nursing roles.",
};

export const KBCoverageGapConfig = {
  showTitle: true,
  title: "KB Coverage Gap",
  heroText: "14% unanswered",
  color: "rgb(239, 68, 68)",
  subTitle: "Top gaps: Shift differential pay (38 queries), Tuition reimbursement (27), Weekend rotation policy (19). Adding these 3 topics would resolve 84 candidate questions/month.",
};

export const CertificationDropOffConfig = {
  showTitle: true,
  title: "Certification Drop-off",
  heroText: "18% drop at Q3",
  color: "rgb(239, 68, 68)",
  subTitle: "Question 3 (certification verification) causes 18% of all drop-offs. Consider simplifying the question wording or adding clarifying prompts for Medical Assistant interviews.",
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
  title: "Interview funnel",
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
  title: "Connection and technical issues",
  stat: "3.2%",
  statText: "sessions with connectivity issues",
  text: "↓ from 5.1% last month",
  textColor: "rgb(34, 197, 94)",
  color: "rgb(34, 197, 94)",
}

export const AverageDurationVsExpectedData = {
  title: "Average Duration vs Expected",
  stat: "11min vs 15min",
  statText: "sessions with connectivity issues",
  text: "27% faster than configured",
  textColor: "rgb(34, 197, 94)",
  color: "rgb(67, 97, 238)",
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


export const InterviewModeData = [
  {
    name: "Voice only",
    count: 68,
  },
  {
    name: "Video",
    count: 32,
  },
]

export const InterviewModeConfig = {
  showTitle: true,
  title: "Interview Mode",
  labelKey: "name",
  valueKey: "count",
  innerText: "Total interviews",
  colors: ["#6E78D9", "#649EF5"],
}

export const DeviceSplitData = [
  {
    name: "Mobile",
    count: 30,
  },
  {
    name: "Desktop",
    count: 70,
  },
  {
    name: "Tablet",
    count: 10,
  },
]

export const DeviceSplitConfig = {
  showTitle: true,
  title: "Device Split",
  labelKey: "name",
  valueKey: "count",
  innerText: "Total interviews",
  colors: ["#6E78D9", "#649EF5"],
}


export const PreferredInterviewTimeData = [
  {
    title: "6AM",
    drop: 58,
  },
  {
    title: "8AM",
    drop: 72,
  },
  {
    title: "10AM",
    drop: 61,
  },
  {
    title: "12PM",
    drop: 78,
  },
  {
    title: "2PM",
    drop: 45,
  },
  {
    title: "4PM",
    drop: 45,
  },
  {
    title: "6PM",
    drop: 45,
  },
  {
    title: "8PM",
    drop: 45,
  },
  {
    title: "10PM",
    drop: 45,
  },
]

export const PreferredInterviewTimeConfig = {
  showTitle: true,
  title: "Preferred Interview Time",
  valueKey: "drop",
  labelKey: "title",
  label: "Preferred Time",
};

export const IncompleteInterviewReasonsData = [
  {
    title: "Candidate Quit",
    drop: 58,
  },
  {
    title: "Technical error",
    drop: 72,
  },
  {
    title: "Timed out",
    drop: 61,
  },
  {
    title: "Connection lost",
    drop: 78,
  },
  {
    title: "Browser issue",
    drop: 45,
  },
]

export const IncompleteInterviewReasonsConfig = {
  showTitle: true,
  title: "Incomplete Interview Reasons",
  valueKey: "drop",
  labelKey: "title",
  label: "Pass Rate",
};
