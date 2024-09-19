export const TRAFFIC_CONFIG = {
  showTitle: true,
  title: "Traffic",
  scoreTargetKey: "traffic.total_visitors",
  scoreValueKey: "value",
  scoreParseType : "sum",
  xAxisTargetKey: "traffic.event_timestamp_date",
  xAxisValueKey: "value",
  scorePrefix: "Total",
  optionIdKey: "display",
  optionValueKey: "display",
  progressBarColorRequired: true,
  optionSelection: true,
  showStat : true,
  options: [
    {
      targetKey: "traffic.unique_visitors",
      valueKey: "value",
      display: "Unique visitors",
    },
    {
      targetKey: "traffic.total_visitors",
      valueKey: "value",
      display: "Total visitors",
    },
    {
      targetKey: "traffic.new_visitors",
      valueKey: "value",
      display: "New visitors",
    },
    {
      targetKey: "traffic.returning_visitors",
      valueKey: "value",
      display: "Returning visitors",
    },
  ],
};

export const TRAFFIC_DATA = [
  {
    "traffic.event_timestamp_date": {
      value: "2024-08-01",
    },
    "traffic.unique_visitors": {
      value: 1012,
      rendered: "1,012",
    },
    "traffic.new_visitors": {
      value: 752,
    },
    "traffic.returning_visitors": {
      value: 63,
    },
    "traffic.total_visitors": {
      value: 1075,
      rendered: "1,075",
    },
  },
  {
    "traffic.event_timestamp_date": {
      value: "2024-08-02",
    },
    "traffic.unique_visitors": {
      value: 801,
    },
    "traffic.new_visitors": {
      value: 668,
    },
    "traffic.returning_visitors": {
      value: 80,
    },
    "traffic.total_visitors": {
      value: 881,
    },
  },
  {
    "traffic.event_timestamp_date": {
      value: "2024-08-03",
    },
    "traffic.unique_visitors": {
      value: 583,
    },
    "traffic.new_visitors": {
      value: 498,
    },
    "traffic.returning_visitors": {
      value: 23,
    },
    "traffic.total_visitors": {
      value: 606,
    },
  },
  {
    "traffic.event_timestamp_date": {
      value: "2024-08-04",
    },
    "traffic.unique_visitors": {
      value: 490,
    },
    "traffic.new_visitors": {
      value: 412,
    },
    "traffic.returning_visitors": {
      value: 18,
    },
    "traffic.total_visitors": {
      value: 508,
    },
  },
  {
    "traffic.event_timestamp_date": {
      value: "2024-08-05",
    },
    "traffic.unique_visitors": {
      value: 178,
    },
    "traffic.new_visitors": {
      value: 154,
    },
    "traffic.returning_visitors": {
      value: 10,
    },
    "traffic.total_visitors": {
      value: 188,
    },
  },
];
