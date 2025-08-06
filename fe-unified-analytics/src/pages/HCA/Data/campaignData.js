export const OverviewData = [
  {
    "Prev Current": "Previous",
    ActiveEvents: null,
    "ActiveEvents Diff": null,
    ActiveCampaigns: null,
    "ActiveCampaigns Diff": null,
    LandingPages: null,
    "LandingPages Diff": null,
    OpenWorkfrontTickets: null,
    "OpenWorkfrontTickets Diff": null,
  },
  {
    "Prev Current": "Current",
    ActiveEvents: 67,
    "ActiveEvents Diff": 18,
    ActiveCampaigns: 84,
    "ActiveCampaigns Diff": 23,
    LandingPages: 142,
    "LandingPages Diff": 34,
    OpenWorkfrontTickets: 77,
    "OpenWorkfrontTickets Diff": 21,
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
      title: "Active Campaigns",
      metricKey: "ActiveCampaigns",
      icon: "clicks-outlined",
      diffKey: "ActiveCampaigns Diff",
      showDecimal: false,
      showDiffIcon: true,
      isNormalDiff: true,
    },
    {
      title: "Active Events",
      metricKey: "ActiveEvents",
      icon: "spend",
      diffKey: "ActiveEvents Diff",
      showDecimal: false,
      showDiffIcon: true,
      isNormalDiff: true,
    },
    // {
    //   title: "ActiveLanding Pages",
    //   metricKey: "LandingPages",
    //   icon: "jobs",
    //   diffKey: "LandingPages Diff",
    //   showDecimal: false,
    //   diffType: "percentage",
    //   showDiffIcon: true,
    // },
    {
      title: "Open Workfront Tickets",
      metricKey: "OpenWorkfrontTickets",
      icon: "hires-blue",
      diffKey: "OpenWorkfrontTickets Diff",
      showDecimal: false,
      showDiffIcon: true,
      isNormalDiff: true,
    },
  ],
};

export const PerformanceOverviewData = [
  {
    "Prev Current": "Previous",
    Date: "2025-07-18",
    Currency: "$",
    "Total Visitors": 45678,
    "Total Leads": 3698,
    Applications: 2134,
    Hires: 287,
  },
  {
    "Prev Current": "Previous",
    Date: "2025-07-19",
    Currency: "$",
    "Total Visitors": 48921,
    "Total Leads": 4025,
    Applications: 2298,
    Hires: 312,
  },
  {
    "Prev Current": "Previous",
    Date: "2025-07-20",
    Currency: "$",
    "Total Visitors": 47563,
    "Total Leads": 3820,
    Applications: 2187,
    Hires: 298,
  },
  {
    "Prev Current": "Previous",
    Date: "2025-07-21",
    Currency: "$",
    "Total Visitors": 52387,
    "Total Leads": 4242,
    Applications: 2456,
    Hires: 334,
  },
  {
    "Prev Current": "Previous",
    Date: "2025-07-22",
    Currency: "$",
    "Total Visitors": 49876,
    "Total Leads": 4051,
    Applications: 2298,
    Hires: 289,
  },
  {
    "Prev Current": "Previous",
    Date: "2025-07-23",
    Currency: "$",
    "Total Visitors": 54231,
    "Total Leads": 4446,
    Applications: 2687,
    Hires: 356,
  },
  {
    "Prev Current": "Previous",
    Date: "2025-07-24",
    Currency: "$",
    "Total Visitors": 51678,
    "Total Leads": 4223,
    Applications: 2534,
    Hires: 342,
  },
  {
    "Prev Current": "Current",
    Date: "2025-07-25",
    Currency: "$",
    "Total Visitors": 56789,
    "Total Leads": 4659,
    Applications: 2798,
    Hires: 378,
  },
  {
    "Prev Current": "Current",
    Date: "2025-07-26",
    Currency: "$",
    "Total Visitors": 54321,
    "Total Leads": 4435,
    Applications: 2656,
    Hires: 345,
  },
  {
    "Prev Current": "Current",
    Date: "2025-07-27",
    Currency: "$",
    "Total Visitors": 58234,
    "Total Leads": 4789,
    Applications: 2934,
    Hires: 389,
  },
  {
    "Prev Current": "Current",
    Date: "2025-07-28",
    Currency: "$",
    "Total Visitors": 55987,
    "Total Leads": 4591,
    Applications: 2876,
    Hires: 367,
  },
  {
    "Prev Current": "Current",
    Date: "2025-07-29",
    Currency: "$",
    "Total Visitors": 52456,
    "Total Leads": 4323,
    Applications: 2654,
    Hires: 334,
  },
  {
    "Prev Current": "Current",
    Date: "2025-07-30",
    Currency: "$",
    "Total Visitors": 59876,
    "Total Leads": 4974,
    Applications: 3123,
    Hires: 412,
  },
  {
    "Prev Current": "Current",
    Date: "2025-07-31",
    Currency: "$",
    "Total Visitors": 48765,
    "Total Leads": 3996,
    Applications: 2456,
    Hires: 298,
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
      title: "Total Visitors",
      key: "Total Visitors",
      type: "number",
      diffType: "normal",
      parseType: "sum",
    },
    {
      title: "Total Leads",
      key: "Total Leads",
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
    Value: 33,
    "Value Percent": 43,
  },
  {
    Status: "In Progress",
    Value: 22,
    "Value Percent": 29,
  },
  {
    Status: "Completed",
    Value: 14,
    "Value Percent": 18,
  },
  {
    Status: "Overdue",
    Value: 8,
    "Value Percent": 10,
  },
];

export const WorkfrontConfig = {
  showTitle: true,
  showSubtitle: true,
  title: "Workfront tickets",
  subTitle:
    "Campaign-related tickets: 77 total across specialists. Social media, programmatic, and brand campaigns represent 41% of total workload.",
  optionSelection: true,
  colors: ["#525DC2", "#FDD835", "#4CAF50", "#E35141"],
  valueKey: "Value",
  columnKey: "Status",
  orientation: "horizontal",
};

export const PerformanceData = [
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
];

export const PerformanceConfig = {
  showTitle: true,
  title: "Campaign performance",
  optionSelection: true,
  metricOptions: [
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
  orientation: "horizontal",
};

export const AttributionByData = {
  programmatic: [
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
  ],
  sourcing: [
    {
      title: "Google Ads",
      Applications: 2876,
      RSVPs: 4567,
      Leads: 2987,
      Hires: 378,
      "Cost per RSVP": 42,
      "Cost per Lead": 68,
    },
    {
      title: "Search",
      Applications: 4234,
      RSVPs: 6789,
      Leads: 4456,
      Hires: 567,
      "Cost per RSVP": 28,
      "Cost per Lead": 43,
    },
    {
      title: "LinkedIn (Slots)",
      Applications: 3234,
      RSVPs: 5987,
      Leads: 3789,
      Hires: 487,
      "Cost per RSVP": 38,
      "Cost per Lead": 61,
    },
    {
      title: "Meta Ads",
      Applications: 4567,
      RSVPs: 8234,
      Leads: 5123,
      Hires: 679,
      "Cost per RSVP": 31,
      "Cost per Lead": 52,
    },
    {
      title: "Others",
      Applications: 1987,
      RSVPs: 3456,
      Leads: 2134,
      Hires: 267,
      "Cost per RSVP": 47,
      "Cost per Lead": 74,
    },
  ],
  hospitalClosure: [
    {
      title: "Google Ads",
      Applications: 2876,
      RSVPs: 4567,
      Leads: 2987,
      Hires: 378,
      "Cost per RSVP": 42,
      "Cost per Lead": 68,
    },
    {
      title: "Search",
      Applications: 4234,
      RSVPs: 6789,
      Leads: 4456,
      Hires: 567,
      "Cost per RSVP": 28,
      "Cost per Lead": 43,
    },
    {
      title: "LinkedIn (Slots)",
      Applications: 3234,
      RSVPs: 5987,
      Leads: 3789,
      Hires: 487,
      "Cost per RSVP": 38,
      "Cost per Lead": 61,
    },
    {
      title: "Meta Ads",
      Applications: 4567,
      RSVPs: 8234,
      Leads: 5123,
      Hires: 679,
      "Cost per RSVP": 31,
      "Cost per Lead": 52,
    },
    {
      title: "Others",
      Applications: 1987,
      RSVPs: 3456,
      Leads: 2134,
      Hires: 267,
      "Cost per RSVP": 47,
      "Cost per Lead": 74,
    },
  ],
};

export const AttributionByConfig = {
  showTitle: true,
  title: "Attribution by",
  optionSelection: true,
  colors: ["#4DCFE1", "#649EF5", "#7681E8", "#9FA6B2", "#C5E08C"],
  filterOptions: [
    {
      title: "Programmatic Campaigns",
      key: "programmatic",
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
      ],
    },
    {
      title: "Sourcing Campaigns",
      key: "sourcing",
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
      title: "Hospital Closure Campaigns",
      key: "hospitalClosure",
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
      ],
    },
  ],
  orientation: "horizontal",
};

export const HiringFunnelData = [
  {
    Metric: "Visitors",
    SortBy: 0,
    Values: 386428,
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
    "Conversion from previous state": "10.5%",
    "Drop from previous state": "89%",
  },
];

export const HiringFunnelConfig = {
  showTitle: true,
  showLogScale: false,
  title: "Campaign hiring funnel",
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

export const YourCampaignAttributionData = [
   {
     Name: "Complete Tracking",
     Value: 89,
   },
   {
     Name: "Tracking Gaps",
     Value: 11,
   }
 ];
 
 export const YourCampaignAttributionConfig = {
   showTitle: true,
   showSubtitle: true,
   title: "Your campaign attribution performance",
   subTitle: `
     89% of your campaigns have complete BID tracking vs <span style="color: #6b7280; font-weight: 600; font-size: 14px;">68% team average</span>. 
     Strong Facebook/LinkedIn tracking across Houston and Dallas portfolios. Better attribution enables superior optimization vs team benchmark.
   `,
   colors: ["#59CEE0", "#649EF5", "#7681E8", "#A0AEC0"],
   valueKey: "Value",
   legendsSuffix: "%",
   columnKey: "Name",
   width: "200px",
   orientation: "horizontal",
 };

export const YourSourceBudgetEfficiencyData = [
  {
    Division: "Facebook",
    Cost: 156,
  },
  {
    Division: "Indeed",
    Cost: 128,
  },
  {
    Division: "LinkedIn",
    Cost: 234,
  },
];

export const YourSourceBudgetEfficiencyConfig = {
  showTitle: true,
  showSubtitle: true,
  title: "Your source budget efficiency",
  subTitleHeading: "Optimization insights",
  colors: ["#6E78D9"],
  subTitle: `
    <span>Your Facebook campaigns <span style="color: #6B7280; font-weight: 600; font-size: 14px;">33% more efficient</span> than LinkedIn for nursing. 
  Current allocation: <span style="color: #6B7280; font-weight: 600; font-size: 14px;">45% Facebook, 35% LinkedIn</span>. 
  Shift <span style="color: #6B7280; font-weight: 600; font-size: 14px;">$800</span> from LinkedIn to Facebook for <span style="color: #6B7280; font-weight: 600; font-size: 14px;">28-34 additional RSVPs</span> monthly.</span>`,
  valueKey: "Cost",
  columnKey: "Division",
  orientation: "horizontal",
};

export const ActiveCampaignPerformanceSummaryData = [
  {
    Division: "Houston Methodist",
    Cost: 156,
  },
  {
    Division: "Medical City Dallas",
    Cost: 178,
  },
  {
    Division: "HCA Florida",
    Cost: 189,
  },
];

export const ActiveCampaignPerformanceSummaryConfig = {
  showTitle: true,
  showSubtitle: true,
  title: "Active campaign performance summary",
  subTitleHeading: "Optimization insights",
  colors: ["#6E78D9"],
  subTitle: `
    <span style="color: #6B7280; font-weight: 600; font-size: 14px;">84 campaigns active with solid performance.</span><span>
    Houston Methodist leading: 2,156 applications, 187 hires at $156 cost-per-hire. Dallas and Florida campaigns showing steady progress with efficient budget utilization.
    </span>`,
  valueKey: "Cost",
  columnKey: "Division",
  orientation: "horizontal",
};

export const CampaignBreakdownTableData = {
   title: "Campaign breakdown",
   filters: [
    {
      key: "All Campaigns",
      title: "All Campaigns",
    },
    {
      key: "Sourcing Campaigns",
      title: "Sourcing Campaigns",
    },
    {
      key: "Hospital Closure Campaigns",
      title: "Hospital Closure Campaigns",
    },
    {
      key: "Programmatic Campaigns",
      title: "Programmatic Campaigns",
    }
   ],
   columns: [
     {
       key: "Campaign Name",
       type: "textBold",
     },
     {
       key: "Active Jobs",
       type: "number",
     },
     {
       key: "Actual Spend",
       type: "currency",
     },
     {
       key: "Paid Click",
       type: "number",
     },
     {
       key: "Unpaid Click",
       type: "number",
     },
     {
       key: "Total Clicks",
       type: "number",
     },
     {
       key: "Paid Applies",
       type: "number",
     },
     {
       key: "Unpaid Applies",
       type: "number",
     },
     {
       key: "Paid CPC",
       type: "currency",
     },
     {
       key: "Total CPC",
       type: "currency",
     },
     {
       key: "Paid CPA",
       type: "currency",
     },
     {
       key: "Total CPA",
       type: "currency",
     },
     {
       key: "Paid Click Rate %",
       type: "percentage",
     },
     {
       key: "Total Click Rate %",
       type: "percentage",
     },
     {
       key: "Cost (Per Source)",
       type: "currency",
     },
     {
       key: "Campaigns",
       type: "number",
     },
   ],
   rows: [
     ["TX Nursing Summit", 187, "$2,456", 1389, 767, 2156, 987, 260, "$1.77", "$1.14", "$2.49", "$2.49", "3.04%", "3.78%", "$34", 8],
     ["FL Health Fair", 142, "$1,987", 1124, 710, 1834, 756, 211, "$1.77", "$1.08", "$2.63", "$2.63", "2.46%", "3.75%", "$28", 6],
     ["Gulf Coast RN", 123, "$1,567", 987, 580, 1567, 623, 211, "$1.59", "$1.00", "$2.52", "$2.52", "2.20%", "3.50%", "$31", 5],
     ["Central TX Med", 168, "$2,089", 1298, 791, 2089, 876, 280, "$1.61", "$1.00", "$2.38", "$2.38", "2.48%", "3.99%", "$29", 7],
     ["NC Health Unite", 108, "$1,456", 892, 564, 1456, 534, 255, "$1.63", "$1.00", "$2.73", "$2.73", "1.91%", "3.12%", "$37", 4],
     ["VA Health Expo", 154, "$1,923", 1167, 756, 1923, 823, 211, "$1.65", "$1.00", "$2.34", "$2.34", "2.29%", "3.70%", "$26", 6],
     ["TN Valley Fair", 132, "$1,634", 1023, 611, 1634, 678, 198, "$1.60", "$1.00", "$2.41", "$2.41", "2.06%", "3.34%", "$33", 5],
     ["South Atlantic", 198, "$2,234", 1456, 778, 2234, 1023, 266, "$1.53", "$1.00", "$2.18", "$2.18", "2.61%", "4.34%", "$24", 8],
     ["Texas Regional Fair", 89, "$1,198", 734, 464, 1198, 456, 178, "$1.63", "$1.00", "$2.63", "$2.63", "1.61%", "2.62%", "$42", 3],
     ["Florida Coastal Event", 76, "$987", 612, 375, 987, 389, 167, "$1.61", "$1.00", "$2.54", "$2.54", "1.75%", "2.85%", "$38", 3],
   ],
 };