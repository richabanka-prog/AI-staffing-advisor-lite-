// Pie Chart Data - Response Confidence Distribution
const pieChartData = [
  {
    name: "Questions answered with low confidence",
    value: 3750,
    percentage: 16.7,
    color: "#F4A582"
  },
  {
    name: "Questions answered with high confidence",
    value: 18750,
    percentage: 83.3,
    color: "#92C47D"
  }
];

// Line Chart Data - Low confidence responses over time
const lineChartData = [
  { date: "2025-11-01", percentage: 5.0 },
  { date: "2025-11-02", percentage: 4.9 },
  { date: "2025-11-03", percentage: 4.8 },
  { date: "2025-11-04", percentage: 4.7 },
  { date: "2025-11-05", percentage: 4.6 },
  { date: "2025-11-06", percentage: 4.5 },
  { date: "2025-11-07", percentage: 4.4 },
  { date: "2025-11-08", percentage: 4.5 },
  { date: "2025-11-09", percentage: 4.6 },
  { date: "2025-11-10", percentage: 4.5 },
  { date: "2025-11-11", percentage: 4.4 },
  { date: "2025-11-12", percentage: 4.3 },
  { date: "2025-11-13", percentage: 4.5 },
  { date: "2025-11-14", percentage: 5.2 },
  { date: "2025-11-15", percentage: 5.3 },
  { date: "2025-11-16", percentage: 5.1 },
  { date: "2025-11-17", percentage: 5.0 },
  { date: "2025-11-18", percentage: 4.9 },
  { date: "2025-11-19", percentage: 5.0 },
  { date: "2025-11-20", percentage: 5.5 },
  { date: "2025-11-21", percentage: 6.2 },
  { date: "2025-11-22", percentage: 6.8 },
  { date: "2025-11-23", percentage: 7.5 },
];

export const ResponseConfidenceAnalysisData = {
  pieChartData,
  lineChartData,
  totalQuestions: 27889
};

export const ResponseConfidenceAnalysisConfig = {
  showTitle: true,
  title: "Response confidence analysis",
  
  pieChartConfig: {
    colors: ["#F4A582", "#92C47D"],
    showTitle: false,
    totalLabel: "Total questions",
    innerSize: "70%",
  },
  
  lineChartConfig: {
    showTitle: true,
    title: "Low confidence responses over time",
    xAxisKey: "date",
    yAxisKey: "percentage",
    yAxisLabel: "",
    xAxisLabel: "",
    color: "#6E78D9",
    strokeWidth: 2,
    showTotalStat: false,
    showBottomStats: false,
    yAxisSuffix: "%",
    yAxisMax: 10,
    yAxisMin: 0,
    chartHeight: 180,
  }
};

