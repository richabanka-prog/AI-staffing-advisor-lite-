export const summaryConfig = {
  showTitle: true,
  title: "Summary",

  metrics: [
    {
      title: "Time to fill",
      metricKey: "Time to Fill",
      diffKey: "Time to Fill Diff",
      suffix: "DAYS",
      type: "string",
      showTrend: true,
      diffType: "reverse",
      showIcon: false,
    },
    {
      title: "Fill rate",
      metricKey: "Fill Rate",
      diffKey: "Fill Rate Diff",
      type: "percentage",
      showTrend: true,
      diffType: "normal",
      showIcon: true,
    },
    {
      title: "Time to hire",
      metricKey: "Time to Hire",
      diffKey: "Time to Hire Diff",
      suffix: "DAYS",
      type: "string",
      showTrend: true,
      diffType: "normal",
      showIcon: false,
    },
    {
      title: "Apply to hire conversion",
      metricKey: "Apply to Hire Conversion",
      diffKey: "Apply to Hire Conversion Diff",
      type: "percentage",
      showTrend: true,
      diffType: "normal",
      showIcon: true,
    },
  ],
};

export const summaryData = [
  {
    "Prev Current": "Previous",
    "Time to Fill": 42,
    "Fill Rate": 27.0,
    "Time to Hire": 37,
    "Apply to Hire Conversion": 1.47,
    "Time to Fill Diff": null,
    "Fill Rate Diff": null,
    "Time to Hire Diff": null,
    "Apply to Hire Conversion Diff": null,
  },
  {
    "Prev Current": "Current",
    "Time to Fill": 43,
    "Fill Rate": 25.0,
    "Time to Hire": 38,
    "Apply to Hire Conversion": 1.5,
    "Time to Fill Diff": "1",
    "Fill Rate Diff": "-2%",
    "Time to Hire Diff": "1",
    "Apply to Hire Conversion Diff": "2%",
  },
];

// Hiring Pipeline Widget Data
export const hiringPipelineData = {
  tableData: [
    {
      Metric: "Candidates",
      "Apply finish": 1123,
      Shortlisted: 445,
      Interview: 198,
      Offered: 140,
      Hired: 127,
    },
    {
      Metric: "Percentage of active candidates",
      "Apply finish": "38%",
      Shortlisted: "21%",
      Interview: "16%",
      Offered: "13%",
      Hired: "12%",
    },
    {
      Metric: "Average time in stage",
      "Apply finish": "23h",
      Shortlisted: "4 Days",
      Interview: "6 Days",
      Offered: "8 Days",
      Hired: "4 Days",
    },
  ],
  statsData: {
    currentOpenReq: 209,
    activeCandidates: 1932,
    estimateHireNext30Days: 60,
  },
};

export const hiringPipelineConfig = {
  showTitle: true,
  title: "Current hiring pipeline",
  stats: {
    show: true,
    items: [
      {
        title: "Current open req",
        key: "currentOpenReq",
        type: "number",
      },
      {
        title: "Active candidates",
        key: "activeCandidates",
        type: "number",
      },
      {
        title: "Estimate hire in next 30 days",
        key: "estimateHireNext30Days",
        type: "number",
      },
    ],
  },
  table: {
    columns: [
      {
        title: "Stage",
        key: "Metric",
        size: 250,
        sticky: true,
        type: "string",
      },
      {
        title: "Apply finish",
        key: "Apply finish",
        size: 120,
        align: "center",
        type: "number",
      },
      {
        title: "Shortlisted",
        key: "Shortlisted",
        size: 120,
        align: "center",
        type: "number",
      },
      {
        title: "Interview",
        key: "Interview",
        size: 120,
        align: "center",
        type: "number",
      },
      {
        title: "Offered",
        key: "Offered",
        size: 120,
        align: "center",
        type: "number",
      },
      {
        title: "Hired",
        key: "Hired",
        size: 120,
        align: "center",
        type: "number",
      },
    ],
  },
};

export const filterData = [
   {
       "Attribute Label": "Clicks",
       "Attributes": "Clicks",
       "Attribute Group": "Click to apply",
       "SortBy": 5
   },
   {
       "Attribute Label": "Apply Starts",
       "Attributes": "Apply Starts",
       "Attribute Group": "Click to apply",
       "SortBy": 5
   },
   {
       "Attribute Label": "Received Apply",
       "Attributes": "Received Apply",
       "Attribute Group": "Apply to hire",
       "SortBy": 6
   },
   {
       "Attribute Label": "Applies",
       "Attributes": "Applies",
       "Attribute Group": "Click to apply",
       "SortBy": 5
   },
   {
       "Attribute Label": "Shortlist",
       "Attributes": "Shortlist",
       "Attribute Group": "Apply to hire",
       "SortBy": 6
   },
   {
       "Attribute Label": "Rejected",
       "Attributes": "Rejected",
       "Attribute Group": "Apply to hire",
       "SortBy": 6
   },
   {
       "Attribute Label": "New",
       "Attributes": "New",
       "Attribute Group": "Apply to hire",
       "SortBy": 6
   },
   {
       "Attribute Label": "Interview",
       "Attributes": "Interview",
       "Attribute Group": "Apply to hire",
       "SortBy": 6
   },
   {
       "Attribute Label": "Offered",
       "Attributes": "Offered",
       "Attribute Group": "Apply to hire",
       "SortBy": 6
   },
   {
       "Attribute Label": "Rejected By Hm",
       "Attributes": "Rejected By Hm",
       "Attribute Group": "Apply to hire",
       "SortBy": 6
   },
   {
       "Attribute Label": "Hires",
       "Attributes": "Hires",
       "Attribute Group": "Apply to hire",
       "SortBy": 6
   }
]

export const filterConfig = {
   title: "Funnel metrics",
   inputType: "checkbox",
   maxSelection: 8,
   selectionText: "Maximum selection : 8",
   dragAndDrop: true,
   combineFilterValues: true,
   getInitFiltersFromData: true,
   updateFilterOnLoad: true,
   groupKey: "Attribute Group",
   labelKey: "Attribute Label",
   valueKey: "Attributes",
   filtersToUpdate: [
     {
       name: "hiringFunnelFilter",
     },
   ],
 };

export const filterWidgetSelections = [
  {
    key: "compareFilter1",
    value: "Clicks",
  },
  {
    key: "compareFilter2",
    value: "CPA",
  },
];

// Historic Hiring Funnel Widget Data
export const historicHiringFunnelData = [
  {
    "Metric": "Clicks",
    "SortBy": 0,
    "Value": 6703,
    "Conversion from previous state": null,
    "Drop from previous state": null,
    // 1 day
    timeToFill: 86400
  },
  {
    "Metric": "Apply Starts",
    "SortBy": 1,
    "Value": 1957,
    "Conversion from previous state": "29.2%",
    "Drop from previous state": "70.8%",
    // 3 days
    timeToFill: 259200
  },
  {
    "Metric": "Applies",
    "SortBy": 2,
    "Value": 867,
    "Conversion from previous state": "44.3%",
    "Drop from previous state": "55.7%",
    // 4 days
    timeToFill: 345600
  },
  {
    "Metric": "Received Apply",
    "SortBy": 3,
    "Value": 1002,
    "Conversion from previous state": "115.57%",
    "Drop from previous state": "No Drop",
    // 2 days
    timeToFill: 172800
  },
  {
    "Metric": "Shortlist",
    "SortBy": 4,
    "Value": 584,
    "Conversion from previous state": "58.28%",
    "Drop from previous state": "41.72%",
    // 6 days
    timeToFill: 518400
  },
  {
    "Metric": "Rejected",
    "SortBy": 5,
    "Value": 387,
    "Conversion from previous state": "66.27%",
    "Drop from previous state": "33.73%",
    // 5 days
    timeToFill: 432000
  },
  {
    "Metric": "New",
    "SortBy": 6,
    "Value": 305,
    "Conversion from previous state": "78.81%",
    "Drop from previous state": "21.19%",
    // 8 days
    timeToFill: 691200
  },
  {
    "Metric": "Interview",
    "SortBy": 7,
    "Value": 106,
    "Conversion from previous state": "34.75%",
    "Drop from previous state": "65.25%",
    // 11 days
    timeToFill: 950400
  }
];

// Historic Hiring Funnel Widget Config
export const historicHiringFunnelConfig = {
  title: "Hiring funnel",
  showTitle: true,
  funnelConfig: {
    isWidgetCombined: true,
    showTitle: false,
    showLogScale: false,
    viewMore: false,
    dataConfig: {
      titleKey: "Metric",
      statKey: "Value",
      conversionKey: "Conversion from previous state",
      dropKey: "Drop from previous state"
    }
  },
  timeToFillConfig: {
    isWidgetCombined: true,
    timeToFillKey: "timeToFill",
    showTitle: true,
    title: "Time taken in each step",
    "dataConfig": {
      titleKey: "Metric",
      statKey: "Value",
      conversionKey: "Conversion from previous state",
      dropKey: "Drop from previous state"
    }
  }
};

export const applicantOverviewData = [
    {
      "Location": "Alabama",
      "Joveo Country": "United States",
      "Joveo State": "Alabama",
      "Hc Key": "us-al",
      "Applicants": 3456,
      "Hired": 41,
      "Hired%": "1.19%",
      "Rejected": 3415,
      "Rejected%": "98.81%",
      "Withdrew": 310,
    },
    {
      "Location": "Colorado",
      "Joveo Country": "United States",
      "Joveo State": "Colorado",
      "Hc Key": "us-co",
      "Applicants": 456,
      "Hired": 3,
      "Hired%": "0.66%",
      "Rejected": 453,
      "Rejected%": "99.34%",
      "Withdrew": 45,
    },
    {
      "Location": "Arizona",
      "Joveo Country": "United States",
      "Joveo State": "Arizona",
      "Hc Key": "us-az",
      "Applicants": 2322,
      "Hired": 40,
      "Hired%": "1.72%",
      "Rejected": 2282,
      "Rejected%": "98.28%",
      "Withdrew": 249,
    },
    {
      "Location": "Florida",
      "Joveo Country": "United States",
      "Joveo State": "Florida",
      "Hc Key": "us-fl",
      "Applicants": 102,
      "Hired": 2,
      "Hired%": "1.96%",
      "Rejected": 100,
      "Rejected%": "98.04%",
      "Withdrew": 12,
      "highlight": true
    },
    {
      "Location": "Virginia",
      "Joveo Country": "United States",
      "Joveo State": "Virginia",
      "Hc Key": "us-va",
      "Applicants": 3402,
      "Hired": 23,
      "Hired%": "0.68%",
      "Rejected": 3379,
      "Rejected%": "0.09%",
      "Withdrew": 452,
    },
    {
      "Location": "California",
      "Joveo Country": "United States",
      "Joveo State": "California",
      "Hc Key": "us-ca",
      "Applicants": 2001,
      "Hired": 45,
      "Hired%": "2.25%",
      "Rejected": 1956,
      "Rejected%": "97.75%",
      "Withdrew": 168,
    },
    {
      "Location": "Washington",
      "Joveo Country": "United States",
      "Joveo State": "Washington",
      "Hc Key": "us-wa",
      "Applicants": 3404,
      "Hired": 17,
      "Hired%": "0.50%",
      "Rejected": 3387,
      "Rejected%": "99.50%",
      "Withdrew": 258,
    },
    {
      "Location": "Michigan",
      "Joveo Country": "United States",
      "Joveo State": "Michigan",
      "Hc Key": "us-mi",
      "Applicants": 100,
      "Hired": 13,
      "Hired%": "13.00%",
      "Rejected": 87,
      "Rejected%": "87.00%",
      "Withdrew": 5,
      "highlight": true
    },
    {
      "Location": "Texas",
      "Joveo Country": "United States",
      "Joveo State": "Texas",
      "Hc Key": "us-tx",
      "Applicants": 5234,
      "Hired": 89,
      "Hired%": "1.70%",
      "Rejected": 5145,
      "Rejected%": "98.30%",
      "Withdrew": 412,
    },
    {
      "Location": "New York",
      "Joveo Country": "United States",
      "Joveo State": "New York",
      "Hc Key": "us-ny",
      "Applicants": 4123,
      "Hired": 67,
      "Hired%": "1.63%",
      "Rejected": 4056,
      "Rejected%": "98.37%",
      "Withdrew": 356,
    },
  ];

export const applicantOverviewConfig = {
  title: "Applicants overview by",
  showTitle: true,
  mapConfig: {
    showTitle: false,
    showLegends: false,
    optionSelection: true,
    countrySelection: false,
    countryKey: "Joveo Country",
    stateKey: "Joveo State",
    hcKey: "Hc Key",
    countries: [
      { key: "United States", display: "United States" },
    ],
  },
  tableConfig: {
    columns: [
      { title: "Location", key: "Location", size: 120, type: "string" },
      { title: "Applicants", key: "Applicants", size: 100, type: "number", highlight: true, highlightThreshold: 150 },
      { title: "Hired", key: "Hired", size: 80, type: "number" },
      { title: "Hired%", key: "Hired%", size: 90, type: "percentage" },
      { title: "Rejected", key: "Rejected", size: 90, type: "number" },
      { title: "Rejected%", key: "Rejected%", size: 100, type: "percentage" },
      { title: "Withdrew", key: "Withdrew", size: 90, type: "number" },
    ],
  }
};

export const hiringFunnelTableConfig = {
  title: "Hiring funnel",
  showTitle: true,
  columns: [
    { title: "Location", key: "Location", size: 250, type: "string" },
    { title: "Applicants", key: "Applicants", size: 120, type: "number" },
    { title: "Hired", key: "Hired", size: 120, type: "number" },
    { title: "Hired%", key: "Hired%", size: 120, type: "percentage" },
    { title: "Rejected", key: "Rejected", size: 120, type: "number" },
    { title: "Rejected%", key: "Rejected%", size: 120, type: "percentage" },
    { title: "Withdrew", key: "Withdrew", size: 120, type: "number" },
  ],
};

export const socialPerformanceData = [
  [
    {
        "career_site_events.event_source": {
            "value": "CRM"
        },
        "visitors_info.total_visitors": {
            "value": 267,
            "filterable_value": "267.0"
        }
    },
    {
        "career_site_events.event_source": {
            "value": "Direct"
        },
        "visitors_info.total_visitors": {
            "value": 8205,
            "rendered": "8,205",
            "filterable_value": "8205.0"
        }
    },
    {
        "career_site_events.event_source": {
            "value": "Organic"
        },
        "visitors_info.total_visitors": {
            "value": 13801,
            "rendered": "13,801",
            "filterable_value": "13801.0"
        }
    },
    {
        "career_site_events.event_source": {
            "value": "Programmatic"
        },
        "visitors_info.total_visitors": {
            "value": 1108,
            "rendered": "1,108",
            "filterable_value": "1108.0"
        }
    },
    {
        "career_site_events.event_source": {
            "value": "Social"
        },
        "visitors_info.total_visitors": {
            "value": 155,
            "filterable_value": "155.0"
        }
    }
]
];

export const socialPerformanceConfig = {
  title: "Social performance",
  showTitle: true,
  columns: [
    { title: "Metric", key: "Metric", size: 250, type: "string" },
    { title: "Value", key: "Value", size: 120, type: "number" },
  ],
};