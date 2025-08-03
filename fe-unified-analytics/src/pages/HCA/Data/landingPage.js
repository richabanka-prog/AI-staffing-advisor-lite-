export const OverviewData = [
  {
    "Prev Current": "Previous",
    ActivePages: null,
    "ActivePages Diff": null,
    OrphanedPages: null,
    "OrphanedPages Diff": null,
    OpenWorkfrontTickets: null,
    "OpenWorkfrontTickets Diff": null,
  },
  {
    "Prev Current": "Current",
    ActivePages: 32,
    "ActivePages Diff": 245,
    OrphanedPages: 28,
    "OrphanedPages Diff": 16,
    OpenWorkfrontTickets: 57,
    "OpenWorkfrontTickets Diff": 12,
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
      title: "Active Pages",
      metricKey: "ActivePages",
      icon: "spend",
      diffKey: "ActivePages Diff",
      showDecimal: false,
      diffType: "number",
      showDiffIcon: true,
    },
    {
      title: "Orphaned Pages",
      metricKey: "OrphanedPages",
      icon: "jobs",
      diffKey: "OrphanedPages Diff",
      showDecimal: false,
      diffType: "number",
      showDiffIcon: true,
    },
    {
      title: "Open Workfront Tickets",
      metricKey: "OpenWorkfrontTickets",
      icon: "hires-blue",
      diffKey: "OpenWorkfrontTickets Diff",
      showDecimal: false,
      diffType: "number",
      showDiffIcon: true,
    },
  ],
};

export const PerformanceOverviewData = [
  {
    "Prev Current": "Previous",
    Date: "2025-07-18",
    "Total Visits": 2145,
    "Total Visitors": 1,
    "Avg Time Spent": 134,
  },
  {
    "Prev Current": "Previous",
    Date: "2025-07-19",
    "Total Visits": 2801,
    "Total Visitors": 2,
    "Avg Time Spent": 200,
  },
  {
    "Prev Current": "Previous",
    Date: "2025-07-20",
    "Total Visits": 2838,
    "Total Visitors": 2,
    "Avg Time Spent": 142,
  },
  {
    "Prev Current": "Previous",
    Date: "2025-07-21",
    "Total Visits": 3198,
    "Total Visitors": 2,
    "Avg Time Spent": 118,
  },
  {
    "Prev Current": "Previous",
    Date: "2025-07-22",
    "Total Visits": 3649,
    "Total Visitors": 2,
    "Avg Time Spent": 101,
  },
  {
    "Prev Current": "Previous",
    Date: "2025-07-23",
    "Total Visits": 4118,
    "Total Visitors": 2,
    "Avg Time Spent": 158,
  },
  {
    "Prev Current": "Previous",
    Date: "2025-07-24",
    "Total Visits": 4873,
    "Total Visitors": 2023,
    "Avg Time Spent": 152,
  },
  {
    "Prev Current": "Current",
    Date: "2025-07-25",
    "Total Visits": 5784,
    "Total Visitors": 3,
    "Avg Time Spent": 156,
  },
  {
    "Prev Current": "Current",
    Date: "2025-07-26",
    "Total Visits": 5266,
    "Total Visitors": 2,
    "Avg Time Spent": 150,
  },
  {
    "Prev Current": "Current",
    Date: "2025-07-27",
    "Total Visits": 5831,
    "Total Visitors": 2200,
    "Avg Time Spent": 172,
  },
  {
    "Prev Current": "Current",
    Date: "2025-07-28",
    "Total Visits": 5811,
    "Total Visitors": 212,
    "Avg Time Spent": 187,
  },
  {
    "Prev Current": "Current",
    Date: "2025-07-29",
    "Total Visits": 4419,
    "Total Visitors": 23,
    "Avg Time Spent": 147,
  },
  {
    "Prev Current": "Current",
    Date: "2025-07-30",
    "Total Visits": 1398,
    "Total Visitors": 200,
    "Avg Time Spent": 466,
  },
  {
    "Prev Current": "Current",
    Date: "2025-07-31",
    "Total Visits": 700,
    "Total Visitors": 213,
    "Avg Time Spent": 117,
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
      title: "Total Visits",
      key: "Total Visits",
      type: "number",
      diffType: "normal",
      parseType: "sum",
    },
    {
      title: "Total Visitors",
      key: "Total Visitors",
      type: "number",
      diffType: "normal",
      parseType: "sum",
    },
    {
      title: "Avg Time Spent",
      key: "Avg Time Spent",
      type: "time",
      diffType: "reverse",
      parseType: "average",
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

export const OrphanedPageData = [
  {
    riskLevel: "High Risk - Safe to Remove",
    description: "No traffic or engagement for 90+ days",
    count: 8,
    color: "#D32F2F", // Red
  },
  {
    riskLevel: "Medium Risk - Consider Removing",
    description: "No traffic for 30-90 days, may have seasonal value",
    count: 3,
    color: "#F57C00", // Orange
  },
  {
    riskLevel: "Low Risk - Recently Created",
    description: "Created recently but not yet attached to campaigns",
    count: 1,
    color: "#4350A5", // Blue
  },
];

export const SourceAttributionData = [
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
];

export const SourceAttributionConfig = {
  showTitle: true,
  title: "Source Attribution",
  optionSelection: true,
  colors: ["#4DCFE1", "#649EF5", "#7681E8", "#9FA6B2", "#C5E08C"],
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

export const NewVisitorsByKeywordData = [
  {
    title: "Medical center",
    value: 6500, // ~65% of total
  },
  {
    title: "Healthcare job",
    value: 1200, // ~12% of total
  },
  {
    title: "Scranton jobs",
    value: 1100, // ~11% of total
  },
  {
    title: "Healthcare jobs",
    value: 600, // ~6% of total
  },
  {
    title: "Nursing",
    value: 250, // ~2.5% of total
  },
  {
    title: "Physician",
    value: 150, // ~1.5% of total
  },
  {
    title: "Therapist jobs",
    value: 100, // ~1% of total
  },
];

export const NewVisitorsByKeywordConfig = {
  showTitle: true,
  title: "New Visitors by Keyword",
  optionSelection: false,
  colors: [
    "#5C6BC0",
    "#64B4F6",
    "#4DCFE1",
    "#7FC485",
    "#9FA6B2",
    "#7C8085",
    "#9FA6B2",
    "#9FA6B2",
  ],
  orientation: "horizontal",
};

export const ApplyConversionRateByKeywordData = [
  {
    keyword: "Nursing",
    conversionRate: 0.49,
  },
  {
    keyword: "Health care",
    conversionRate: 0.35,
  },
  {
    keyword: "Medical center",
    conversionRate: 0.69,
  },
  {
    keyword: "Therapist job",
    conversionRate: 0.35,
  },
  {
    keyword: "Therapist job",
    conversionRate: 0.49,
  },
  {
    keyword: "Therapist job",
    conversionRate: 0.18,
  },
  {
    keyword: "Therapist job",
    conversionRate: 0.26,
  },
  {
    keyword: "Therapist job",
    conversionRate: 0.1,
  },
];

export const ApplyConversionRateByKeywordConfig = {
  showTitle: true,
  showSubtitle: true,
  title: "Apply Conversion Rate by Keyword",
  subTitleHeading: "Optimization Insights",
  colors: ["#6E78D9"],
  valueKey: "conversionRate",
  columnKey: "keyword",
  barWidth: 20,
  orientation: "horizontal",
  xAxisLabel: "Keywords",
  yAxisLabel: "Rate (%)",
};


export const HiringFunnelData = [
   {
     Metric: "Visits",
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
   title: "Landing Page Hiring funnel",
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

 export const PriorityAlertData = [
   {
     Name: "Healthy",
     Value: 87,
   },
   {
     Name: "Medium Priority",
     Value: 12,
   },
   {
     Name: "High Priority",
     Value: 13,
   }
 ];
 
 export const PriorityAlertConfig = {
   showTitle: true,
   showSubtitle: true,
   title: "Priority Alert for Your Facilities",
   subTitle: `
    Tampa General: 3 nursing positions no qualified apps in 7 days. 
    Orlando Medical: 2 lab tech positions no apps in 14 days.
   Early hard-to-fill indicators - consider targeted event campaign.`,
   colors: ["#59CEE0", "#649EF5", "#7681E8", "#A0AEC0"],
   valueKey: "Value",
   columnKey: "Name",
   width: "200px",
   orientation: "horizontal",
 };

export const YourFacilityPagesPerformanceData = [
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
    Cost: 140,
  },
  {
    Division: "Team Average",
    Cost: 100,
  }
];

export const YourFacilityPagesPerformanceConfig = {
  showTitle: true,
  showSubtitle: true,
  title: "Your Facility Pages Performance",
  subTitleHeading: "Optimization Insights",
  colors: ["#6E78D9"],
  subTitle: `
    <span>Your 12 facility pages: 3.7% conversion vs 2.8% team average. Tampa General 
    leads: 8,947 visits, 4.2% conversion. Orlando (3.1%) and Miami (2.4%) showing solid performance.</span>`,
  valueKey: "Cost",
  barWidth: 20,
  columnKey: "Division",
  orientation: "horizontal",
};

export const TrafficSourceSearchPerformanceData = [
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
    Cost: 100,
  },
];

export const TrafficSourceSearchPerformanceConfig = {
  showTitle: true,
  showSubtitle: true,
  title: "Traffic Source & Search Performance",
  subTitleHeading: "Optimization Insights",
  colors: ["#6E78D9"],
  barWidth: 20,
  subTitle: `
    Tampa ranks 1 for "nursing jobs tampa": 
    2,347 organic visits monthly. 67% total traffic is organic with strong nursing keywords. 
    Orlando maintain 2 ranking, Miami needs content optimization.`,
  valueKey: "Cost",
  columnKey: "Division",
  orientation: "horizontal",
};

export const LandingPageBreakdownData = {
   title: "Landing Page Breakdown",
   columns: [
     {
       key: "Landing page",
       type: "link",
     },
     {
       key: "Total visitors",
       type: "number",
     },
     {
       key: "Unique Visitors",
       type: "number",
     },
     {
       key: "Average time spent",
       type: "duration",
     },
     {
       key: "Type",
       type: "text",
     },
     {
       key: "Interviewed",
       type: "number",
     },
     {
       key: "Hired",
       type: "number",
     },
     {
       key: "Campaigns",
       type: "number",
     },
   ],
   rows: [
     ["/radianthealth", 134, 42, "2m : 3s", "Online", 34, 98, 51],
     ["/healinghands", 216, 40, "4m : 10s", "Hiring", 32, 70, 88],
     ["/breatheeasy", 92, 35, "$93", "Mixer", 28, 85, 82],
     ["/nightingale", 187, 30, "$68", "Hiring", 24, 88, 63],
     ["/precisionmedicine", 63, 27, "$71", "Online", 22, 76, 69],
     ["/apothecary", 115, 25, "$47", "Online", 20, 82, 77],
     ["/labinnovation", 168, 23, "$59", "Hiring", 18, 95, 55],
     ["/nourishthrive", 79, 22, "$84", "Online", 17, 78, 66],
     ["/stethoscope", 142, 20, "$95", "Mixer", 16, 90, 58],
     ["/motionsfunction", 81, 18, "$76", "Mixer", 15, 73, 91],
   ],
 };