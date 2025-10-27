export const publisherPerformanceData = [
  {
    Campaign: "Zip Recruiter",
    Currency: "$",
    Impressions: 753852,
    Clicks: 590,
    "CTR (%)": "0.08%",
    Conversions: 0,
    "Conversion Rate (%)": "0%",
    "Total Spend": 1463.42,
    CPC: 2.48,
    "Cost per Conversion": null,
    CPM: 1.94,
  },
  {
    Campaign: "Talroo",
    Currency: "$",
    Impressions: 97214,
    Clicks: 757,
    "CTR (%)": "0.78%",
    Conversions: 3,
    "Conversion Rate (%)": "0.4%",
    "Total Spend": 1445.54,
    CPC: 1.91,
    "Cost per Conversion": 481.85,
    CPM: 14.87,
  },
  {
    Campaign: "Galois",
    Currency: "$",
    Impressions: 34201,
    Clicks: 659,
    "CTR (%)": "1.93%",
    Conversions: 0,
    "Conversion Rate (%)": "0%",
    "Total Spend": 210.07,
    CPC: 0.32,
    "Cost per Conversion": null,
    CPM: 6.14,
  },
  {
    Campaign: "LinkedIn",
    Currency: "$",
    Impressions: 25628,
    Clicks: 1397,
    "CTR (%)": "5.45%",
    Conversions: 3,
    "Conversion Rate (%)": "0.21%",
    "Total Spend": 2378.17,
    CPC: 1.7,
    "Cost per Conversion": 792.72,
    CPM: 92.8,
  },
  {
    Campaign: "Facebook",
    Currency: "$",
    Impressions: 31153,
    Clicks: 1175,
    "CTR (%)": "3.77%",
    Conversions: 8,
    "Conversion Rate (%)": "0.68%",
    "Total Spend": 4137.46,
    CPC: 3.52,
    "Cost per Conversion": 517.18,
    CPM: 132.81,
  },
  {
    Campaign: "1jobs",
    Currency: "$",
    Impressions: 6074,
    Clicks: 192,
    "CTR (%)": "3.16%",
    Conversions: 5,
    "Conversion Rate (%)": "2.6%",
    "Total Spend": 524.51,
    CPC: 2.73,
    "Cost per Conversion": 104.9,
    CPM: 86.35,
  },
  {
    Campaign: "Hireme",
    Currency: "$",
    Impressions: 22017,
    Clicks: 560,
    "CTR (%)": "2.54%",
    Conversions: 3,
    "Conversion Rate (%)": "0.54%",
    "Total Spend": 437.38,
    CPC: 0.78,
    "Cost per Conversion": 145.79,
    CPM: 19.87,
  },
  {
    Campaign: "Craiglist",
    Currency: "$",
    Impressions: 266310,
    Clicks: 4285,
    "CTR (%)": "1.61%",
    Conversions: 0,
    "Conversion Rate (%)": "0%",
    "Total Spend": 288.92,
    CPC: 0.07,
    "Cost per Conversion": null,
    CPM: 1.08,
  },
  {
    Campaign: "Indeed",
    Currency: "$",
    Impressions: 152556,
    Clicks: 2641,
    "CTR (%)": "1.73%",
    Conversions: 0,
    "Conversion Rate (%)": "0%",
    "Total Spend": 307.7,
    CPC: 0.12,
    "Cost per Conversion": null,
    CPM: 2.02,
  },
  {
    Campaign: "Angel.CO",
    Currency: "$",
    Impressions: 110562,
    Clicks: 2875,
    "CTR (%)": "2.60%",
    Conversions: 75,
    "Conversion Rate (%)": "2.61%",
    "Total Spend": 7678.539999999999,
    CPC: 2.67,
    "Cost per Conversion": 102.38,
    CPM: 69.45,
  },
];

export const publisherPerformanceConfig = {
  showTitle: true,
  title: "Compare by",
  height: 200,
  optionSelection: true,
  plotRatio: true,
  legends: false,
  multiColor: false,
  filterTargets: [
    {
      globalKey: "compareBy",
      localKey: "compareBy",
    },
  ],
  filters: [
    {
      name: "compareBy",
      type: "trigger",
      updateKey: "compareBy",
      selectionType: "single",
      options: [
        {
          display: "Campaign",
          value: "campaign",
          xAxisKey: "Campaign",
        },
        {
          display: "Platform",
          value: "platform",
          xAxisKey: "Platform",
        },
      ],
    },
    {
      name: "metrics",
      selectionType: "multi",
      options: [
        {
          display: "Impressions",
          key: "Impressions",
          scale: "logarithmic",
        },
        {
          display: "Clicks",
          key: "Clicks",
          scale: "logarithmic",
        },
        {
          display: "CTR",
          key: "CTR (%)",
          type: "percentage",
        },
        {
          display: "Conversions",
          key: "Conversions",
        },
        {
          display: "Conversion Rate",
          key: "Conversion Rate (%)",
          type: "percentage",
        },
        {
          display: "Spend",
          key: "Total Spend",
        },
        {
          display: "CPC",
          key: "CPC",
        },
        {
          display: "Cost Per Conversion",
          key: "Cost per Conversion",
        },
        {
          display: "CPM",
          key: "CPM",
        },
      ],
    },
  ],
};

export const publisherPerformanceFilters = {
  compareBy: "campaign",
};

export const slotsAndPostingUtilizationData = 
   [
      {
          "open_jobs_overview.difficulty_category": {
              "value": "Total slots"
          },
          "open_jobs_overview.on_track": {
              "value": 32
          },
          "open_jobs_overview.at_risk": {
              "value": 159472,
              "rendered": "159,472"
          }
      },
      {
          "open_jobs_overview.difficulty_category": {
              "value": "Total postings"
          },
          "open_jobs_overview.on_track": {
              "value": 2
          },
          "open_jobs_overview.at_risk": {
              "value": 6540,
              "rendered": "6,540"
          }
      }
  ]

export const slotsAndPostingUtilizationConfig = {
   "showTitle": true,
   "title": "Slots and posting utilization",
   "labelTargetKey": "open_jobs_overview.difficulty_category",
   "labelValueKey": "value",
   "valueType": "sum",
   "orientation": "horizontal",
   "hideBorder": true,
   "breakupDataMap": [
       {
           "label": "Utilized",
           "dataTargetKey": "open_jobs_overview.on_track",
           "dataValueKey": "value"
       },
       {
           "label": "Vacant",
           "dataTargetKey": "open_jobs_overview.at_risk",
           "dataValueKey": "value"
       }
   ],
   "colors": [
       "#4DCFE1",
       "#5C6BC0",
       "#64B4F6"
   ]
}

export const breakdownByData = [
   {
       "source_breakdown.event_source": {
           "value": "Pay-per-click publisher"
       },
       "source_breakdown.total_applies": {
           "value": 5385,
           "rendered": "5,385"
       },
       "source_breakdown.total_hires": {
           "value": 342
       }
   },
   {
       "source_breakdown.event_source": {
           "value": "Slots & postings"
       },
       "source_breakdown.total_applies": {
           "value": 13096,
           "rendered": "13,096"
       },
       "source_breakdown.total_hires": {
           "value": 690
       }
   },
]

export const breakdownByConfig = {
   "showTitle": true,
   "title": "Source breakdown",
   "optionSelection": true,
   "colors": [
       "#6E79D8",
       "#7BDFEF",
   ],
   "labelTargetKey": "source_breakdown.event_source",
   "labelValueKey": "value",
   "optionIdKey": "display",
   "optionValueKey": "display",
   "options": [
       {
           "targetKey": "source_breakdown.total_applies",
           "valueKey": "value",
           "display": "Total applies"
       },
       {
           "targetKey": "source_breakdown.total_hires",
           "valueKey": "value",
           "display": "Total hires"
       }
   ],
   // "orientation": "vertical",
   "chartHeight": 220
}