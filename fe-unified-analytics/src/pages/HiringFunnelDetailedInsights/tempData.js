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
    },
    {
      title: "Fill rate",
      metricKey: "Fill Rate",
      diffKey: "Fill Rate Diff",
      type: "percentage",
      showTrend: true,
      diffType: "normal",
    },
    {
      title: "Time to hire",
      metricKey: "Time to Hire",
      diffKey: "Time to Hire Diff",
      suffix: "DAYS",
      type: "string",
      showTrend: true,
      diffType: "normal",
    },
    {
      title: "Apply to hire conversion",
      metricKey: "Apply to Hire Conversion",
      diffKey: "Apply to Hire Conversion Diff",
      type: "percentage",
      showTrend: true,
      diffType: "normal",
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
