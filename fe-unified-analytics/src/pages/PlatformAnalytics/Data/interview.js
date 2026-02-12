export const TotalInterviewsData = {
  title: "Total Interviews",
  value: "5,847",
  color: "#1A202C",
  diff: "18% from last month",
  diffValue: 18,
  showDiffIcon: true,
}

export const JobsActiveData = {
  title: "Jobs Active",
  value: "389/820",
  color: "#1A202C",
  diff: "12% from last month",
  diffValue: 12,
  showDiffIcon: true,
}

export const PassRateData = {
  title: "Pass Rate",
  value: "63.8%",
  color: "#1A202C",
  diff: "2.4% from last month",
  diffValue: 2.4,
  showDiffIcon: true,
}

export const AverageScoreData = {
  title: "Average Score",
  value: "3.2/5",
  color: "#1A202C",
  diff: "0.3 from last month",
  diffValue: 10,
  showDiffIcon: true,
}

export const TimeSavedData = {
  title: "Time Saved",
  value: "2,870 hrs",
  color: "#1A202C",
  diff: "21% from last month",
  diffValue: 21,
  showDiffIcon: true,
}

export const AIQualityCheckData = {
  title: "AI Quality Check",
  value: "89%",
  color: "#1A202C",
  diff: "3% from last month",
  diffValue: 3,
  showDiffIcon: true,
}

export const AverageDurationData = {
  title: "Average Duration",
  value: "12 min",
  color: "#1A202C",
  diff: "8% faster than last month",
  diffValue: 8,
  showDiffIcon: true,
}

export const CompletionRateData = {
  title: "Completion Rate",
  value: "88.9%",
  color: "#1A202C",
  diff: "1.6% from last month",
  diffValue: 1.6,
  showDiffIcon: true,
}

export const CompetencyPredictorConfig = {
  showTitle: true,
  title: "Competency Predictor",
  heroText: "89% vs 51%",
  color: "rgb(34, 197, 94)",
  subTitle: "Candidates scoring 4+ on Client Focus pass human rounds at 89% vs. 51% for those below 3 — the single strongest hiring predictor across all nursing roles.",
};

export const KBCoverageGapConfig = {
  showTitle: true,
  title: "KB Coverage Gap",
  heroText: "11.4% unanswered",
  color: "rgb(239, 68, 68)",
  subTitle: "Top 3 gaps: Shift differential policy (42 queries), Sign-on bonus eligibility (31), Weekend rotation schedule (24). Addressing these would resolve 97 candidate questions per month.",
};

export const CertificationDropOffConfig = {
  showTitle: true,
  title: "Certification Drop-off",
  heroText: "21% drop at Q3",
  color: "rgb(239, 68, 68)",
  subTitle: "Certification verification (Q3) causes the highest single-question attrition. Simplifying the prompt and adding a 'skip for now' option could recover ~120 candidates monthly.",
};

export const HiringFunnelData = [
  {
    Metric: "Invited",
    SortBy: 0,
    Values: 5847,
    "Conversion from previous state": null,
    "Drop from previous state": null,
  },
  {
    Metric: "Started",
    SortBy: 1,
    Values: 5102,
    "Conversion from previous state": "87.3%",
    "Drop from previous state": "12.7%",
  },
  {
    Metric: "Completed",
    SortBy: 2,
    Values: 4536,
    "Conversion from previous state": "88.9%",
    "Drop from previous state": "11.1%",
  },
  {
    Metric: "Passed",
    SortBy: 3,
    Values: 2897,
    "Conversion from previous state": "63.9%",
    "Drop from previous state": "36.1%",
  },
  {
    Metric: "Human round",
    SortBy: 4,
    Values: 1683,
    "Conversion from previous state": "58.1%",
    "Drop from previous state": "41.9%",
  },
  {
    Metric: "Hired",
    SortBy: 5,
    Values: 412,
    "Conversion from previous state": "24.5%",
    "Drop from previous state": "75.5%",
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
    value: 3.6,
  },
  {
    title: "Motivation",
    value: 3.3,
  },
  {
    title: "Client Focus",
    value: 3.1,
  },
  {
    title: "Adaptability",
    value: 2.8,
  },
  {
    title: "Technical Expertise",
    value: 2.4,
  },
  {
    title: "Problem Solving",
    value: 2.2,
  },
];

export const AvgCompetencyScoresConfig = {
  showTitle: true,
  title: "Avg Competency Scores (1-5)",
  valueKey: "value",
  labelKey: "title",
  label: "Score",
  optionSelection: true,
  options: [
    {
      key: "All",
      title: "All Job categories",
    },
    {
      key: "RN",
      title: "RN",
    },
    {
      key: "CNA",
      title: "CNA",
    },
  ],
};

export const DropOffByQuestionData = [
  {
    title: "Q1: Experience",
    value: 4,
  },
  {
    title: "Q2: Availability",
    value: 7,
  },
  {
    title: "Q3: Certification",
    value: 21,
  },
  {
    title: "Q4: Scenario",
    value: 9,
  },
  {
    title: "Q5: Motivation",
    value: 3,
  },
];

export const DropOffByQuestionConfig = {
  showTitle: true,
  title: "Drop-off by Question",
  valueKey: "value",
  labelKey: "title",
  label: "Drops",
};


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
  average: 4.3,
  max: 5,
  responsesCount: 2164,
  responsesText: "avg candidate rating (2,164 responses)",
  distribution: [
    { rating: 5, label: "5★", percentage: 44, color: "#5DBB63" },
    { rating: 4, label: "4★", percentage: 31, color: "#7BC96F" },
    { rating: 3, label: "3★", percentage: 14, color: "#F2B94B" },
    { rating: 2, label: "2★", percentage: 8, color: "#E26B5B" },
    { rating: 1, label: "1★", percentage: 3, color: "#E05555" },
  ],
};

export const PassRateByJobCategoryData = [
  {
    title: "RN",
    drop: 56,
  },
  {
    title: "CNA",
    drop: 74,
  },
  {
    title: "Allied",
    drop: 63,
  },
  {
    title: "Admin",
    drop: 81,
  },
  {
    title: "Physician",
    drop: 42,
  },
]

export const PassRateByJobCategoryConfig = {
  showTitle: true,
  title: "Pass Rate by Job Category",
  valueKey: "drop",
  labelKey: "title",
  label: "Pass Rate",
};

export const InterviewModeData = [
  {
    name: "Voice only",
    count: 64,
  },
  {
    name: "Video",
    count: 36,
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
    count: 58,
  },
  {
    name: "Desktop",
    count: 31,
  },
  {
    name: "Tablet",
    count: 11,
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
    drop: 5,
  },
  {
    title: "8AM",
    drop: 14,
  },
  {
    title: "10AM",
    drop: 19,
  },
  {
    title: "12PM",
    drop: 16,
  },
  {
    title: "2PM",
    drop: 13,
  },
  {
    title: "4PM",
    drop: 11,
  },
  {
    title: "6PM",
    drop: 9,
  },
  {
    title: "8PM",
    drop: 7,
  },
  {
    title: "10PM",
    drop: 6,
  },
]

export const PreferredInterviewTimeConfig = {
  showTitle: true,
  title: "Preferred Interview Time",
  valueKey: "drop",
  labelKey: "title",
  label: "Preferred Time",
};

export const ConnectionAndTechnicalIssuesData = {
  title: "Connection and technical issues",
  stat: "2.8%",
  statText: "sessions with connectivity issues",
  text: "↓ from 4.6% last month",
  textColor: "rgb(34, 197, 94)",
  color: "rgb(34, 197, 94)",
}

export const AverageDurationVsExpectedData = {
  title: "Average Duration vs Expected",
  stats: [
    { value: "12 min", label: "Actual avg", color: "rgb(67, 97, 238)", },
    { value: "16 min", label: "Expected", color: "#9ca3af" },
  ],
  text: "25% faster than configured",
  textColor: "rgb(34, 197, 94)",
}

export const IncompleteInterviewReasonsData = [
  {
    title: "Candidate Quit",
    drop: 44,
  },
  {
    title: "Technical error",
    drop: 22,
  },
  {
    title: "Timed out",
    drop: 16,
  },
  {
    title: "Connection lost",
    drop: 13,
  },
  {
    title: "Browser issue",
    drop: 5,
  },
]

export const IncompleteInterviewReasonsConfig = {
  showTitle: true,
  title: "Incomplete Interview Reasons",
  valueKey: "drop",
  labelKey: "title",
  label: "Percentage",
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
    "Questions uncovered": 14,
    "Questions covered": 22,
    "Questions uncovered percent": 0.388889,
    "Questions covered percent": 0.611111
  },
  {
    "Event Date": "2026-01-02",
    "Questions uncovered": 12,
    "Questions covered": 28,
    "Questions uncovered percent": 0.3,
    "Questions covered percent": 0.7
  },
  {
    "Event Date": "2026-01-03",
    "Questions uncovered": 9,
    "Questions covered": 19,
    "Questions uncovered percent": 0.321429,
    "Questions covered percent": 0.678571
  },
  {
    "Event Date": "2026-01-04",
    "Questions uncovered": 11,
    "Questions covered": 31,
    "Questions uncovered percent": 0.261905,
    "Questions covered percent": 0.738095
  },
  {
    "Event Date": "2026-01-05",
    "Questions uncovered": 8,
    "Questions covered": 18,
    "Questions uncovered percent": 0.307692,
    "Questions covered percent": 0.692308
  },
  {
    "Event Date": "2026-01-06",
    "Questions uncovered": 19,
    "Questions covered": 48,
    "Questions uncovered percent": 0.283582,
    "Questions covered percent": 0.716418
  },
  {
    "Event Date": "2026-01-07",
    "Questions uncovered": 15,
    "Questions covered": 42,
    "Questions uncovered percent": 0.263158,
    "Questions covered percent": 0.736842
  },
  {
    "Event Date": "2026-01-08",
    "Questions uncovered": 21,
    "Questions covered": 53,
    "Questions uncovered percent": 0.283784,
    "Questions covered percent": 0.716216
  },
  {
    "Event Date": "2026-01-09",
    "Questions uncovered": 13,
    "Questions covered": 38,
    "Questions uncovered percent": 0.254902,
    "Questions covered percent": 0.745098
  },
  {
    "Event Date": "2026-01-10",
    "Questions uncovered": 16,
    "Questions covered": 52,
    "Questions uncovered percent": 0.235294,
    "Questions covered percent": 0.764706
  },
  {
    "Event Date": "2026-01-11",
    "Questions uncovered": 7,
    "Questions covered": 21,
    "Questions uncovered percent": 0.25,
    "Questions covered percent": 0.75
  },
  {
    "Event Date": "2026-01-12",
    "Questions uncovered": 10,
    "Questions covered": 34,
    "Questions uncovered percent": 0.227273,
    "Questions covered percent": 0.772727
  },
  {
    "Event Date": "2026-01-13",
    "Questions uncovered": 18,
    "Questions covered": 56,
    "Questions uncovered percent": 0.243243,
    "Questions covered percent": 0.756757
  },
  {
    "Event Date": "2026-01-14",
    "Questions uncovered": 11,
    "Questions covered": 39,
    "Questions uncovered percent": 0.22,
    "Questions covered percent": 0.78
  },
  {
    "Event Date": "2026-01-15",
    "Questions uncovered": 9,
    "Questions covered": 33,
    "Questions uncovered percent": 0.214286,
    "Questions covered percent": 0.785714
  },
  {
    "Event Date": "2026-01-16",
    "Questions uncovered": 14,
    "Questions covered": 47,
    "Questions uncovered percent": 0.229508,
    "Questions covered percent": 0.770492
  },
  {
    "Event Date": "2026-01-17",
    "Questions uncovered": 6,
    "Questions covered": 22,
    "Questions uncovered percent": 0.214286,
    "Questions covered percent": 0.785714
  },
  {
    "Event Date": "2026-01-18",
    "Questions uncovered": 8,
    "Questions covered": 36,
    "Questions uncovered percent": 0.181818,
    "Questions covered percent": 0.818182
  },
  {
    "Event Date": "2026-01-19",
    "Questions uncovered": 12,
    "Questions covered": 41,
    "Questions uncovered percent": 0.226415,
    "Questions covered percent": 0.773585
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
    "Questions uncovered": 7,
    "Questions covered": 29,
    "Questions uncovered percent": 0.194444,
    "Questions covered percent": 0.805556
  },
  {
    "Event Date": "2026-01-22",
    "Questions uncovered": 11,
    "Questions covered": 42,
    "Questions uncovered percent": 0.207547,
    "Questions covered percent": 0.792453
  },
  {
    "Event Date": "2026-01-23",
    "Questions uncovered": 13,
    "Questions covered": 51,
    "Questions uncovered percent": 0.203125,
    "Questions covered percent": 0.796875
  },
  {
    "Event Date": "2026-01-24",
    "Questions uncovered": 9,
    "Questions covered": 38,
    "Questions uncovered percent": 0.191489,
    "Questions covered percent": 0.808511
  },
  {
    "Event Date": "2026-01-25",
    "Questions uncovered": 5,
    "Questions covered": 24,
    "Questions uncovered percent": 0.172414,
    "Questions covered percent": 0.827586
  },
  {
    "Event Date": "2026-01-26",
    "Questions uncovered": 15,
    "Questions covered": 58,
    "Questions uncovered percent": 0.205479,
    "Questions covered percent": 0.794521
  },
  {
    "Event Date": "2026-01-27",
    "Questions uncovered": 10,
    "Questions covered": 43,
    "Questions uncovered percent": 0.188679,
    "Questions covered percent": 0.811321
  },
  {
    "Event Date": "2026-01-28",
    "Questions uncovered": 8,
    "Questions covered": 37,
    "Questions uncovered percent": 0.177778,
    "Questions covered percent": 0.822222
  },
  {
    "Event Date": "2026-01-29",
    "Questions uncovered": 11,
    "Questions covered": 46,
    "Questions uncovered percent": 0.192982,
    "Questions covered percent": 0.807018
  },
  {
    "Event Date": "2026-01-30",
    "Questions uncovered": 7,
    "Questions covered": 34,
    "Questions uncovered percent": 0.170732,
    "Questions covered percent": 0.829268
  },
  {
    "Event Date": "2026-01-31",
    "Questions uncovered": 9,
    "Questions covered": 41,
    "Questions uncovered percent": 0.18,
    "Questions covered percent": 0.82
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
      "Dallas General",
      12,
      "134 (210)",
      "64%",
      "Behind",
      1892,
      "38 Days",
      "ICU RNs, OR Techs",
    ],
    [
      "Houston Medical Center",
      9,
      "108 (180)",
      "82%",
      "On-Track",
      1467,
      "34 Days",
      "ER Nurses, Surgical Techs",
    ],
    [
      "Oklahoma City",
      6,
      "56 (150)",
      "37%",
      "Critical",
      723,
      "52 Days",
      "ICU RNs, Med/Surg RNs",
    ],
    [
      "Tulsa South",
      5,
      "48 (130)",
      "54%",
      "Behind",
      612,
      "47 Days",
      "Imaging Techs, RNs",
    ],
    [
      "Plano Center",
      4,
      "43 (150)",
      "29%",
      "Critical",
      534,
      "56 Days",
      "Pharmacy Techs, ICU RNs",
    ],
  ],
};
