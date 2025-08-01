import { renderToStaticMarkup } from 'react-dom/server';

import ChartTooltip from '../../../../../components/common/ChartTooltip';

import { formatNumberThousandSeparatedWithoutCurrency } from '../../../../../utils/helpers';

const COLORS = [
  "#525DC2",
  "#7681E8",
  "#649EF5",
  "#82B2F9",
  "#59CEE0",
  "#7CE0F0",
  "#85CB8B",
  "#C5E08C",
]

const FUNNEL_STAGES = [
  {
    label: "Clicks",
    key: "Clicks",
  },
  {
    label: "Applies",
    key: "Applies",
  },
  {
    label: "Sourced",
    key: "Sourced",
  },
  {
    label: "Interviews",
    key: "Interviews",
  },
  {
    label: "Submissions",
    key: "Submissions",
  },
  {
    label: "Offered",
    key: "Offered",
  },
  {
    label: "Onboardings",
    key: "Onboardings",
  },
  {
    label: "Starts",
    key: "Starts",
  },
]

const getSeriesData = (data, source) => {
  if (!data || !source) return null

  const stages = source !== "Sponsored" ? FUNNEL_STAGES.slice(2) : FUNNEL_STAGES

  const entries = [
    ...stages.map((stage, index) => ({
      y: data?.[stage.key] || 0,
      name: stage.label,
      color: COLORS[index % COLORS.length]
    })),
    {
      y: data[stages[stages.length - 1].key] === 0 ? 0.02 : data[stages[stages.length - 1].key],
      name: stages[stages.length - 1].label,
      color: COLORS[(stages.length - 1) % COLORS.length]
    },
  ]

  const seriesData = [
    {
      data: entries,
      zoneAxis: "x",
      zones: stages.map((_, index) => ({
        value: index + 1,
        color: COLORS[index % COLORS.length],
      })),
    },
  ];

  return seriesData;
};

export const constructChart = ({ data, source }) => {
  if (!data || !source) return null

  const chartOptions = {
    chart: {
      height: 140,
      width: 220,
      type: "areaspline",
      spacing: [0, 0, 0, 0],
      margin: [0, 0, 0, 0],
      plotBorderWidth: 0,
    },
    title: {
      text: "",
    },
    xAxis: {
      legend: {
        enabled: false,
      },
      labels: {
        enabled: false,
      },
      // lineWidth: 0,
      // tickLength: 0,
      // minPadding: 0,
      // maxPadding: 0,
      // gridLineWidth: 0,
    },
    yAxis: {
      visible: false,
      min: 0.01,
      legend: {
        enabled: false,
      },
      // type: "logarithmic",
    },
    legend: {
      enabled: false,
    },
    tooltip: {
      useHTML: true,
      followPointer: true,
      backgroundColor: "rgba(31, 31, 31, 0.9)",
      formatter: function () {
        console.log("this", this)
        const value = formatNumberThousandSeparatedWithoutCurrency(this.y === 0.02 ? 0 : this.y)
        return renderToStaticMarkup(
          <ChartTooltip
            label={this.key}
            value={value}
          />
        );
      },
    },
    credits: {
      enabled: false,
    },
    plotOptions: {
      areaspline: {
        marker: {
          enabled: false,
        },
      },
    },
    series: getSeriesData(data, source),
  };

  return chartOptions
};