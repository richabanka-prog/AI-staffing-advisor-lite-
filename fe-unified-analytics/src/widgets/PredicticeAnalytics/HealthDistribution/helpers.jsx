import { RISK_LABEL_MAP } from "../../../pages/PredictiveAnalytics/constants";

const COLORS = [
  {
    linearGradient: {
      x1: 0,
      x2: 0,
      y1: 1,
      y2: 0
    },
    stops: [
      [0, '#FA5959'],
      [1, '#FC8372']
    ]
  },
  {

    linearGradient: {
      x1: 0,
      x2: 0,
      y1: 0,
      y2: 1
    },
    stops: [
      [0, '#FC8372'],
      [1, '#FEAE8A']
    ]
  },
  {
    linearGradient: {
      x1: 0,
      x2: 0,
      y1: 1,
      y2: 0
    },
    stops: [
      [0, '#FEAE8A'],
      [1, '#D5C592']
    ]
  },
  {
    linearGradient: {
      x1: 0,
      x2: 0,
      y1: 1,
      y2: 0
    },
    stops: [
      [0, '#D5C592'],
      [1, '#9DC98D']
    ]
  },
  {
    linearGradient: {
      x1: 0,
      x2: 0,
      y1: 1,
      y2: 0
    },
    stops: [
      [0, '#9DC98D'],
      [1, '#85CB8B']
    ]
  }
]

const getColor = (order, value) => {
  const index = order.indexOf(value);
  return COLORS[index] || COLORS[0];
}

export const getJobSeries = ({
  categories,
  data,
  selectedDimension,
  selectedMetric,
}) => {
  const dimensionMap = categories.reduce((acc, category) => {
    const itemsInCategory = data.filter((item) => item[selectedDimension.key] === category);
    const labelCounts = itemsInCategory.reduce((labelAcc, item) => {
      const label = item[selectedMetric.labelKey];
      if (label) {
        labelAcc[label] = (labelAcc[label] || 0) + 1;
      }
      return labelAcc;
    }, {});

    const total = Object.values(labelCounts).reduce((acc, count) => acc + count, 0);
    const labelPercentages = {};
    Object.keys(labelCounts).forEach(label => {
      labelPercentages[label] = total > 0 ? (labelCounts[label] / total) * 100 : 0;
    });

    acc[category] = [labelCounts, labelPercentages];
    return acc;
  }, {});

  const series = [...selectedMetric.order].reverse().map((label, index) => ({
    name: RISK_LABEL_MAP[label]?.label || label,
    data: Object.entries(dimensionMap).map(([category, metrics]) => metrics[1][label] || 0),
    color: [...COLORS].reverse()[index],
  }));
  return series;
}

export const getHealthSeries = ({
  clientHealthData,
  costCenterHealthData,
  selectedDimension,
  selectedMetric,
}) => {
  const data = selectedDimension.key === "Client" ? clientHealthData : costCenterHealthData;

  const series = [
    {
      name: `${selectedDimension.display} health`,
      data: data.map(item => ({
        y: parseFloat(item[selectedMetric.key]) * 100,
        color: getColor(selectedMetric.order, item[selectedMetric.labelKey]),
      }))
    }
  ]
  return series;
}