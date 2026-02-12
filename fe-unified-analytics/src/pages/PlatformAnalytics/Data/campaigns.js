export const ActiveCampaignsData = {
  title: "Active Campaigns",
  value: "17",
  color: "#1A202C",
  diff: "3 new this month",
  diffValue: 21,
  showDiffIcon: true,
}

export const CandidatesReachedData = {
  title: "Candidates Reached",
  value: "22,450",
  color: "#1A202C",
  diff: "31% from last month",
  diffValue: 31,
  showDiffIcon: true,
}

export const ApplicationsData = {
  title: "Applications",
  value: "2,680",
  color: "#1A202C",
  diff: "24% from last month",
  diffValue: 24,
  showDiffIcon: true,
}

export const AvgCostPerHireData = {
  title: "Avg Cost/Hire",
  value: "$312",
  color: "#1A202C",
  diff: "11% lower than last month",
  diffValue: 11,
  showDiffIcon: true,
}

export const ReEngagementOpportunityConfig = {
  showTitle: true,
  title: "Re-engagement Opportunity",
  color: "rgb(67, 97, 238)",
  heroText: "30–60 days = peak window",
  subTitle: "2,870 nurses inactive 30–60 days show 19% re-engagement rate. A targeted WhatsApp campaign to this cohort could yield ~180 new applications at <$40/applicant.",
};

export const CampaignVsOrganicConfig = {
  showTitle: true,
  title: "Campaign vs Organic",
  heroText: "2.4x ROI advantage",
  color: "rgb(34, 197, 94)",
  subTitle: "Campaigns produce 2.4x more hires per dollar than organic postings for nursing roles. CNA Referral Drive leads at $78/hire — 6x more efficient than the Allied Email Blast."
};

export const HiringFunnelData = [
  {
    Metric: "Reached",
    SortBy: 0,
    Values: 22450,
    "Conversion from previous state": null,
    "Drop from previous state": null,
  },
  {
    Metric: "Engaged",
    SortBy: 1,
    Values: 9870,
    "Conversion from previous state": "44.0%",
    "Drop from previous state": "56.0%",
  },
  {
    Metric: "Applied",
    SortBy: 2,
    Values: 2680,
    "Conversion from previous state": "27.2%",
    "Drop from previous state": "72.8%",
  },
  {
    Metric: "Hired",
    SortBy: 3,
    Values: 143,
    "Conversion from previous state": "5.3%",
    "Drop from previous state": "94.7%",
  },
];

export const HiringFunnelConfig = {
  showTitle: true,
  title: "Campaign funnel",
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

export const TalentPoolData = [
  {
    "Total candidates": 1842360,
    "Active candidates": 2134,
    "Active Diff": "18.4%",
    "Relevant candidates": 3280,
    "Relevant Diff": "12.6%",
    "Outreach candidates": 19420,
    "Outreach Diff": "34.2%"
  }
]

export const TalentPoolConfig = {
  "showTitle": true,
  "title": "Talent pool",
  "iconHeight": 24,
  "iconWidth": 24,
  "orientation": "vertical",
  "isDiffIconRequired": true,
  "metrics": [
    {
      "title": "Total Size",
      "key": "Total candidates",
      "icon": "CRM__totalSize"
    },
    {
      "title": "Active",
      "key": "Active candidates",
      "icon": "CRM__active",
      "diffKey": "Active Diff",
    },
    {
      "title": "Relevant",
      "key": "Relevant candidates",
      "icon": "CRM__relevant",
      "diffKey": "Relevant Diff",
    },
    {
      "title": "Outreach",
      "key": "Outreach candidates",
      "icon": "CRM__outreach",
      "diffKey": "Outreach Diff",
    }
  ]
}

export const BreakdownByData = [
  {
    "Source": "CRM Talent 2024",
    "Candidates": 612480
  },
  {
    "Source": "ATS Import",
    "Candidates": 428760
  },
  {
    "Source": "Career Site",
    "Candidates": 341220
  },
  {
    "Source": "CRM Talent 2023",
    "Candidates": 278340
  },
  {
    "Source": "Event Registrations",
    "Candidates": 181560
  }
]

export const BreakdownByConfig = {
  "showTitle": true,
  "title": "Breakdown by",
  labelKey: "Source",
  valueKey: "Candidates",
  optionSelection: true,
  "options": [
    {
      "key": "total^_candidates",
      "display": "Total candidates"
    },
    {
      "key": "active^_candidates",
      "display": "Active candidates"
    },
    {
      "key": "relevant^_candidates",
      "display": "Relevant candidates"
    },
    {
      "key": "outreached^_candidates",
      "display": "Outreached candidates"
    }
  ],
  "colors": [
    "#7681E8",
    "#649EF5",
    "#59CEE0",
    "#85CB8B",
    "#C5E08C",
    "#EAD485",
    "#FFC296"
  ],
  orientation: "horizontal",
  chartHeight: 200,
  chartWidth: 200,
}

export const GeographicData = [
  {
    "Currency": "$",
    "Joveo Country": "United States",
    "Joveo State": "Texas",
    "Hc Key": "us-tx",
    "Clicks": 28430,
    "Applies": 624,
    "Spend": 42870.50,
    "Hires": 47
  },
  {
    "Currency": "$",
    "Joveo Country": "United States",
    "Joveo State": "Florida",
    "Hc Key": "us-fl",
    "Clicks": 19870,
    "Applies": 487,
    "Spend": 31420.80,
    "Hires": 32
  },
  {
    "Currency": "$",
    "Joveo Country": "United States",
    "Joveo State": "Oklahoma",
    "Hc Key": "us-ok",
    "Clicks": 14560,
    "Applies": 312,
    "Spend": 21840.60,
    "Hires": 18
  },
  {
    "Currency": "$",
    "Joveo Country": "United States",
    "Joveo State": "Tennessee",
    "Hc Key": "us-tn",
    "Clicks": 11230,
    "Applies": 268,
    "Spend": 17640.30,
    "Hires": 14
  },
  {
    "Currency": "$",
    "Joveo Country": "United States",
    "Joveo State": "North Carolina",
    "Hc Key": "us-nc",
    "Clicks": 9870,
    "Applies": 234,
    "Spend": 14280.90,
    "Hires": 11
  },
  {
    "Currency": "$",
    "Joveo Country": "United States",
    "Joveo State": "Georgia",
    "Hc Key": "us-ga",
    "Clicks": 8240,
    "Applies": 198,
    "Spend": 12560.40,
    "Hires": 9
  },
  {
    "Currency": "$",
    "Joveo Country": "United States",
    "Joveo State": "Louisiana",
    "Hc Key": "us-la",
    "Clicks": 6780,
    "Applies": 156,
    "Spend": 9840.20,
    "Hires": 6
  },
  {
    "Currency": "$",
    "Joveo Country": "United States",
    "Joveo State": "Arkansas",
    "Hc Key": "us-ar",
    "Clicks": 4320,
    "Applies": 112,
    "Spend": 6420.70,
    "Hires": 4
  },
  {
    "Currency": "$",
    "Joveo Country": "United States",
    "Joveo State": "South Carolina",
    "Hc Key": "us-sc",
    "Clicks": 3180,
    "Applies": 78,
    "Spend": 4890.30,
    "Hires": 2
  },
  {
    "Currency": "$",
    "Joveo Country": "United States",
    "Joveo State": "Alabama",
    "Hc Key": "us-al",
    "Clicks": 2140,
    "Applies": 54,
    "Spend": 3210.40,
    "Hires": 0
  }
]
export const GeographicConfig = {
  "showTitle": true,
  "title": "Talent geographic distribution",
  "optionSelection": false,
  "countrySelection": true,
  "filterType": "trigger",
  "countryKey": "Joveo Country",
  "stateKey": "Joveo State",
  "hcKey": "Hc Key",
  "metricKey": "Clicks",
  "metric": "Clicks",
  "viewMore": false,
  "checkNoLocation": true,
  "checkNoLocationSuffixText": " profiles with no location data",
  "screenName": "CRM Analytics",
  "chartHeight": 300,
  "infoText": "Based on campaigns providing location data"
}

export const TalentPoolTrendData = [
  { "Date": "2025-12-01", "Candidates": 1810240 },
  { "Date": "2025-12-02", "Candidates": 1811420 },
  { "Date": "2025-12-03", "Candidates": 1812890 },
  { "Date": "2025-12-04", "Candidates": 1813560 },
  { "Date": "2025-12-05", "Candidates": 1814980 },
  { "Date": "2025-12-06", "Candidates": 1815420 },
  { "Date": "2025-12-07", "Candidates": 1815890 },
  { "Date": "2025-12-08", "Candidates": 1817230 },
  { "Date": "2025-12-09", "Candidates": 1818640 },
  { "Date": "2025-12-10", "Candidates": 1819780 },
  { "Date": "2025-12-11", "Candidates": 1821340 },
  { "Date": "2025-12-12", "Candidates": 1822120 },
  { "Date": "2025-12-13", "Candidates": 1822780 },
  { "Date": "2025-12-14", "Candidates": 1823410 },
  { "Date": "2025-12-15", "Candidates": 1825230 },
  { "Date": "2025-12-16", "Candidates": 1826780 },
  { "Date": "2025-12-17", "Candidates": 1827940 },
  { "Date": "2025-12-18", "Candidates": 1829120 },
  { "Date": "2025-12-19", "Candidates": 1830480 },
  { "Date": "2025-12-20", "Candidates": 1831230 },
  { "Date": "2025-12-21", "Candidates": 1831890 },
  { "Date": "2025-12-22", "Candidates": 1833240 },
  { "Date": "2025-12-23", "Candidates": 1834180 },
  { "Date": "2025-12-24", "Candidates": 1834720 },
  { "Date": "2025-12-25", "Candidates": 1834980 },
  { "Date": "2025-12-26", "Candidates": 1835620 },
  { "Date": "2025-12-27", "Candidates": 1836340 },
  { "Date": "2025-12-28", "Candidates": 1837480 },
  { "Date": "2025-12-29", "Candidates": 1838920 },
  { "Date": "2025-12-30", "Candidates": 1840340 },
  { "Date": "2025-12-31", "Candidates": 1842360 }
]

export const TalentPoolTrendConfig = {
  "showTitle": true,
  "title": "Talent pool trend",
  columnKey: "Date",
  valueKey: "Candidates",
  color: "#525DC2",
  xAxisLabel: "Dates",
  label: "Candidates in pool",
  chartHeight: 280
}


export const PerformanceData = [
  {
    name: "CNA Referral Drive",
    count: 1480,
  },
  {
    name: "RN Night Shift",
    count: 1120,
  },
  {
    name: "Dallas Urgent Care",
    count: 980,
  },
  {
    name: "Houston ER Blitz",
    count: 870,
  },
  {
    name: "Allied Health Push",
    count: 640,
  },
  {
    name: "OK General Drive",
    count: 520,
  },
  {
    name: "Tulsa Weekend RN",
    count: 410,
  },
  {
    name: "Brand Awareness Q1",
    count: 280,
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
    count: 6840,
  },
  {
    name: "Facebook/Meta",
    count: 5230,
  },
  {
    name: "LinkedIn",
    count: 3410,
  },
  {
    name: "Google Ads",
    count: 2180,
  },
  {
    name: "Programmatic",
    count: 1560,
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
      "6,240",
      "9.1%",
      "524",
      "48",
      "$78",
      "On-Track",
    ],
    [
      "RN Night Shift",
      "4,380",
      "7.2%",
      "362",
      "26",
      "$195",
      "On-Track",
    ],
    [
      "Dallas Urgent Care",
      "3,420",
      "8.1%",
      "318",
      "23",
      "$172",
      "On-Track",
    ],
    [
      "Houston ER Blitz",
      "2,870",
      "6.8%",
      "248",
      "18",
      "$224",
      "On-Track",
    ],
    [
      "Allied Email Blast",
      "4,680",
      "1.8%",
      "134",
      "3",
      "$2,140",
      "Critical",
    ],
    [
      "OK General Drive",
      "2,540",
      "2.9%",
      "98",
      "4",
      "$1,680",
      "Critical",
    ],
    [
      "Brand Awareness Q1",
      "9,200",
      "0.3%",
      "12",
      "2",
      "$3,450",
      "Behind",
    ],
  ],
};

export const ReEngagementData = [
  {
    name: "30 - 60 Days",
    count: 19,
  },
  {
    name: "60 - 90 Days",
    count: 8,
  },
  {
    name: "90+ Days",
    count: 3,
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
    applications: 540,
    hires: 28,
  },
  {
    name: "W2",
    applications: 620,
    hires: 34,
  },
  {
    name: "W3",
    applications: 710,
    hires: 41,
  },
  {
    name: "W4",
    applications: 810,
    hires: 40,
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
