export const PerformanceOverviewData = [
   {
       "Prev Current": "Previous",
       "Date": "2025-07-17",
       "Time to complete application": 2215.85,
       "Time saved": 1.37
   },
   {
       "Prev Current": "Previous",
       "Date": "2025-07-18",
       "Time to complete application": 2165.16,
       "Time saved": 1.39
   },
   {
       "Prev Current": "Previous",
       "Date": "2025-07-19",
       "Time to complete application": 2819.49,
       "Time saved": 1.7
   },
   {
       "Prev Current": "Previous",
       "Date": "2025-07-20",
       "Time to complete application": 2861.45,
       "Time saved": 1.77
   },
   {
       "Prev Current": "Previous",
       "Date": "2025-07-21",
       "Time to complete application": 3225.06,
       "Time saved": 1.66
   },
   {
       "Prev Current": "Previous",
       "Date": "2025-07-22",
       "Time to complete application": 3677.81,
       "Time saved": 1.67
   },
   {
       "Prev Current": "Previous",
       "Date": "2025-07-23",
       "Time to complete application": 4101.54,
       "Time saved": 1.93
   },
   {
       "Prev Current": "Previous",
       "Date": "2025-07-24",
       "Time to complete application": 5008.87,
       "Time saved": 2.4
   },
   {
       "Prev Current": "Previous",
       "Date": "2025-07-25",
       "Time to complete application": 5908.17,
       "Time saved": 2.57
   },
   {
       "Prev Current": "Previous",
       "Date": "2025-07-26",
       "Time to complete application": 5364.58,
       "Time saved": 2.43
   },
   {
       "Prev Current": "Previous",
       "Date": "2025-07-27",
       "Time to complete application": 5940.45,
       "Time saved": 2.47
   },
   {
       "Prev Current": "Previous",
       "Date": "2025-07-28",
       "Time to complete application": 6164.57,
       "Time saved": 2.44
   },
   {
       "Prev Current": "Previous",
       "Date": "2025-07-29",
       "Time to complete application": 4712.69,
       "Time saved": 1.85
   },
   {
       "Prev Current": "Previous",
       "Date": "2025-07-30",
       "Time to complete application": 1521.55,
       "Time saved": 1.98
   },
   {
       "Prev Current": "Previous",
       "Date": "2025-07-31",
       "Time to complete application": 959.76,
       "Time saved": 1.89
   },
   {
       "Prev Current": "Current",
       "Date": "2025-08-01",
       "Time to complete application": 3502.49,
       "Time saved": 2.19
   },
   {
       "Prev Current": "Current",
       "Date": "2025-08-02",
       "Time to complete application": 3275.11,
       "Time saved": 1.57
   },
   {
       "Prev Current": "Current",
       "Date": "2025-08-03",
       "Time to complete application": 3327.79,
       "Time saved": 1.83
   },
   {
       "Prev Current": "Current",
       "Date": "2025-08-04",
       "Time to complete application": 3466.87,
       "Time saved": 1.92
   },
   {
       "Prev Current": "Current",
       "Date": "2025-08-05",
       "Time to complete application": 3350.6,
       "Time saved": 1.88
   },
   {
       "Prev Current": "Current",
       "Date": "2025-08-06",
       "Time to complete application": 3401.79,
       "Time saved": 1.82
   },
   {
       "Prev Current": "Current",
       "Date": "2025-08-07",
       "Time to complete application": 3132.7,
       "Time saved": 1.48
   },
   {
       "Prev Current": "Current",
       "Date": "2025-08-08",
       "Time to complete application": 3313.8,
       "Time saved": 1.59
   },
   {
       "Prev Current": "Current",
       "Date": "2025-08-09",
       "Time to complete application": 2887.75,
       "Time saved": 1.5
   },
   {
       "Prev Current": "Current",
       "Date": "2025-08-10",
       "Time to complete application": 3441.73,
       "Time saved": 1.77
   },
   {
       "Prev Current": "Current",
       "Date": "2025-08-11",
       "Time to complete application": 3101.41,
       "Time saved": 1.95
   },
   {
       "Prev Current": "Current",
       "Date": "2025-08-12",
       "Time to complete application": 3233.11,
       "Time saved": 1.75
   },
   {
       "Prev Current": "Current",
       "Date": "2025-08-13",
       "Time to complete application": 3212.31,
       "Time saved": 1.67
   },
   {
       "Prev Current": "Current",
       "Date": "2025-08-14",
       "Time to complete application": 3164.8,
       "Time saved": 1.73
   }
];

export const PerformanceOverviewConfig = {
    "showTitle": true,
    "title": "Performance overview (speed)",
    "descriptionSuffix": " from previous period",
    "iconHeight": 24,
    "iconWidth": 24,
    "isDiffIconRequired": true,
    "descriptionDefaultText": "No change from previous period",
    "parseDiffFromPrevious": true,
    "prevCurrentKey": "Prev Current",
    "xAxisKey": "Date",
    "dataConfig": [
      {
        "title": "Time to complete application",
        "key": "Time to complete application",
        "type": "time",
        "diffType": "reverse",
        "parseType": "average"
      },
      {
        "title": "Time saved",
        "key": "Time saved",
        "type": "number",
        "diffType": "reverse",
        "parseType": "average"
      }
    ],
    "orientation": "vertical",
    "width": 350
  }