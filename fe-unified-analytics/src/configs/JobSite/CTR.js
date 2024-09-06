export const CTR_CONFIG = {
  showTitle: true,
  title: "CTR",
  xAxisTargetKey: "ctr_percent.event_date",
  xAxisValueKey: "value",
  yAxisTargetKey: "ctr_percent.ctr_percent",
  yAxisValueKey: "value",
  scorePrefix: "Application:",
  optionIdKey: "display",
  optionValueKey: "display",
  progressBarColorRequired: true,
  optionSelection: true,
  multi : true,
  legends : true,
  applyChartBorder : true,
  seriesDataMap : [
    {
      display : "Applies",
      targetKey : "ctr_percent.applies",
      valueKey : "value",
      color : "#90CAF9"
    },
    {
      display : "CTR",
      targetKey : "ctr_percent.ctr_percent",
      valueKey : "value",
      color : "#546DFE"
    },
  ],
  options: [
    {
      targetKey: "traffic.unique_visitors",
      valueKey: "value",
      display: "Search results",
    },
    {
      targetKey: "traffic.total_visitors",
      valueKey: "value",
      display: "Job listings",
    },
  ],
};

export const CTR_DATA = [
  {
    "ctr_percent.event_date": {
      value: "2024-08-08",
    },
    "ctr_percent.ctr_percent": {
      value: 56,
    },
    "ctr_percent.applies": {
      value: 23,
    },
  },
  {
    "ctr_percent.event_date": {
      value: "2024-08-07",
    },
    "ctr_percent.ctr_percent": {
      value: 40,
    },
    "ctr_percent.applies": {
      value: 18,
    },
  },
];