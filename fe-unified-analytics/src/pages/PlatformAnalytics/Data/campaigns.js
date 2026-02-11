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

export const ReEngagementOpportunityConfig = {
  showTitle: true,
  title: "Re-engagement Opportunity",
  color: "rgb(67, 97, 238)",
  heroText: "30-60 days = sweet spot",
  subTitle: "2,340 nurses inactive 30-60 days — the sweet spot. Targeted WhatsApp campaign could yield ~150 applications.",
};

export const CampaignVsOrganicConfig = {
  showTitle: true,
  title: "Campaign vs Organic",
  heroText: "2.1x ROI",
  color: "rgb(34, 197, 94)",
  subTitle: "Campaigns deliver 2.1x more hires per dollar than organic job board postings for RN roles. CNA Referral Drive leads at $89/hire."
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
    "Total candidates": 1718624,
    "Active candidates": 1561,
    "Active Diff": "2377.78%",
    "Relevant candidates": 2000,
    "Relevant Diff": "-6.50%",
    "Outreach candidates": 16905,
    "Outreach Diff": "1425.72%"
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
    "Source": "CRM Talent 2017",
    "Candidates": 564987
  },
  {
    "Source": "Others",
    "Candidates": 401523
  },
  {
    "Source": "ATS",
    "Candidates": 364808
  },
  {
    "Source": "CRM Talent 2018",
    "Candidates": 205764
  },
  {
    "Source": "CRM Talent 2016",
    "Candidates": 181542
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
    "Currency": "₹",
    "Joveo Country": "United States",
    "Joveo State": "Texas",
    "Hc Key": "us-tx",
    "Clicks": 21839,
    "Applies": 476,
    "Spend": 3033321.66,
    "Hires": 0
  },
  {
    "Currency": "₹",
    "Joveo Country": "United States",
    "Joveo State": "New York",
    "Hc Key": "us-ny",
    "Clicks": 20288,
    "Applies": 328,
    "Spend": 2341031.72,
    "Hires": 0
  },
  {
    "Currency": "₹",
    "Joveo Country": "United States",
    "Joveo State": "Illinois",
    "Hc Key": "us-il",
    "Clicks": 18287,
    "Applies": 582,
    "Spend": 2311405.86,
    "Hires": 0
  },
  {
    "Currency": "₹",
    "Joveo Country": "United States",
    "Joveo State": "Pennsylvania",
    "Hc Key": "us-pa",
    "Clicks": 15953,
    "Applies": 269,
    "Spend": 1866674.91,
    "Hires": 0
  },
  {
    "Currency": "₹",
    "Joveo Country": "United States",
    "Joveo State": "Georgia",
    "Hc Key": "us-ga",
    "Clicks": 15853,
    "Applies": 468,
    "Spend": 2644271.23,
    "Hires": 0
  },
  {
    "Currency": "₹",
    "Joveo Country": "United States",
    "Joveo State": "North Carolina",
    "Hc Key": "us-nc",
    "Clicks": 12536,
    "Applies": 260,
    "Spend": 1631501.43,
    "Hires": 0
  },
  {
    "Currency": "₹",
    "Joveo Country": "United States",
    "Joveo State": "California",
    "Hc Key": "us-ca",
    "Clicks": 9930,
    "Applies": 368,
    "Spend": 2070652.65,
    "Hires": 0
  },
  {
    "Currency": "₹",
    "Joveo Country": "United States",
    "Joveo State": "Florida",
    "Hc Key": "us-fl",
    "Clicks": 7526,
    "Applies": 238,
    "Spend": 1065372.77,
    "Hires": 0
  },
  {
    "Currency": "₹",
    "Joveo Country": "United States",
    "Joveo State": "Ohio",
    "Hc Key": "us-oh",
    "Clicks": 6138,
    "Applies": 255,
    "Spend": 1026826.4,
    "Hires": 0
  },
  {
    "Currency": "₹",
    "Joveo Country": "United States",
    "Joveo State": "Indiana",
    "Hc Key": "us-in",
    "Clicks": 5685,
    "Applies": 264,
    "Spend": 786643.88,
    "Hires": 0
  },
  {
    "Currency": "₹",
    "Joveo Country": "United States",
    "Joveo State": "Louisiana",
    "Hc Key": "us-la",
    "Clicks": 5499,
    "Applies": 160,
    "Spend": 971470.99,
    "Hires": 0
  },
  {
    "Currency": "₹",
    "Joveo Country": "United States",
    "Joveo State": "Missouri",
    "Hc Key": "us-mo",
    "Clicks": 4899,
    "Applies": 176,
    "Spend": 756264.92,
    "Hires": 0
  },
  {
    "Currency": "₹",
    "Joveo Country": "United States",
    "Joveo State": "New Hampshire",
    "Hc Key": "us-nh",
    "Clicks": 4797,
    "Applies": 71,
    "Spend": 497210.24,
    "Hires": 0
  },
  {
    "Currency": "₹",
    "Joveo Country": "United States",
    "Joveo State": "South Carolina",
    "Hc Key": "us-sc",
    "Clicks": 4279,
    "Applies": 172,
    "Spend": 680997.66,
    "Hires": 0
  },
  {
    "Currency": "₹",
    "Joveo Country": "United States",
    "Joveo State": "Kentucky",
    "Hc Key": "us-ky",
    "Clicks": 3559,
    "Applies": 240,
    "Spend": 714345.61,
    "Hires": 0
  },
  {
    "Currency": "₹",
    "Joveo Country": "United States",
    "Joveo State": "Arkansas",
    "Hc Key": "us-ar",
    "Clicks": 3098,
    "Applies": 192,
    "Spend": 449376.77,
    "Hires": 0
  },
  {
    "Currency": "₹",
    "Joveo Country": "United States",
    "Joveo State": "Connecticut",
    "Hc Key": "us-ct",
    "Clicks": 2873,
    "Applies": 57,
    "Spend": 345979.34,
    "Hires": 0
  },
  {
    "Currency": "₹",
    "Joveo Country": "United States",
    "Joveo State": "Michigan",
    "Hc Key": "us-mi",
    "Clicks": 2763,
    "Applies": 144,
    "Spend": 539198.28,
    "Hires": 0
  },
  {
    "Currency": "₹",
    "Joveo Country": "United States",
    "Joveo State": "Tennessee",
    "Hc Key": "us-tn",
    "Clicks": 2318,
    "Applies": 72,
    "Spend": 304165.45,
    "Hires": 0
  },
  {
    "Currency": "₹",
    "Joveo Country": "United States",
    "Joveo State": "Colorado",
    "Hc Key": "us-co",
    "Clicks": 2240,
    "Applies": 91,
    "Spend": 471763.99,
    "Hires": 0
  },
  {
    "Currency": "₹",
    "Joveo Country": "United States",
    "Joveo State": "Virginia",
    "Hc Key": "us-va",
    "Clicks": 1898,
    "Applies": 162,
    "Spend": 260440.83,
    "Hires": 0
  },
  {
    "Currency": "₹",
    "Joveo Country": "United States",
    "Joveo State": "Maine",
    "Hc Key": "us-me",
    "Clicks": 1888,
    "Applies": 45,
    "Spend": 195831.14,
    "Hires": 0
  },
  {
    "Currency": "₹",
    "Joveo Country": "United States",
    "Joveo State": "Wisconsin",
    "Hc Key": "us-wi",
    "Clicks": 1443,
    "Applies": 68,
    "Spend": 208214,
    "Hires": 0
  },
  {
    "Currency": "₹",
    "Joveo Country": "United States",
    "Joveo State": "Delaware",
    "Hc Key": "us-de",
    "Clicks": 1178,
    "Applies": 50,
    "Spend": 145855.67,
    "Hires": 0
  },
  {
    "Currency": "₹",
    "Joveo Country": "United States",
    "Joveo State": "New Mexico",
    "Hc Key": "us-nm",
    "Clicks": 967,
    "Applies": 53,
    "Spend": 198385.53,
    "Hires": 0
  },
  {
    "Currency": "₹",
    "Joveo Country": "United States",
    "Joveo State": "Iowa",
    "Hc Key": "us-ia",
    "Clicks": 909,
    "Applies": 27,
    "Spend": 189168.14,
    "Hires": 0
  },
  {
    "Currency": "₹",
    "Joveo Country": "United States",
    "Joveo State": "Massachusetts",
    "Hc Key": "us-ma",
    "Clicks": 856,
    "Applies": 17,
    "Spend": 92013.56,
    "Hires": 0
  },
  {
    "Currency": "₹",
    "Joveo Country": "United States",
    "Joveo State": "Montana",
    "Hc Key": "us-mt",
    "Clicks": 517,
    "Applies": 26,
    "Spend": 85147.08,
    "Hires": 0
  },
  {
    "Currency": "₹",
    "Joveo Country": "United States",
    "Joveo State": "Oklahoma",
    "Hc Key": "us-ok",
    "Clicks": 387,
    "Applies": 304,
    "Spend": 31451.92,
    "Hires": 0
  },
  {
    "Currency": "₹",
    "Joveo Country": "United States",
    "Joveo State": "Maryland",
    "Hc Key": "us-md",
    "Clicks": 355,
    "Applies": 49,
    "Spend": 28580.98,
    "Hires": 0
  },
  {
    "Currency": "₹",
    "Joveo Country": "United States",
    "Joveo State": "Washington",
    "Hc Key": "us-wa",
    "Clicks": 341,
    "Applies": 107,
    "Spend": 40706.29,
    "Hires": 0
  },
  {
    "Currency": "₹",
    "Joveo Country": "United States",
    "Joveo State": "Arizona",
    "Hc Key": "us-az",
    "Clicks": 221,
    "Applies": 39,
    "Spend": 6284.59,
    "Hires": 0
  },
  {
    "Currency": "₹",
    "Joveo Country": "United States",
    "Joveo State": "Mississippi",
    "Hc Key": "us-ms",
    "Clicks": 130,
    "Applies": 19,
    "Spend": 14621.41,
    "Hires": 0
  },
  {
    "Currency": "₹",
    "Joveo Country": "United States",
    "Joveo State": "Rhode Island",
    "Hc Key": "us-ri",
    "Clicks": 107,
    "Applies": 22,
    "Spend": 4859.64,
    "Hires": 0
  },
  {
    "Currency": "₹",
    "Joveo Country": "United States",
    "Joveo State": "Washington, D.C.",
    "Hc Key": "us-dc",
    "Clicks": 33,
    "Applies": 2,
    "Spend": 7593.86,
    "Hires": 0
  },
  {
    "Currency": "₹",
    "Joveo Country": "United States",
    "Joveo State": "Kansas",
    "Hc Key": "us-ks",
    "Clicks": 31,
    "Applies": 5,
    "Spend": 7811.36,
    "Hires": 0
  },
  {
    "Currency": "₹",
    "Joveo Country": "United States",
    "Joveo State": "Alaska",
    "Hc Key": "us-ak",
    "Clicks": 11,
    "Applies": 3,
    "Spend": 135.26,
    "Hires": 0
  },
  {
    "Currency": "₹",
    "Joveo Country": "United States",
    "Joveo State": "New Jersey",
    "Hc Key": "us-nj",
    "Clicks": 5,
    "Applies": 0,
    "Spend": 0,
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
  {
    "Date": "2025-12-01",
    "Candidates": 1708040
  },
  {
    "Date": "2025-12-02",
    "Candidates": 1708386
  },
  {
    "Date": "2025-12-03",
    "Candidates": 1708597
  },
  {
    "Date": "2025-12-04",
    "Candidates": 1708740
  },
  {
    "Date": "2025-12-05",
    "Candidates": 1708941
  },
  {
    "Date": "2025-12-06",
    "Candidates": 1709091
  },
  {
    "Date": "2025-12-07",
    "Candidates": 1709183
  },
  {
    "Date": "2025-12-08",
    "Candidates": 1709319
  },
  {
    "Date": "2025-12-09",
    "Candidates": 1709356
  },
  {
    "Date": "2025-12-10",
    "Candidates": 1709546
  },
  {
    "Date": "2025-12-11",
    "Candidates": 1709736
  },
  {
    "Date": "2025-12-12",
    "Candidates": 1709889
  },
  {
    "Date": "2025-12-13",
    "Candidates": 1709998
  },
  {
    "Date": "2025-12-14",
    "Candidates": 1710132
  },
  {
    "Date": "2025-12-15",
    "Candidates": 1710390
  },
  {
    "Date": "2025-12-16",
    "Candidates": 1710568
  },
  {
    "Date": "2025-12-17",
    "Candidates": 1710699
  },
  {
    "Date": "2025-12-18",
    "Candidates": 1710830
  },
  {
    "Date": "2025-12-19",
    "Candidates": 1710946
  },
  {
    "Date": "2025-12-20",
    "Candidates": 1711023
  },
  {
    "Date": "2025-12-21",
    "Candidates": 1711100
  },
  {
    "Date": "2025-12-22",
    "Candidates": 1711203
  },
  {
    "Date": "2025-12-23",
    "Candidates": 1711301
  },
  {
    "Date": "2025-12-24",
    "Candidates": 1711406
  },
  {
    "Date": "2025-12-25",
    "Candidates": 1711456
  },
  {
    "Date": "2025-12-26",
    "Candidates": 1711543
  },
  {
    "Date": "2025-12-27",
    "Candidates": 1711613
  },
  {
    "Date": "2025-12-28",
    "Candidates": 1711712
  },
  {
    "Date": "2025-12-29",
    "Candidates": 1711836
  },
  {
    "Date": "2025-12-30",
    "Candidates": 1711939
  },
  {
    "Date": "2025-12-31",
    "Candidates": 1711993
  }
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


