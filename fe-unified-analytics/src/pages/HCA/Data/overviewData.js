export const CampaignSummaryData = [
  {
    title: "Campaigns",
    id: "campaigns",
    columns: [
      {
        key: "Active Campaigns",
        type: "number",
        value: 28,
      },
      {
        key: "Open Tickets",
        type: "number",
        value: 40,
      }
    ]
  }
]

export const EventSummaryData = [
  {
    title: "Events",
    id: "events",
    columns: [
      {
        key: "Active Campaigns",
        type: "number",
        value: 48,
      },
      {
        key: "Open Tickets",
        type: "number",
        value: 54,
      }
    ]
  }
]

export const LandingPageSummaryData = [
  {
    title: "Landing Pages",
    id: "landing-pages",
    columns: [
      {
        key: "Active Pages",
        type: "number",
        value: 42,
      },
      {
        key: "Orphaned Pages",
        type: "number",
        value: 12,
      },
      {
        key: "Open Tickets",
        type: "number",
        value: 12,
      }
    ]
  }
]

export const OverviewData = [
  {
    "Prev Current": "Previous",
    TotalDivisions: null,
    "TotalDivisions Diff": null,
    TotalHospitals: null,
    "TotalHospitals Diff": null,
    TotalCES: null,
    "TotalCES Diff": null,
  },
  {
    "Prev Current": "Current",
    TotalDivisions: 28,
    "TotalDivisions Diff": -12,
    TotalHospitals: 32,
    "TotalHospitals Diff": 24,
    TotalCES: 57,
    "TotalCES Diff": 12,
  },
];

export const OverviewConfig = {
  showTitle: true,
  title: "Overview",
  prevCurrentKey: "Prev Current",
  parseDiffFromPrevious: false,
  diffType: "normal",
  metrics: [
    {
      title: "Total Divisions",
      metricKey: "TotalDivisions",
      icon: "spend",
      diffKey: "TotalDivisions Diff",
      showDecimal: false,
      showDiffIcon: true,
      diffSuffixText: "behind hiring target"
    },
    {
      title: "Total Hospitals",
      metricKey: "TotalHospitals",
      icon: "clicks-outlined",
      diffKey: "TotalHospitals Diff",
      showDiffIcon: true,
      showDecimal: false,
      diffSuffixText: "behind hiring target"
    },
    {
      title: "Total CES",
      metricKey: "TotalCES",
      icon: "jobs",
      diffKey: "TotalCES Diff",
      showDecimal: false,
      showDiffIcon: false,
      diffSuffixText: "not meeting goals"
    },
  ],
};

export const PerformanceOverviewData = [
  {
    "Prev Current": "Previous",
    Date: "2025-07-18",
    "Total Attendees": 2145,
    Applications: 134,
    Hires: 36,
  },
  {
    "Prev Current": "Previous",
    Date: "2025-07-19",
    "Total Attendees": 2801,
    Applications: 200,
    Hires: 35,
  },
  {
    "Prev Current": "Previous",
    Date: "2025-07-20",
    "Total Attendees": 2838,
    Applications: 142,
    Hires: 31,
  },
  {
    "Prev Current": "Previous",
    Date: "2025-07-21",
    "Total Attendees": 3198,
    Applications: 118,
    Hires: 30,
  },
  {
    "Prev Current": "Previous",
    Date: "2025-07-22",
    "Total Attendees": 3649,
    Applications: 101,
    Hires: 36,
  },
  {
    "Prev Current": "Previous",
    Date: "2025-07-23",
    "Total Attendees": 4118,
    Applications: 158,
    Hires: 46,
  },
  {
    "Prev Current": "Previous",
    Date: "2025-07-24",
    "Total Attendees": 4873,
    Applications: 152,
    Hires: 36,
  },
  {
    "Prev Current": "Current",
    Date: "2025-07-25",
    "Total Attendees": 5784,
    Applications: 156,
    Hires: 31,
  },
  {
    "Prev Current": "Current",
    Date: "2025-07-26",
    "Total Attendees": 5266,
    Applications: 150,
    Hires: 33,
  },
  {
    "Prev Current": "Current",
    Date: "2025-07-27",
    "Total Attendees": 5831,
    Applications: 172,
    Hires: 34,
  },
  {
    "Prev Current": "Current",
    Date: "2025-07-28",
    "Total Attendees": 5811,
    Applications: 187,
    Hires: 31,
  },
  {
    "Prev Current": "Current",
    Date: "2025-07-29",
    "Total Attendees": 4419,
    Applications: 147,
    Hires: 25,
  },
  {
    "Prev Current": "Current",
    Date: "2025-07-30",
    "Total Attendees": 1398,
    Applications: 466,
    Hires: 19,
  },
  {
    "Prev Current": "Current",
    Date: "2025-07-31",
    "Total Attendees": 700,
    Applications: 117,
    Hires: 6,
  },
];

export const PerformanceOverviewConfig = {
  showTitle: true,
  title: "Performance overview",
  descriptionSuffix: " from previous period",
  iconHeight: 24,
  iconWidth: 24,
  isDiffIconRequired: true,
  descriptionDefaultText: "No change from previous period",
  parseDiffFromPrevious: true,
  prevCurrentKey: "Prev Current",
  xAxisKey: "Date",
  dataConfig: [
    {
      title: "Total Attendees",
      key: "Total Attendees",
      type: "number",
      diffType: "reverse",
      parseType: "sum",
    },
    {
      title: "Applications",
      key: "Applications",
      type: "number",
      diffType: "reverse",
      parseType: "sum",
    },
    {
      title: "Hires",
      key: "Hires",
      type: "number",
      diffType: "reverse",
      parseType: "sum",
    },
  ],
  orientation: "vertical",
};

export const WorkfrontData = [
  {
    Status: "Open",
    Value: 12,
    "Value Percent": 35,
  },
  {
    Status: "In Progress",
    Value: 8,
    "Value Percent": 25,
  },
  {
    Status: "Completed",
    Value: 5,
    "Value Percent": 25,
  },
  {
    Status: "Overdue",
    Value: 8,
    "Value Percent": 15,
  },
];

export const WorkfrontConfig = {
  showTitle: true,
  showSubtitle: true,
  title: "Workfront Tickets",
  subTitle:
    "On average, a candidate engagement specialist handles 24 tickets, with 8 exceeding this average.",
  optionSelection: true,
  colors: ["#525DC2", "#FDD835", "#4CAF50", "#E35141"],
  valueKey: "Value",
  columnKey: "Status",
  orientation: "horizontal",
};

export const PerformanceData = {
  campaign: [
    {
      title: "FL NurseCon",
      Applications: 100,
      RSVPs: 100,
      Leads: 100,
      Hires: 42,
      "Cost per RSVP": 100,
      "Cost per Lead": 100,
    },
    {
      title: "FL NurseCon",
      Applications: 100,
      RSVPs: 100,
      Leads: 100,
      Hires: 42,
      "Cost per RSVP": 100,
      "Cost per Lead": 100,
    },
    {
      title: "TX Health",
      Applications: 85,
      RSVPs: 95,
      Leads: 90,
      Hires: 30,
      "Cost per RSVP": 100,
      "Cost per Lead": 100,
    },
    {
      title: "GA MedFair",
      Applications: 78,
      RSVPs: 88,
      Leads: 82,
      Hires: 30,
      "Cost per RSVP": 100,
      "Cost per Lead": 100,
    },
    {
      title: "SoCal RNs",
      Applications: 92,
      RSVPs: 102,
      Leads: 95,
      Hires: 30,
      "Cost per RSVP": 115,
      "Cost per Lead": 125,
    },
    {
      title: "ICU Heroes",
      Applications: 88,
      RSVPs: 98,
      Leads: 92,
      Hires: 34,
      "Cost per RSVP": 108,
      "Cost per Lead": 118,
    },
    {
      title: "PharmJobs",
      Applications: 76,
      RSVPs: 86,
      Leads: 80,
      Hires: 34,
      "Cost per RSVP": 102,
      "Cost per Lead": 112,
    },
    {
      title: "SurgTech Now",
      Applications: 94,
      RSVPs: 104,
      Leads: 98,
      Hires: 36,
      "Cost per RSVP": 118,
      "Cost per Lead": 128,
    },
  ],
  platform: [
    {
      title: "Facebook",
      applications: 100,
      rsvps: 100,
      leads: 100,
      hires: 42,
    },
    {
      title: "Meta",
      applications: 100,
      rsvps: 100,
      leads: 100,
      hires: 42,
    },
    {
      title: "LinkedIn",
      applications: 100,
      rsvps: 100,
      leads: 100,
      hires: 42,
    },
    {
      title: "Twitter",
      applications: 100,
      rsvps: 100,
      leads: 100,
      hires: 42,
    },
    {
      title: "Spotify",
      applications: 100,
      rsvps: 100,
      leads: 100,
      hires: 42,
    },
  ],
};

export const PerformanceConfig = {
  showTitle: true,
  title: "Performance",
  optionSelection: true,
  filterOptions: [
    {
      title: "Campaign",
      key: "campaign",
      options: [
        {
          title: "Applications",
          key: "Applications",
        },
        {
          title: "RSVPs",
          key: "RSVPs",
        },
        {
          title: "Leads",
          key: "Leads",
        },
        {
          title: "Hires",
          key: "Hires",
        },
        {
          title: "Cost per RSVP",
          key: "Cost per RSVP",
        },
        {
          title: "Cost per Lead",
          key: "Cost per Lead",
        },
      ],
    },
    {
      title: "Platform",
      key: "platform",
      options: [
        {
          title: "Applications",
          key: "applications",
        },
        {
          title: "RSVPs",
          key: "rsvps",
        },
        {
          title: "Leads",
          key: "leads",
        },
        {
          title: "Hires",
          key: "hires",
        },
      ],
    },
  ],
  orientation: "horizontal",
};

export const SourceAttributionData = [
  {
    title: "Social",
    applications: 245,
    rsvps: 189,
    leads: 156,
    hires: 42,
    "Cost per RSVP": 87,
    "Cost per Lead": 134,
    color: "#7681E8",
  },
  {
    title: "Programmatic",
    applications: 312,
    rsvps: 267,
    leads: 198,
    hires: 67,
    "Cost per RSVP": 124,
    "Cost per Lead": 167,
    color: "#649EF5",
  },
  {
    title: "Offline",
    applications: 178,
    rsvps: 145,
    leads: 123,
    hires: 38,
    "Cost per RSVP": 156,
    "Cost per Lead": 182,
    color: "#83B2F9",
  },
  {
    title: "QR",
    applications: 89,
    rsvps: 67,
    leads: 54,
    hires: 23,
    "Cost per RSVP": 203,
    "Cost per Lead": 251,
    color: "#59CEE0",
  },
  {
    title: "Other",
    applications: 134,
    rsvps: 98,
    leads: 76,
    hires: 31,
    "Cost per RSVP": 178,
    "Cost per Lead": 231,
    color: "#7CE0F0",
  },
];

export const SourceAttributionConfig = {
  showTitle: true,
  title: "Source Attribution",
  optionSelection: true,
  metricOptions: [
    {
      title: "Applications",
      key: "applications",
    },
    {
      title: "RSVPs",
      key: "rsvps",
    },
    {
      title: "Leads",
      key: "leads",
    },
    {
      title: "Hires",
      key: "hires",
    },
    {
      title: "Cost per RSVP",
      key: "Cost per RSVP",
    },
    {
      title: "Cost per Lead",
      key: "Cost per Lead",
    },
  ],
  orientation: "horizontal",
};

export const HiringFunnelData = [
  {
    Metric: "Visitors",
    SortBy: 0,
    Values: 22000,
    "Conversion from previous state": null,
    "Drop from previous state": null,
  },
  {
    Metric: "Leads",
    SortBy: 1,
    Values: 8000,
    "Conversion from previous state": "36.36%",
    "Drop from previous state": "64%",
  },
  {
    Metric: "Application start",
    SortBy: 2,
    Values: 1123,
    "Conversion from previous state": "14.04%",
    "Drop from previous state": "86%",
  },
  {
    Metric: "Application finish",
    SortBy: 3,
    Values: 445,
    "Conversion from previous state": "39.63%",
    "Drop from previous state": "60%",
  },
  {
    Metric: "Interview",
    SortBy: 4,
    Values: 248,
    "Conversion from previous state": "55.73%",
    "Drop from previous state": "44%",
  },
  {
    Metric: "Hire",
    SortBy: 5,
    Values: 198,
    "Conversion from previous state": "79.84%",
    "Drop from previous state": "20%",
  },
];

export const HiringFunnelConfig = {
  showTitle: true,
  showLogScale: false,
  title: "Hiring funnel",
  viewMore: true,
  dataConfig: {
    titleKey: "Metric",
    statKey: "Values",
    conversionKey: "Conversion from previous state",
    dropKey: "Drop from previous state",
  },
  viewMoreDisabled: false,
  showLogScale: true,
};

export const BreakdownByData = [
  {
    "Performance Breakdown Segments":
      "Joveo | Cielo | Inova Health | Google | Google Display | RN | Local | Keyword Targeting Display | Traffic Based Optimisation",
    Currency: "$",
    Impressions: 45652,
    Clicks: 417,
    "CTR (%)": "0.91%",
    Conversions: 0,
    "Total Spend": 124.44999999999999,
    CPC: 0.3,
    CPM: 2.73,
    "Cost per Conversion": null,
  },
  {
    "Performance Breakdown Segments":
      "Joveo | Cielo | Inova Health | Google | Google Display | RN PCU | - | Demographic & Interests | Traffic Based Optimisation",
    Currency: "$",
    Impressions: 21235,
    Clicks: 250,
    "CTR (%)": "1.18%",
    Conversions: 0,
    "Total Spend": 43.49,
    CPC: 0.17,
    CPM: 2.05,
    "Cost per Conversion": null,
  },
  {
    "Performance Breakdown Segments":
      "Joveo | Cielo | Inova Health | Google | Google Display | AH | Local | Demographic & Interests | Reach Based Optimisation",
    Currency: "$",
    Impressions: 12066,
    Clicks: 16,
    "CTR (%)": "0.13%",
    Conversions: 0,
    "Total Spend": 24.23,
    CPC: 1.51,
    CPM: 2.01,
    "Cost per Conversion": null,
  },
  {
    "Performance Breakdown Segments":
      "Joveo | Cielo | Inova Health | Google | Google Display | AH | Non Local | Keyword Targeting Display | Conversion Based Optimisation",
    Currency: "$",
    Impressions: 5102,
    Clicks: 122,
    "CTR (%)": "2.39%",
    Conversions: 0,
    "Total Spend": 330.44,
    CPC: 2.71,
    CPM: 64.77,
    "Cost per Conversion": null,
  },
  {
    "Performance Breakdown Segments":
      "Joveo | Cielo | Inova Health | LinkedIn | Sponsored Content | AH | Non Local | Competitor's Employees | Traffic Based Optimisation",
    Currency: "$",
    Impressions: 1869,
    Clicks: 38,
    "CTR (%)": "2.03%",
    Conversions: 0,
    "Total Spend": 94.79,
    CPC: 2.49,
    CPM: 50.72,
    "Cost per Conversion": null,
  },
  {
    "Performance Breakdown Segments":
      "Joveo | Cielo | Inova Health | LinkedIn | Sponsored Content | AH | Local | Competitor's Employees | Traffic Based Optimisation",
    Currency: "$",
    Impressions: 1625,
    Clicks: 24,
    "CTR (%)": "1.48%",
    Conversions: 0,
    "Total Spend": 88.6,
    CPC: 3.69,
    CPM: 54.52,
    "Cost per Conversion": null,
  },
  {
    "Performance Breakdown Segments":
      "Joveo | Cielo | Inova Health | LinkedIn | Sponsored Content | AH | Non Local | Relevant Job Titles | Traffic Based Optimisation",
    Currency: "$",
    Impressions: 1349,
    Clicks: 21,
    "CTR (%)": "1.56%",
    Conversions: 0,
    "Total Spend": 48,
    CPC: 2.29,
    CPM: 35.58,
    "Cost per Conversion": null,
  },
  {
    "Performance Breakdown Segments":
      "Joveo | Cielo | Inova Health | LinkedIn | Sponsored Content | AH | Local | Relevant Job Titles | Traffic Based Optimisation",
    Currency: "$",
    Impressions: 1269,
    Clicks: 27,
    "CTR (%)": "2.13%",
    Conversions: 0,
    "Total Spend": 48.84,
    CPC: 1.81,
    CPM: 38.49,
    "Cost per Conversion": null,
  },
  {
    "Performance Breakdown Segments":
      "Joveo | Cielo | Inova Health | Google | Google Display | RN | Non Local | Keyword Targeting Display | Conversion Based Optimisation",
    Currency: "$",
    Impressions: 1167,
    Clicks: 59,
    "CTR (%)": "5.06%",
    Conversions: 2,
    "Total Spend": 341.09,
    CPC: 5.78,
    CPM: 292.28,
    "Cost per Conversion": 170.55,
  },
  {
    "Performance Breakdown Segments":
      "Joveo | Cielo | Inova Health | LinkedIn | Sponsored Content | RN | Non Local | Relevant Job Titles | Traffic Based Optimisation",
    Currency: "$",
    Impressions: 1043,
    Clicks: 16,
    "CTR (%)": "1.53%",
    Conversions: 0,
    "Total Spend": 27.95,
    CPC: 1.75,
    CPM: 26.8,
    "Cost per Conversion": null,
  },
  {
    "Performance Breakdown Segments":
      "Joveo | Cielo | Inova Health | Google | Google Display | RN | Local | Demographic & Interests | Conversion Based Optimisation",
    Currency: "$",
    Impressions: 970,
    Clicks: 27,
    "CTR (%)": "2.78%",
    Conversions: 0,
    "Total Spend": 95.43,
    CPC: 3.53,
    CPM: 98.38,
    "Cost per Conversion": null,
  },
  {
    "Performance Breakdown Segments":
      "Joveo | Cielo | Inova Health | LinkedIn | Sponsored Content | RN | Local | Relevant Job Titles | Traffic Based Optimisation",
    Currency: "$",
    Impressions: 914,
    Clicks: 22,
    "CTR (%)": "2.41%",
    Conversions: 0,
    "Total Spend": 32.55,
    CPC: 1.48,
    CPM: 35.61,
    "Cost per Conversion": null,
  },
  {
    "Performance Breakdown Segments":
      "Joveo | Cielo | Inova Health | LinkedIn | Sponsored Content | RN | Non Local | Competitor's Employees | Traffic Based Optimisation",
    Currency: "$",
    Impressions: 856,
    Clicks: 8,
    "CTR (%)": "0.93%",
    Conversions: 0,
    "Total Spend": 26.16,
    CPC: 3.27,
    CPM: 30.56,
    "Cost per Conversion": null,
  },
  {
    "Performance Breakdown Segments":
      "Joveo | Cielo | Inova Health | Google | Google Display | AH | Local | Keyword Targeting Display | Conversion Based Optimisation",
    Currency: "$",
    Impressions: 608,
    Clicks: 25,
    "CTR (%)": "4.11%",
    Conversions: 0,
    "Total Spend": 117.94,
    CPC: 4.72,
    CPM: 193.98,
    "Cost per Conversion": null,
  },
  {
    "Performance Breakdown Segments":
      "Joveo | Cielo | Inova Health | Google | Google Display | AH | Non Local | Demographic & Interests | Conversion Based Optimisation",
    Currency: "$",
    Impressions: 560,
    Clicks: 28,
    "CTR (%)": "5.00%",
    Conversions: 0,
    "Total Spend": 106.91,
    CPC: 3.82,
    CPM: 190.91,
    "Cost per Conversion": null,
  },
  {
    "Performance Breakdown Segments":
      "Joveo | Cielo | Inova Health | Google | Google Search | AH | Non Local | Search | Conversion Based Optimisation",
    Currency: "$",
    Impressions: 501,
    Clicks: 40,
    "CTR (%)": "7.98%",
    Conversions: 4,
    "Total Spend": 292.17,
    CPC: 7.3,
    CPM: 583.17,
    "Cost per Conversion": 73.04,
  },
  {
    "Performance Breakdown Segments":
      "Joveo | Cielo | Inova Health | LinkedIn | Sponsored Content | RN | Local | Competitor's Employees | Traffic Based Optimisation",
    Currency: "$",
    Impressions: 450,
    Clicks: 6,
    "CTR (%)": "1.33%",
    Conversions: 0,
    "Total Spend": 16.39,
    CPC: 2.73,
    CPM: 36.42,
    "Cost per Conversion": null,
  },
  {
    "Performance Breakdown Segments":
      "Joveo | Cielo | Inova Health | Google | Google Search | RN | Local | Search | Conversion Based Optimisation",
    Currency: "$",
    Impressions: 399,
    Clicks: 27,
    "CTR (%)": "6.77%",
    Conversions: 2,
    "Total Spend": 279.65999999999997,
    CPC: 10.36,
    CPM: 700.9,
    "Cost per Conversion": 139.83,
  },
  {
    "Performance Breakdown Segments":
      "Joveo | Cielo | Inova Health | Google | Google Search | AH | Local | Search | Conversion Based Optimisation | Target CPA",
    Currency: "$",
    Impressions: 239,
    Clicks: 13,
    "CTR (%)": "5.44%",
    Conversions: 0,
    "Total Spend": 51.480000000000004,
    CPC: 3.96,
    CPM: 215.4,
    "Cost per Conversion": null,
  },
  {
    "Performance Breakdown Segments":
      "Joveo | Cielo | Inova Health | Google | Google Search | AH | Local | Search | Conversion Based Optimisation",
    Currency: "$",
    Impressions: 236,
    Clicks: 27,
    "CTR (%)": "11.44%",
    Conversions: 1,
    "Total Spend": 173.48000000000002,
    CPC: 6.43,
    CPM: 735.08,
    "Cost per Conversion": 173.48,
  },
  {
    "Performance Breakdown Segments":
      "Joveo | Cielo | Inova Health | Google | Google Search | RN | Non Local | Search | Conversion Based Optimisation",
    Currency: "$",
    Impressions: 233,
    Clicks: 54,
    "CTR (%)": "23.18%",
    Conversions: 3,
    "Total Spend": 247.63,
    CPC: 4.59,
    CPM: 1062.79,
    "Cost per Conversion": 82.54,
  },
  {
    "Performance Breakdown Segments":
      "Joveo | Cielo | Inova Health | Meta | All Meta | AH | Local | Demographic & Interests | Conversion Based Optimisation",
    Currency: "$",
    Impressions: 232,
    Clicks: 1,
    "CTR (%)": "0.43%",
    Conversions: 0,
    "Total Spend": 10.86,
    CPC: 10.86,
    CPM: 46.81,
    "Cost per Conversion": null,
  },
  {
    "Performance Breakdown Segments":
      "Joveo | Cielo | Inova Health | Meta | All Meta | AH | Non Local | Demographic & Interests | Traffic Based Optimisation",
    Currency: "$",
    Impressions: 206,
    Clicks: 4,
    "CTR (%)": "1.94%",
    Conversions: 0,
    "Total Spend": 4.35,
    CPC: 1.09,
    CPM: 21.12,
    "Cost per Conversion": null,
  },
  {
    "Performance Breakdown Segments":
      "Joveo | Cielo | Inova Health | Meta | All Meta | AH | Local | Competitor Geofencing | Traffic Based Optimisation",
    Currency: "$",
    Impressions: 77,
    Clicks: 2,
    "CTR (%)": "2.60%",
    Conversions: 0,
    "Total Spend": 1.9800000000000002,
    CPC: 0.99,
    CPM: 25.71,
    "Cost per Conversion": null,
  },
  {
    "Performance Breakdown Segments":
      "Joveo | Cielo | Inova Health | Google | Google Search | RN PCU | - | Search | Conversion Based Optimisation",
    Currency: "$",
    Impressions: 53,
    Clicks: 0,
    "CTR (%)": "0.00%",
    Conversions: 0,
    "Total Spend": 0,
    CPC: null,
    CPM: 0,
    "Cost per Conversion": null,
  },
  {
    "Performance Breakdown Segments":
      "Joveo | Cielo | Inova Health | Google | Google Search | AH Brand | Local | Search | Conversion Based Optimisation",
    Currency: "$",
    Impressions: 45,
    Clicks: 12,
    "CTR (%)": "26.67%",
    Conversions: 0,
    "Total Spend": 76.4,
    CPC: 6.37,
    CPM: 1697.78,
    "Cost per Conversion": null,
  },
  {
    "Performance Breakdown Segments":
      "Joveo | Cielo | Inova Health | Google | Google Search | RN Brand | - | Search | Conversion Based Optimisation",
    Currency: "$",
    Impressions: 22,
    Clicks: 7,
    "CTR (%)": "31.82%",
    Conversions: 1,
    "Total Spend": 68.66,
    CPC: 9.81,
    CPM: 3120.91,
    "Cost per Conversion": 68.66,
  },
  {
    "Performance Breakdown Segments":
      "Joveo | Cielo | Inova Health | Meta | All Meta | AH | Non Local | Competitor Geofencing | Traffic Based Optimisation",
    Currency: "$",
    Impressions: 17,
    Clicks: 0,
    "CTR (%)": "0.00%",
    Conversions: 0,
    "Total Spend": 0,
    CPC: null,
    CPM: 0,
    "Cost per Conversion": null,
  },
  {
    "Performance Breakdown Segments":
      "Joveo | Cielo | Inova Health | Google | Google Search | AH Brand | Non Local | Search | Conversion Based Optimisation",
    Currency: "$",
    Impressions: 8,
    Clicks: 2,
    "CTR (%)": "25.00%",
    Conversions: 0,
    "Total Spend": 10.02,
    CPC: 5.01,
    CPM: 1252.5,
    "Cost per Conversion": null,
  },
];

export const BreakdownByConfig = {
  showTitle: true,
  title: "Performance breakdown by",
  optionSelection: true,
  columns: [
    {
      title: "$$1",
      key: "$$1",
    },
    {
      title: "Impressions",
      key: "Impressions",
      type: "number",
    },
    {
      title: "Clicks",
      key: "Clicks",
      type: "number",
    },
    {
      title: "CPC",
      key: "CPC",
      type: "currency",
    },
    {
      title: "CTR",
      key: "CTR (%)",
      type: "percentage",
    },
    {
      title: "Conversions",
      key: "Conversions",
      type: "number",
    },
    {
      title: "Cost per Conversion",
      key: "Cost per Conversion",
      type: "currency",
    },
    {
      title: "CPM",
      key: "CPM",
      type: "currency",
    },
    {
      title: "Total Spend",
      key: "Total Spend",
      type: "currency",
    },
  ],
  filterTargets: [
    {
      globalKey: "performanceBreakdownBy",
      localKey: "entity",
    },
    {
      globalKey: "campaigns",
      localKey: "campaigns",
    },
  ],
  filters: [
    {
      name: "entity",
      type: "trigger",
      updateKey: "performanceBreakdownBy",
      segmentUpdateKey: "performanceBreakdownSegment",
      optionIdKey: "key",
      optionValueKey: "value",
      getOptionsFromFilters: true,
      optionsKey: "campaigns",
    },
  ],
};

export const DivisionPerformanceAlertData = [
  {
    Division: "Texas",
    Target: 40,
    Current: 20,
  },
  {
    Division: "Georgia",
    Target: 40,
    Current: 25,
  },
  {
    Division: "Utah",
    Target: 50,
    Current: 35,
  },
  {
    Division: "Tennessee",
    Target: 50,
    Current: 30,
  },
  {
    Division: "Florida",
    Target: 30,
    Current: 20,
  },
];

export const DivisionPerformanceAlertConfig = {
  showTitle: true,
  showSubtitle: true,
  width: "200px",
  title: "Division Performance Alert",
  subTitle:
    "Texas Division is 67 hires behind target, followed by Georgia (43) and Tennesse (38)",
  subTitleHeading: "3 of 21 Divisions Below Q2 Hiring Target",
  colors: ["#3f51b5", "#2196f3"],
  valueKeys: ["Target", "Current"],
  columnKey: "Division",
  orientation: "horizontal",
};

export const CESTeamResourceData = [
  {
    Name: "Lisa Rodriguez",
    Value: 15,
  },
  {
    Name: "William Seed",
    Value: 12,
  },
  {
    Name: "Emma Watson",
    Value: 10,
  },
  {
    Name: "Others",
    Value: 7.2,
  },
];

export const CESTeamResourceConfig = {
  showTitle: true,
  showSubtitle: true,
  title: "CES Team Resource Allocation",
  subTitle: `
    <span style="color: #6b7280; font-weight: 600; font-size: 14px;">2 CES Specialists</span> 
    managing 67% more active campaigns than team average. 
    <span style="color: #e53935; font-weight: 500; font-size: 14px;">Lisa Rodriguez (15)</span> and 
    <span style="color: #e53935; font-weight: 500; font-size: 14px;">William Seed (12)</span> vs 
    <span style="color: #6b7280; font-weight: 600; font-size: 14px;">7.2 Average</span>. 
    High Workloads correlates with 18% high cost-per-hire.
  `,
  colors: ["#59CEE0", "#649EF5", "#7681E8", "#A0AEC0"],
  valueKey: "Value",
  columnKey: "Name",
  width: "200px",
  orientation: "horizontal",
};

export const HardToFillData = [
  {
    Role: "Nursing",
    Positions: 12,
  },
  {
    Role: "Image Tech",
    Positions: 8,
  },
  {
    Role: "Pharmacy",
    Positions: 11,
  },
  {
    Role: "Other Roles",
    Positions: 16,
  },
];

export const HardToFillConfig = {
  showTitle: true,
  showSubtitle: true,
  title: "Hard-to-Fill Prediction Alert",
  subTitleHeading: "Early Indicators",
  subTitle: `
  <span style="color: #6b7280; font-weight: 600; font-size: 14px;">8 divisions</span> 
  show early indicators for 
  <span style="color: #e53935; font-weight: 500; font-size: 14px;">47 positions</span> 
  likely to become hard-to-fill. 
  North Carolina <span style="color: #6b7280; font-weight: 500; font-size: 14px;">(12 nursing)</span>, 
  Virginia <span style="color: #6b7280; font-weight: 500; font-size: 14px;">(8 imaging tech)</span>, 
  South Carolina <span style="color: #6b7280; font-weight: 500; font-size: 14px;">(11 pharmacy)</span>.
`,
  colors: ["#59CEE0", "#649EF5", "#7681E8", "#A0AEC0"],
  legendsSuffix: "positions",
  valueKey: "Positions",
  columnKey: "Role",
  orientation: "horizontal",
};

export const CrossDivisionData = [
  {
    Division: "Texas",
    Cost: 200,
  },
  {
    Division: "Georgia",
    Cost: 180,
  },
  {
    Division: "Utah",
    Cost: 220,
  },
  {
    Division: "Tennessee",
    Cost: 210,
  },
  {
    Division: "Florida",
    Cost: 240,
  },
];

export const CrossDivisionConfig = {
  showTitle: true,
  showSubtitle: true,
  title: "Cross-Division Budget Optimization",
  subTitleHeading: "Optimization Insights",
  colors: ["#6E78D9"],
  subTitle: `
    <span style="color: #388E3C; font-weight: 600; font-size: 14px;">Facebook delivers 23% lower CPA than LinkedIn</span> 
    across Nursing campaigns. Florida ($156 cost-per-hire) vs 
    North Carolina ($378). 
    Reallocate $47K LinkedIn→Facebook for <span style="color: #388E3C; font-weight: 600; font-size: 14px;">73 additional hires quarterly</span>.
  `,
  valueKey: "Cost",
  seriesName: "Cost per Hire (Lower the better)",
  columnKey: "Division",
  orientation: "horizontal",
};

export const BreadownByTableData = {
  title: "Breakdown by",
  filters: ["Division", "Hospital"],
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
      key: "Current (Target)",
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
      key: "Avg Time to Hire",
      type: "text",
    },
    {
      key: "Critical Roles",
      type: "text",
    },
  ],
  rows: [
    [
      "Florida Nurses Career Fair",
      25,
      "32 (45)",
      "23%",
      "Behind",
      78,
      "34 Days",
      "ICU Nurses, General...",
    ],
    [
      "Midwest Healthcare Mixer",
      12,
      "29 (31)",
      "75%",
      "On-Track",
      85,
      "52 Days",
      "None",
    ],
    [
      "Piedmont Hospital Hiring Event",
      21,
      "17 (20)",
      "48%",
      "Critical",
      94,
      "44 Days",
      "ICU Nurses, General...",
    ],
    [
      "National Allied Health Job Expo",
      21,
      "17 (20)",
      "73%",
      "Critical",
      94,
      "44 Days",
      "ICU Nurses, General...",
    ],
    [
      "Texas Division Q4 Hiring Initiative",
      21,
      "17 (20)",
      "23%",
      "Critical",
      94,
      "44 Days",
      "ICU Nurses, General...",
    ],
  ],
};
