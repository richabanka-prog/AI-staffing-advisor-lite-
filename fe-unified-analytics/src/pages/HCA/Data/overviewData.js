export const CampaignSummaryData = [
  {
    title: "Campaigns",
    id: "campaigns",
    columns: [
      {
        key: "Active Campaigns",
        type: "number",
        value: 84,
      },
      {
        key: "Open Tickets",
        type: "number",
        value: 33,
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
        key: "Active Events",
        type: "number",
        value: 164,
      },
      {
        key: "Open Tickets",
        type: "number",
        value: 27,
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
        value: 142,
      },
      {
        key: "Orphaned Pages",
        type: "number",
        value: 78,
      },
      {
        key: "Open Tickets",
        type: "number",
        value: 20,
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
    TotalDivisions: 14,
    "TotalDivisions Diff": -2,
    TotalHospitals: 190,
    "TotalHospitals Diff": 5,
    TotalCES: 23,
    "TotalCES Diff": 1,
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
      diffSuffixText: "behind hiring target",
      isNormalDiff: true,
    },
    {
      title: "Total Hospitals",
      metricKey: "TotalHospitals",
      icon: "clicks-outlined",
      diffKey: "TotalHospitals Diff",
      showDiffIcon: true,
      showDecimal: false,
      diffSuffixText: "new facilities added",
      isNormalDiff: true,
    },
    {
      title: "Total CES",
      metricKey: "TotalCES",
      icon: "jobs",
      diffKey: "TotalCES Diff",
      showDecimal: false,
      showDiffIcon: false,
      diffSuffixText: "new specialist hired",
      isNormalDiff: true,
    },
  ],
};

export const PerformanceOverviewData = [
  {
    "Prev Current": "Previous",
    Date: "2025-07-18",
    "Total Attendees": 1845,
    Applications: 1134,
    Hires: 298,
  },
  {
    "Prev Current": "Previous",
    Date: "2025-07-19",
    "Total Attendees": 2201,
    Applications: 1456,
    Hires: 312,
  },
  {
    "Prev Current": "Previous",
    Date: "2025-07-20",
    "Total Attendees": 1967,
    Applications: 1287,
    Hires: 289,
  },
  {
    "Prev Current": "Previous",
    Date: "2025-07-21",
    "Total Attendees": 2134,
    Applications: 1698,
    Hires: 334,
  },
  {
    "Prev Current": "Previous",
    Date: "2025-07-22",
    "Total Attendees": 2389,
    Applications: 1143,
    Hires: 278,
  },
  {
    "Prev Current": "Previous",
    Date: "2025-07-23",
    "Total Attendees": 2876,
    Applications: 1124,
    Hires: 398,
  },
  {
    "Prev Current": "Previous",
    Date: "2025-07-24",
    "Total Attendees": 3145,
    Applications: 2987,
    Hires: 367,
  },
  {
    "Prev Current": "Current",
    Date: "2025-07-25",
    "Total Attendees": 3421,
    Applications: 1773,
    Hires: 380,
  },
  {
    "Prev Current": "Current",
    Date: "2025-07-26",
    "Total Attendees": 2967,
    Applications: 1692,
    Hires: 359,
  },
  {
    "Prev Current": "Current",
    Date: "2025-07-27",
    "Total Attendees": 3234,
    Applications: 1830,
    Hires: 390,
  },
  {
    "Prev Current": "Current",
    Date: "2025-07-28",
    "Total Attendees": 3187,
    Applications: 1944,
    Hires: 410,
  },
  {
    "Prev Current": "Current",
    Date: "2025-07-29",
    "Total Attendees": 2876,
    Applications: 1659,
    Hires: 357,
  },
  {
    "Prev Current": "Current",
    Date: "2025-07-30",
    "Total Attendees": 1567,
    Applications: 2115,
    Hires: 451,
  },
  {
    "Prev Current": "Current",
    Date: "2025-07-31",
    "Total Attendees": 987,
    Applications: 1476,
    Hires: 287,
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
      diffType: "normal",
      parseType: "sum",
    },
    {
      title: "Applications",
      key: "Applications",
      type: "number",
      diffType: "normal",
      parseType: "sum",
    },
    {
      title: "Hires",
      key: "Hires",
      type: "number",
      diffType: "normal",
      parseType: "sum",
    },
  ],
  orientation: "vertical",
};

export const WorkfrontData = [
  {
    Status: "Open",
    Value: 78,
    "Value Percent": 42,
  },
  {
    Status: "In Progress",
    Value: 56,
    "Value Percent": 30,
  },
  {
    Status: "Completed",
    Value: 34,
    "Value Percent": 18,
  },
  {
    Status: "Overdue",
    Value: 18,
    "Value Percent": 10,
  },
];

export const WorkfrontConfig = {
  showTitle: true,
  showSubtitle: true,
  title: "Workfront tickets",
  subTitle:
    "On average, a candidate engagement specialist handles 14 tickets, with 5 specialists exceeding this average by 35%.",
  optionSelection: true,
  colors: ["#525DC2", "#FDD835", "#4CAF50", "#E35141"],
  valueKey: "Value",
  columnKey: "Status",
  orientation: "horizontal",
};

export const PerformanceData = {
  campaign: [
    {
      title: "TX Nursing Summit",
      Applications: 1247,
      RSVPs: 2156,
      Leads: 1389,
      Hires: 187,
      "Cost per RSVP": 34,
      "Cost per Lead": 52,
    },
    {
      title: "FL Health Fair",
      Applications: 967,
      RSVPs: 1834,
      Leads: 1124,
      Hires: 142,
      "Cost per RSVP": 28,
      "Cost per Lead": 46,
    },
    {
      title: "Gulf Coast RN",
      Applications: 834,
      RSVPs: 1567,
      Leads: 987,
      Hires: 123,
      "Cost per RSVP": 31,
      "Cost per Lead": 49,
    },
    {
      title: "Central TX Med",
      Applications: 1156,
      RSVPs: 2089,
      Leads: 1298,
      Hires: 168,
      "Cost per RSVP": 29,
      "Cost per Lead": 44,
    },
    {
      title: "NC Health Unite",
      Applications: 789,
      RSVPs: 1456,
      Leads: 892,
      Hires: 108,
      "Cost per RSVP": 37,
      "Cost per Lead": 58,
    },
    {
      title: "VA Health Expo",
      Applications: 1034,
      RSVPs: 1923,
      Leads: 1167,
      Hires: 154,
      "Cost per RSVP": 26,
      "Cost per Lead": 42,
    },
    {
      title: "TN Valley Fair",
      Applications: 876,
      RSVPs: 1634,
      Leads: 1023,
      Hires: 132,
      "Cost per RSVP": 33,
      "Cost per Lead": 51,
    },
    {
      title: "South Atlantic",
      Applications: 1289,
      RSVPs: 2234,
      Leads: 1456,
      Hires: 198,
      "Cost per RSVP": 24,
      "Cost per Lead": 38,
    },
  ],
  event: [
    {
      title: "Nursing Career Fair",
      applications: 4567,
      rsvps: 8234,
      leads: 5123,
      hires: 679,
    },
    {
      title: "Allied Health Expo",
      applications: 3234,
      rsvps: 5987,
      leads: 3789,
      hires: 487,
    },
    {
      title: "Virtual RN Event",
      applications: 5897,
      rsvps: 9876,
      leads: 6234,
      hires: 823,
    },
    {
      title: "Healthcare Summit",
      applications: 2876,
      rsvps: 4567,
      leads: 2987,
      hires: 378,
    },
    {
      title: "Med Tech Fair",
      applications: 1987,
      rsvps: 3456,
      leads: 2134,
      hires: 267,
    },
  ],
  "landing-page": [
    {
      title: "RN Opportunities",
      applications: 3456,
      rsvps: 6234,
      leads: 4123,
      hires: 534,
    },
    {
      title: "Join Our Team",
      applications: 2987,
      rsvps: 5432,
      leads: 3654,
      hires: 456,
    },
    {
      title: "Nursing Careers",
      applications: 4321,
      rsvps: 7654,
      leads: 5123,
      hires: 623,
    },
    {
      title: "Healthcare Jobs",
      applications: 2156,
      rsvps: 3987,
      leads: 2654,
      hires: 321,
    },
    {
      title: "Allied Health",
      applications: 1876,
      rsvps: 3123,
      leads: 2098,
      hires: 267,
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
      title: "Event",
      key: "event",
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
    {
      title: "Landing Page",
      key: "landing-page",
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
    title: "Indeed Events",
    applications: 5897,
    rsvps: 9876,
    leads: 6234,
    hires: 823,
    "Cost per RSVP": 28,
    "Cost per Lead": 47,
    color: "#7681E8",
  },
  {
    title: "Facebook/Meta",
    applications: 4567,
    rsvps: 8234,
    leads: 5123,
    hires: 679,
    "Cost per RSVP": 31,
    "Cost per Lead": 52,
    color: "#649EF5",
  },
  {
    title: "LinkedIn",
    applications: 3234,
    rsvps: 5987,
    leads: 3789,
    hires: 487,
    "Cost per RSVP": 38,
    "Cost per Lead": 61,
    color: "#83B2F9",
  },
  {
    title: "Google Ads",
    applications: 2876,
    rsvps: 4567,
    leads: 2987,
    hires: 378,
    "Cost per RSVP": 42,
    "Cost per Lead": 68,
    color: "#59CEE0",
  },
  {
    title: "Programmatic",
    applications: 1987,
    rsvps: 3456,
    leads: 2134,
    hires: 267,
    "Cost per RSVP": 47,
    "Cost per Lead": 74,
    color: "#7CE0F0",
  },
];

export const SourceAttributionConfig = {
  showTitle: true,
  title: "Source attribution",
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
    Values: 127000,
    "Conversion from previous state": null,
    "Drop from previous state": null,
  },
  {
    Metric: "Leads",
    SortBy: 1,
    Values: 31767,
    "Conversion from previous state": "25.0%",
    "Drop from previous state": "75%",
  },
  {
    Metric: "Application start",
    SortBy: 2,
    Values: 18561,
    "Conversion from previous state": "58.4%",
    "Drop from previous state": "42%",
  },
  {
    Metric: "Application finish",
    SortBy: 3,
    Values: 12489,
    "Conversion from previous state": "67.3%",
    "Drop from previous state": "33%",
  },
  {
    Metric: "Interview",
    SortBy: 4,
    Values: 2498,
    "Conversion from previous state": "20.0%",
    "Drop from previous state": "80%",
  },
  {
    Metric: "Hire",
    SortBy: 5,
    Values: 2634,
    "Conversion from previous state": "10.6%",
    "Drop from previous state": "89%",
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
      "HCA Healthcare | Joveo | Texas Division | Meta | Facebook Ads | RN | Local | Demographic Targeting | Application Based Optimization",
    Currency: "$",
    Impressions: 234567,
    Clicks: 1876,
    "CTR (%)": "0.80%",
    Conversions: 187,
    "Total Spend": 2456.78,
    CPC: 1.31,
    CPM: 10.49,
    "Cost per Conversion": 13.13,
  },
  {
    "Performance Breakdown Segments":
      "HCA Healthcare | Joveo | Florida Division | LinkedIn | Sponsored Content | RN | Non Local | Job Title Targeting | Traffic Based Optimization",
    Currency: "$",
    Impressions: 156789,
    Clicks: 2134,
    "CTR (%)": "1.36%",
    Conversions: 142,
    "Total Spend": 1987.45,
    CPC: 0.93,
    CPM: 12.67,
    "Cost per Conversion": 14.00,
  },
  {
    "Performance Breakdown Segments":
      "HCA Healthcare | Joveo | Gulf Coast | Indeed | Sponsored Jobs | Allied Health | Regional | Skills Based | Conversion Based Optimization",
    Currency: "$",
    Impressions: 89456,
    Clicks: 987,
    "CTR (%)": "1.10%",
    Conversions: 98,
    "Total Spend": 1234.89,
    CPC: 1.25,
    CPM: 13.81,
    "Cost per Conversion": 12.60,
  },
  {
    "Performance Breakdown Segments":
      "HCA Healthcare | Joveo | North Texas | Google | Search Ads | Nursing | Local | Keyword Targeting | Application Based Optimization",
    Currency: "$",
    Impressions: 198765,
    Clicks: 2987,
    "CTR (%)": "1.50%",
    Conversions: 234,
    "Total Spend": 3456.78,
    CPC: 1.16,
    CPM: 17.39,
    "Cost per Conversion": 14.77,
  },
  {
    "Performance Breakdown Segments":
      "HCA Healthcare | Joveo | Central Texas | Meta | Instagram Ads | PCT | Non Local | Interest Targeting | Traffic Based Optimization",
    Currency: "$",
    Impressions: 123456,
    Clicks: 1456,
    "CTR (%)": "1.17%",
    Conversions: 89,
    "Total Spend": 1876.54,
    CPC: 1.29,
    CPM: 15.19,
    "Cost per Conversion": 21.08,
  },
  {
    "Performance Breakdown Segments":
      "HCA Healthcare | Joveo | South Atlantic | LinkedIn | Sponsored Content | Allied Health | Local | Experience Targeting | Application Based Optimization",
    Currency: "$",
    Impressions: 87654,
    Clicks: 876,
    "CTR (%)": "1.00%",
    Conversions: 76,
    "Total Spend": 1345.67,
    CPC: 1.54,
    CPM: 15.36,
    "Cost per Conversion": 17.71,
  },
  {
    "Performance Breakdown Segments":
      "HCA Healthcare | Joveo | Virginia | Google | Display Ads | RN | Non Local | Demographic Targeting | Reach Based Optimization",
    Currency: "$",
    Impressions: 76543,
    Clicks: 654,
    "CTR (%)": "0.85%",
    Conversions: 43,
    "Total Spend": 987.34,
    CPC: 1.51,
    CPM: 12.90,
    "Cost per Conversion": 22.96,
  },
  {
    "Performance Breakdown Segments":
      "HCA Healthcare | Joveo | Tennessee | Indeed | Sponsored Jobs | Imaging Tech | Regional | License Based | Conversion Based Optimization",
    Currency: "$",
    Impressions: 65432,
    Clicks: 543,
    "CTR (%)": "0.83%",
    Conversions: 54,
    "Total Spend": 765.43,
    CPC: 1.41,
    CPM: 11.70,
    "Cost per Conversion": 14.17,
  },
  {
    "Performance Breakdown Segments":
      "HCA Healthcare | Joveo | North Carolina | Meta | Facebook Ads | Environmental Services | Local | Geographic Targeting | Traffic Based Optimization",
    Currency: "$",
    Impressions: 54321,
    Clicks: 432,
    "CTR (%)": "0.79%",
    Conversions: 32,
    "Total Spend": 543.21,
    CPC: 1.26,
    CPM: 10.00,
    "Cost per Conversion": 16.98,
  },
  {
    "Performance Breakdown Segments":
      "HCA Healthcare | Joveo | Mountain Division | LinkedIn | Text Ads | Pharmacy Tech | Non Local | Education Targeting | Application Based Optimization",
    Currency: "$",
    Impressions: 43210,
    Clicks: 321,
    "CTR (%)": "0.74%",
    Conversions: 28,
    "Total Spend": 432.10,
    CPC: 1.35,
    CPM: 10.00,
    "Cost per Conversion": 15.43,
  },
];

export const BreakdownByConfig = {
  showTitle: true,
  title: "Performance breakdown by",
  optionSelection: true,
  columns: [
    {
      title: "Campaign Details",
      key: "Performance Breakdown Segments",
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

export const DivisionPerformanceAlertConfig = {
  showTitle: true,
  showSubtitle: true,
  width: "200px",
  title: "Division performance alert",
  subTitle:
    "Texas Division is 325 hires behind target, followed by Florida (145) and Gulf Coast (144), consider starting new campaigns and plan for events to fill this defecit.",
  subTitleHeading: "5 of 14 Divisions Below Q3 Hiring Target",
  colors: ["#3f51b5", "#2196f3"],
  valueKeys: ["Target", "Current"],
  columnKey: "Division",
  orientation: "horizontal",
};

export const CESTeamResourceData = [
  {
    Name: "Sarah Martinez",
    Value: 23,
  },
  {
    Name: "Michael Chen",
    Value: 19,
  },
  {
    Name: "Jessica Williams",
    Value: 17,
  },
  {
    Name: "Others",
    Value: 14.3,
  },
];

export const CESTeamResourceConfig = {
  showTitle: true,
  showSubtitle: true,
  title: "CES team resource allocation",
  subTitle: `
    <span style="color: #6b7280; font-weight: 600; font-size: 14px;">3 CES specialists</span> 
    managing 52% more active campaigns than team average. 
    <span style="color: #e53935; font-weight: 500; font-size: 14px;">Sarah Martinez (23)</span>, 
    <span style="color: #e53935; font-weight: 500; font-size: 14px;">Michael Chen (19)</span>, and 
    <span style="color: #e53935; font-weight: 500; font-size: 14px;">Jessica Williams (17)</span> vs 
    <span style="color: #6b7280; font-weight: 600; font-size: 14px;">14.3 Average</span>. 
    High workloads correlate with 22% higher cost-per-hire.
  `,
  colors: ["#59CEE0", "#649EF5", "#7681E8", "#A0AEC0"],
  valueKey: "Value",
  columnKey: "Name",
  width: "200px",
  orientation: "horizontal",
};

export const HardToFillData = [
  {
    Role: "Registered Nurses",
    Positions: 187,
  },
  {
    Role: "Imaging Technicians",
    Positions: 94,
  },
  {
    Role: "Pharmacy Techs",
    Positions: 76,
  },
  {
    Role: "Other Roles",
    Positions: 143,
  },
];

export const HardToFillConfig = {
  showTitle: true,
  showSubtitle: true,
  title: "Hard-to-fill prediction alert",
  subTitleHeading: "Early indicators",
  subTitle: `
  <span style="color: #6b7280; font-weight: 600; font-size: 14px;">11 divisions</span> 
  show early indicators for 
  <span style="color: #e53935; font-weight: 500; font-size: 14px;">500 positions</span> 
  likely to become hard-to-fill. 
  Texas <span style="color: #6b7280; font-weight: 500; font-size: 14px;">(187 nursing)</span>, 
  Florida <span style="color: #6b7280; font-weight: 500; font-size: 14px;">(94 imaging)</span>, 
  Gulf Coast <span style="color: #6b7280; font-weight: 500; font-size: 14px;">(76 pharmacy)</span>.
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

export const CrossDivisionConfig = {
  showTitle: true,
  showSubtitle: true,
  title: "Cross-Division Budget Optimization",
  subTitleHeading: "Optimization Insights",
  colors: ["#6E78D9"],
  subTitle: `
    <span style="color: #388E3C; font-weight: 600; font-size: 14px;">Indeed Events deliver 31% lower CPA than LinkedIn</span> 
    across Nursing campaigns. Texas ($156 cost-per-hire) vs 
    North Carolina ($378). 
    Reallocate $147K LinkedIn→Indeed for <span style="color: #388E3C; font-weight: 600; font-size: 14px;">234 additional hires quarterly</span>.
  `,
  valueKey: "Cost",
  seriesName: "Cost per Hire (Lower the better)",
  columnKey: "Division",
  orientation: "horizontal",
};

export const BreadownByTableData = {
  title: "Breakdown by",
  filters: [
    {
      key: "Division",
      title: "Division",
    },
    {
      key: "Hospitals",
      title: "Hospitals",
    }
  ],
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