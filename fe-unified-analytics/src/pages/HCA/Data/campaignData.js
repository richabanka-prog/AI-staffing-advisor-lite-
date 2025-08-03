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
    ActiveEvents: 28,
    "ActiveEvents Diff": 200000,
    ActiveCampaigns: 32,
    "ActiveCampaigns Diff": 245,
    LandingPages: 57,
    "LandingPages Diff": 2,
    OpenWorkfrontTickets: 57,
    "OpenWorkfrontTickets Diff": 245,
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
    },
    {
      title: "Active Events",
      metricKey: "ActiveEvents",
      icon: "spend",
      diffKey: "ActiveEvents Diff",
      showDecimal: false,
      showDiffIcon: true,
    },
    {
      title: "ActiveLanding Pages",
      metricKey: "LandingPages",
      icon: "jobs",
      diffKey: "LandingPages Diff",
      showDecimal: false,
      diffType: "percentage",
      showDiffIcon: true,
    },
    {
      title: "Open Workfront Tickets",
      metricKey: "OpenWorkfrontTickets",
      icon: "hires-blue",
      diffKey: "OpenWorkfrontTickets Diff",
      showDecimal: false,
      showDiffIcon: true,
    },
  ],
};

export const PerformanceOverviewData = [
  {
    "Prev Current": "Previous",
    Date: "2025-07-18",
    Currency: "$",
    "Total Visitors": 2145,
    "Total Leads": 1,
    Applications: 134,
    Hires: 36,
  },
  {
    "Prev Current": "Previous",
    Date: "2025-07-19",
    Currency: "$",
    "Total Visitors": 2801,
    "Total Leads": 2,
    Applications: 200,
    Hires: 35,
  },
  {
    "Prev Current": "Previous",
    Date: "2025-07-20",
    Currency: "$",
    "Total Visitors": 2838,
    "Total Leads": 2,
    Applications: 142,
    Hires: 31,
  },
  {
    "Prev Current": "Previous",
    Date: "2025-07-21",
    Currency: "$",
    "Total Visitors": 3198,
    "Total Leads": 2,
    Applications: 118,
    Hires: 30,
  },
  {
    "Prev Current": "Previous",
    Date: "2025-07-22",
    Currency: "$",
    "Total Visitors": 3649,
    "Total Leads": 2,
    Applications: 101,
    Hires: 36,
  },
  {
    "Prev Current": "Previous",
    Date: "2025-07-23",
    Currency: "$",
    "Total Visitors": 4118,
    "Total Leads": 2,
    Applications: 158,
    Hires: 46,
  },
  {
    "Prev Current": "Previous",
    Date: "2025-07-24",
    Currency: "$",
    "Total Visitors": 4873,
    "Total Leads": 2,
    Applications: 152,
    Hires: 36,
  },
  {
    "Prev Current": "Current",
    Date: "2025-07-25",
    Currency: "$",
    "Total Visitors": 5784,
    "Total Leads": 3,
    Applications: 156,
    Hires: 31,
  },
  {
    "Prev Current": "Current",
    Date: "2025-07-26",
    Currency: "$",
    "Total Visitors": 5266,
    "Total Leads": 2,
    Applications: 150,
    Hires: 33,
  },
  {
    "Prev Current": "Current",
    Date: "2025-07-27",
    Currency: "$",
    "Total Visitors": 5831,
    "Total Leads": 2,
    Applications: 172,
    Hires: 34,
  },
  {
    "Prev Current": "Current",
    Date: "2025-07-28",
    Currency: "$",
    "Total Visitors": 5811,
    "Total Leads": 2,
    Applications: 187,
    Hires: 31,
  },
  {
    "Prev Current": "Current",
    Date: "2025-07-29",
    Currency: "$",
    "Total Visitors": 4419,
    "Total Leads": 2,
    Applications: 147,
    Hires: 25,
  },
  {
    "Prev Current": "Current",
    Date: "2025-07-30",
    Currency: "$",
    "Total Visitors": 1398,
    "Total Leads": 2,
    Applications: 466,
    Hires: 19,
  },
  {
    "Prev Current": "Current",
    Date: "2025-07-31",
    Currency: "$",
    "Total Visitors": 700,
    "Total Leads": 2,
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
      title: "Total Visitors",
      key: "Total Visitors",
      type: "number",
      diffType: "reverse",
      parseType: "sum",
    },
    {
      title: "Total Leads",
      key: "Total Leads",
      type: "currency",
      diffType: "reverse",
      parseType: "average",
    },
    {
      title: "Applications",
      key: "Applications",
      type: "currency",
      diffType: "reverse",
      parseType: "average",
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

export const PerformanceData = [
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
];

export const PerformanceConfig = {
  showTitle: true,
  title: "Campaign Performance",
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
  ],
  source: [
    {
      title: "Google Ads",
      Applications: 94,
      RSVPs: 104,
      Leads: 98,
      Hires: 36,
      "Cost per RSVP": 118,
      "Cost per Lead": 128,
    },
    {
      title: "Search",
      Applications: 156,
      RSVPs: 142,
      Leads: 133,
      Hires: 42,
      "Cost per RSVP": 89,
      "Cost per Lead": 95,
    },
    {
      title: "LinkedIn (Slots)",
      Applications: 78,
      RSVPs: 89,
      Leads: 82,
      Hires: 28,
      "Cost per RSVP": 145,
      "Cost per Lead": 158,
    },
    {
      title: "Meta Ads",
      Applications: 203,
      RSVPs: 187,
      Leads: 195,
      Hires: 67,
      "Cost per RSVP": 67,
      "Cost per Lead": 64,
    },
    {
      title: "Others",
      Applications: 45,
      RSVPs: 52,
      Leads: 48,
      Hires: 19,
      "Cost per RSVP": 234,
      "Cost per Lead": 253,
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
      title: "Source",
      key: "source",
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
      title: "Campaign type",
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
      ],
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

export const YourCampaignAttributionData = [
   {
     Name: "Complete Tracking",
     Value: 87,
   },
   {
     Name: "Tracking Gaps",
     Value: 12,
   }
 ];
 
 export const YourCampaignAttributionConfig = {
   showTitle: true,
   showSubtitle: true,
   title: "Your Campaign Attribution Performance",
   subTitle: `
     87% of your campaigns have complete BID tracking vs <span style="color: #6b7280; font-weight: 600; font-size: 14px;">68% team average</span>. 
     Strong Facebook/LinkedIn tracking across portfolio. Better attribution enables superior optimization vs team benchmark.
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
    Cost: 200,
  },
  {
    Division: "Indeed",
    Cost: 180,
  },
  {
    Division: "LinkedIn",
    Cost: 220,
  },
];

export const YourSourceBudgetEfficiencyConfig = {
  showTitle: true,
  showSubtitle: true,
  title: "Your Source Budget Efficiency",
  subTitleHeading: "Optimization Insights",
  colors: ["#6E78D9"],
  subTitle: `
    <span>Your Facebook campaigns <span style="color: #6B7280; font-weight: 600; font-size: 14px;">31% more efficient</span> than LinkedIn for nursing. 
  Current allocation: <span style="color: #6B7280; font-weight: 600; font-size: 14px;">45% Facebook, 35% LinkedIn</span>. 
  Shift <span style="color: #6B7280; font-weight: 600; font-size: 14px;">$400</span> from LinkedIn to Facebook for <span style="color: #6B7280; font-weight: 600; font-size: 14px;">8-12 additional RSVPs</span> monthly.</span>`,
  valueKey: "Cost",
  columnKey: "Division",
  orientation: "horizontal",
};

export const ActiveCampaignPerformanceSummaryData = [
  {
    Division: "Tampa Event",
    Cost: 200,
  },
  {
    Division: "Orlando HTF",
    Cost: 180,
  },
  {
    Division: "Miami Brand",
    Cost: 220,
  },
];

export const ActiveCampaignPerformanceSummaryConfig = {
  showTitle: true,
  showSubtitle: true,
  title: "Active Campaign Performance Summary",
  subTitleHeading: "Optimization Insights",
  colors: ["#6E78D9"],
  subTitle: `
    <span style="color: #6B7280; font-weight: 600; font-size: 14px;">8 campaigns active with solid performance</span><span>
    Tampa event leading: 127 applications, 15 hires at $166 cost-per-hire. Orlando and Miami brand showing steady progress with efficient budget utilization.
    </span>`,
  valueKey: "Cost",
  columnKey: "Division",
  orientation: "horizontal",
};

export const CampaignBreakdownTableData = {
   title: "Campaign Breakdown",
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
       key: "Cost (Per Source)",
       type: "currency",
     },
     {
       key: "Campaigns",
       type: "number",
     },
   ],
   rows: [
     ["Radiant Health Expo", 134, "$57", 42, 34, 98, "$81", 51],
     ["Healing Hands Summit", 216, "$71", 40, 32, 70, "$52", 88],
     ["Breathe Easy Conference", 92, "$74", 35, 28, 85, "$93", 82],
     ["Nightingale Gala", 187, "$51", 30, 24, 88, "$68", 63],
     ["Precision Medicine Con", 63, "$66", 27, 22, 76, "$71", 69],
     ["Apothecary Connect", 115, "$82", 25, 20, 82, "$47", 77],
     ["Lab Innovations Fair", 168, "$93", 23, 18, 95, "$59", 55],
     ["Nourish & Thrive Meet", 79, "$49", 22, 17, 78, "$84", 66],
     ["Stethoscope Symposium", 142, "$63", 20, 16, 90, "$95", 58],
     ["Motion & Function Forum", 81, "$68", 18, 15, 73, "$76", 91],
   ],
 };