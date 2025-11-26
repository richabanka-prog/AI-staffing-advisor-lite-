export const ConversionFunnelData = [
          {
              "Metric": "Clicks",
              "SortBy": 0,
              "Values": 19465,
              "Conversion from previous state": null,
              "Drop from previous state": null
          },
          {
              "Metric": "Apply Starts",
              "SortBy": 1,
              "Values": 5202,
              "Conversion from previous state": "26.72%",
              "Drop from previous state": "73.28%"
          },
          {
              "Metric": "Applies",
              "SortBy": 2,
              "Values": 2093,
              "Conversion from previous state": "40.23%",
              "Drop from previous state": "59.77%"
          },
          {
              "Metric": "Hires",
              "SortBy": 3,
              "Values": 75,
              "Conversion from previous state": "3.58%",
              "Drop from previous state": "96.42%"
          }
  ];


  export const ConversionFunnelConfig = {
   "showTitle": true,
   "showLogScale": false,
   "title": "Hiring funnel",
   "viewMore": true,
   "dataConfig": {
       "titleKey": "Metric",
       "statKey": "Values",
       "conversionKey": "Conversion from previous state",
       "dropKey": "Drop from previous state"
   },
   "viewMoreDisabled": false
};
  