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
    ActivePages: 142,
    "ActivePages Diff": 34,
    OrphanedPages: 78,
    "OrphanedPages Diff": 23,
    OpenWorkfrontTickets: 46,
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
      isNormalDiff: true,
    },
    {
      title: "Orphaned Pages",
      metricKey: "OrphanedPages",
      icon: "jobs",
      diffKey: "OrphanedPages Diff",
      showDecimal: false,
      diffType: "number",
      showDiffIcon: true,
      isNormalDiff: false,
    },
    {
      title: "Open Workfront Tickets",
      metricKey: "OpenWorkfrontTickets",
      icon: "hires-blue",
      diffKey: "OpenWorkfrontTickets Diff",
      showDecimal: false,
      diffType: "number",
      showDiffIcon: true,
      isNormalDiff: true,
    },
  ],
};

export const PerformanceOverviewData = [
  {
    "Prev Current": "Previous",
    Date: "2025-07-18",
    "Total Visits": 34567,
    "Total Visitors": 28734,
    "Avg Time Spent": 187,
  },
  {
    "Prev Current": "Previous",
    Date: "2025-07-19",
    "Total Visits": 37821,
    "Total Visitors": 31245,
    "Avg Time Spent": 201,
  },
  {
    "Prev Current": "Previous",
    Date: "2025-07-20",
    "Total Visits": 35983,
    "Total Visitors": 29876,
    "Avg Time Spent": 195,
  },
  {
    "Prev Current": "Previous",
    Date: "2025-07-21",
    "Total Visits": 41234,
    "Total Visitors": 33567,
    "Avg Time Spent": 178,
  },
  {
    "Prev Current": "Previous",
    Date: "2025-07-22",
    "Total Visits": 39654,
    "Total Visitors": 32198,
    "Avg Time Spent": 189,
  },
  {
    "Prev Current": "Previous",
    Date: "2025-07-23",
    "Total Visits": 43876,
    "Total Visitors": 35987,
    "Avg Time Spent": 206,
  },
  {
    "Prev Current": "Previous",
    Date: "2025-07-24",
    "Total Visits": 46321,
    "Total Visitors": 37654,
    "Avg Time Spent": 198,
  },
  {
    "Prev Current": "Current",
    Date: "2025-07-25",
    "Total Visits": 49876,
    "Total Visitors": 40123,
    "Avg Time Spent": 213,
  },
  {
    "Prev Current": "Current",
    Date: "2025-07-26",
    "Total Visits": 47234,
    "Total Visitors": 38567,
    "Avg Time Spent": 192,
  },
  {
    "Prev Current": "Current",
    Date: "2025-07-27",
    "Total Visits": 51234,
    "Total Visitors": 41876,
    "Avg Time Spent": 218,
  },
  {
    "Prev Current": "Current",
    Date: "2025-07-28",
    "Total Visits": 48765,
    "Total Visitors": 39234,
    "Avg Time Spent": 205,
  },
  {
    "Prev Current": "Current",
    Date: "2025-07-29",
    "Total Visits": 45123,
    "Total Visitors": 36789,
    "Avg Time Spent": 186,
  },
  {
    "Prev Current": "Current",
    Date: "2025-07-30",
    "Total Visits": 52678,
    "Total Visitors": 42567,
    "Avg Time Spent": 224,
  },
  {
    "Prev Current": "Current",
    Date: "2025-07-31",
    "Total Visits": 38945,
    "Total Visitors": 31234,
    "Avg Time Spent": 179,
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
      diffType: "normal",
      parseType: "average",
    },
  ],
  orientation: "vertical",
};

export const WorkfrontData = [
  {
    Status: "Open",
    Value: 20,
    "Value Percent": 43,
  },
  {
    Status: "In Progress",
    Value: 14,
    "Value Percent": 30,
  },
  {
    Status: "Completed",
    Value: 8,
    "Value Percent": 18,
  },
  {
    Status: "Overdue",
    Value: 4,
    "Value Percent": 9,
  },
];

export const WorkfrontConfig = {
  showTitle: true,
  showSubtitle: true,
  title: "Workfront tickets",
  subTitle:
    "Landing page tickets: 46 total across specialists. Page optimization and content updates represent 25% of total workload.",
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
    count: 47,
    color: "#D32F2F", // Red
  },
  {
    riskLevel: "Medium Risk - Consider Removing",
    description: "No traffic for 30-90 days, may have seasonal value",
    count: 23,
    color: "#F57C00", // Orange
  },
  {
    riskLevel: "Low Risk - Recently Created",
    description: "Created recently but not yet attached to campaigns",
    count: 8,
    color: "#4350A5", // Blue
  },
];

export const SourceAttributionData = [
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
];

export const SourceAttributionConfig = {
  showTitle: true,
  title: "Source attribution",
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
    title: "HCA Healthcare jobs",
    value: 18750, // ~65% of total
  },
  {
    title: "Houston nursing jobs",
    value: 3456, // ~12% of total
  },
  {
    title: "Dallas hospital careers",
    value: 3167, // ~11% of total
  },
  {
    title: "Florida healthcare jobs",
    value: 1728, // ~6% of total
  },
  {
    title: "Texas medical center",
    value: 720, // ~2.5% of total
  },
  {
    title: "HCA nurse careers",
    value: 432, // ~1.5% of total
  },
  {
    title: "Tennessee hospital jobs",
    value: 288, // ~1% of total
  },
];

export const NewVisitorsByKeywordConfig = {
  showTitle: true,
  title: "New visitors by keyword",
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
    keyword: "HCA nurse careers",
    conversionRate: 0.71,
  },
  {
    keyword: "Houston nursing jobs",
    conversionRate: 0.58,
  },
  {
    keyword: "HCA Healthcare jobs",
    conversionRate: 0.49,
  },
  {
    keyword: "Dallas hospital careers",
    conversionRate: 0.42,
  },
  {
    keyword: "Florida healthcare jobs",
    conversionRate: 0.38,
  },
  {
    keyword: "Texas medical center",
    conversionRate: 0.34,
  },
  {
    keyword: "Tennessee hospital jobs",
    conversionRate: 0.28,
  },
  {
    keyword: "Virginia health careers",
    conversionRate: 0.22,
  },
];

export const ApplyConversionRateByKeywordConfig = {
  showTitle: true,
  showSubtitle: true,
  title: "Apply conversion rate by keyword",
  subTitleHeading: "Optimization insights",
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
     "Conversion from previous state": "10.5%",
     "Drop from previous state": "89%",
   },
 ];
 
 export const HiringFunnelConfig = {
   showTitle: true,
   showLogScale: false,
   title: "Landing page hiring funnel",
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

 export const PriorityAlertData = [
   {
     Name: "Healthy",
     Value: 134,
   },
   {
     Name: "Medium Priority",
     Value: 42,
   },
   {
     Name: "High Priority",
     Value: 34,
   }
 ];
 
 export const PriorityAlertConfig = {
   showTitle: true,
   showSubtitle: true,
   title: "Priority alert for your facilities",
   subTitle: `
    <span style="color: #6B7280; font-weight: 600; font-size: 14px;">Medical City Dallas: 12 nursing positions no qualified apps in 7 days.</span> 
    Houston Methodist: 8 lab tech positions no apps in 14 days.
   Early hard-to-fill indicators - consider targeted event campaign.`,
   colors: ["#59CEE0", "#649EF5", "#7681E8", "#A0AEC0"],
   valueKey: "Value",
   columnKey: "Name",
   width: "200px",
   orientation: "horizontal",
 };

export const YourFacilityPagesPerformanceData = [
  {
    Division: "Houston Methodist",
    Cost: 4.2,
  },
  {
    Division: "Medical City Dallas",
    Cost: 3.8,
  },
  {
    Division: "HCA Florida",
    Cost: 3.1,
  },
  {
    Division: "Team Average",
    Cost: 2.8,
  }
];

export const YourFacilityPagesPerformanceConfig = {
  showTitle: true,
  showSubtitle: true,
  title: "Your facility pages performance",
  subTitleHeading: "Optimization insights",
  colors: ["#6E78D9"],
  subTitle: `
    <span>Your 142 facility pages: 3.7% conversion vs 2.8% team average. Houston Methodist leads: 18,947 visits, 4.2% conversion.
    <span style="color: #6B7280; font-weight: 600; font-size: 14px;">Medical City Dallas (3.8%) and HCA Florida (3.1%) showing solid performance.</span>
    </span>`,
  valueKey: "Cost",
  barWidth: 20,
  columnKey: "Division",
  orientation: "horizontal",
};

export const TrafficSourceSearchPerformanceData = [
  {
    Division: "Houston Methodist",
    Cost: 2347,
  },
  {
    Division: "Medical City Dallas",
    Cost: 1987,
  },
  {
    Division: "HCA Florida",
    Cost: 1456,
  },
];

export const TrafficSourceSearchPerformanceConfig = {
  showTitle: true,
  showSubtitle: true,
  title: "Traffic source & search performance",
  subTitleHeading: "Optimization insights",
  colors: ["#6E78D9"],
  barWidth: 20,
  subTitle: `
    <span style="color: #6B7280; font-weight: 600; font-size: 14px;">Houston Methodist ranks #1 for "nursing jobs houston": 
    2,347 organic visits monthly.</span> 67% total traffic is organic with strong nursing keywords. 
    Dallas maintains #2 ranking, Florida needs content optimization.`,
  valueKey: "Cost",
  columnKey: "Division",
  orientation: "horizontal",
};

export const LandingPageBreakdownData = {
   title: "Landing page breakdown",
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
    //  {
    //    key: "Campaigns",
    //    type: "number",
    //  },
   ],
   rows: [
     ["/nursing-careers", 18947, 14234, "4m : 12s", "Online", 267, 187, 8],
     ["/healthcare-opportunities", 15678, 12456, "3m : 45s", "Hiring", 234, 142, 6],
     ["/rn-opportunities", 12345, 9876, "3m : 28s", "Mixer", 189, 123, 5],
     ["/medical-careers", 16789, 13234, "4m : 01s", "Hiring", 298, 168, 7],
     ["/health-unite", 9876, 7654, "2m : 56s", "Online", 156, 108, 4],
     ["/virginia-health", 13456, 10789, "3m : 34s", "Online", 223, 154, 6],
     ["/tennessee-health", 11234, 8967, "3m : 17s", "Hiring", 198, 132, 5],
     ["/south-atlantic-health", 17456, 14123, "4m : 23s", "Online", 334, 198, 8],
     ["/texas-regional", 8765, 6987, "2m : 48s", "Mixer", 134, 89, 3],
     ["/florida-coastal", 7543, 5876, "2m : 35s", "Mixer", 112, 76, 3],
   ],
 };