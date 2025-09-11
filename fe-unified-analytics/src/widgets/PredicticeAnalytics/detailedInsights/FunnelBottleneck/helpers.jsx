import { renderToStaticMarkup } from 'react-dom/server';

import ChartTooltip from '../../../../components/common/ChartTooltip';

import { formatNumberThousandSeparatedWithoutCurrency } from '../../../../utils/helpers';

export const LEGENDS = [
  { label: "Orders with funnel bottleneck", color: "#7681E8" },
  { label: "Orders without funnel bottleneck", color: "#C5CAE9" },
]

export const BOTTLENECK_MESSAGE = " stage shows the largest drop-off compared to healthy orders, indicating a potential "

// const STAGE_MAP = {
//   "sourcing": "Sourced",
//   "submission": "Submissions",
//   "interview": "Interview",
//   "offer": "Offer",
//   "hired": "Hired",
//   "confirmed": "Confirmed",
// }

export const constructStats = ({ data, config, insight }) => {
  return data.map((item) => {
    const bottleneckStage = insight?.["Dimension Value"]
    return {
      title: item[config.labelKey],
      value: formatNumberThousandSeparatedWithoutCurrency(item[config.valueKey], "compact"),
      drop: !!item[config.dropKey] ? item[config.dropKey] : null,
      overallValue: formatNumberThousandSeparatedWithoutCurrency(item[config.overallValueKey], "compact"),
      overallDrop: !!item[config.overallDropKey] ? item[config.overallDropKey] : null,
      isBottleneck: item[config.labelKey] === bottleneckStage,
    }
  })
}

const getSeriesData = (data, config) => {
  if (!data?.length || !config) return null

  const entries = [
    ...data.map((item) => ({
      y: item[config.valueKey] === 0 ? 0.02 : item[config.valueKey],
      name: item[config.labelKey],
    })),
    {
      y: data[data.length - 1][config.valueKey] === 0 ? 0.02 : data[data.length - 1][config.valueKey],
      name: data[data.length - 1][config.labelKey],
    },
  ]

  const overallSeries = [
    ...data.map((item) => ({
      y: item[config.overallValueKey] === 0 ? 0.02 : item[config.overallValueKey],
      name: item[config.labelKey],
    })),
    {
      y: data[data.length - 1][config.overallValueKey] === 0 ? 0.02 : data[data.length - 1][config.overallValueKey],
      name: data[data.length - 1][config.labelKey],
    },
  ]

  const seriesData = [
    {
      type: "areaspline",
      data: entries,
      color: "#7681E8",
      states: {
        inactive: {
          opacity: 1,
        },
      },
    },
    {
      type: "areaspline",
      data: overallSeries,
      color: "#C5CAE94D",
      states: {
        inactive: {
          opacity: 1,
        },
      },
    },
  ];

  return seriesData;
};

export const constructChart = ({ data, config, onLoad }) => {
  if (!data?.length || !config) return null

  const chartOptions = {
    chart: {
      height: 300,
      spacing: [0, 0, 0, 0],
      margin: [0, 0, 0, 0],
      plotBorderWidth: 0,
      events: {
        render() {
          onLoad(this.plotSizeX)
        },
      }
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
      plotLines: data.map((item, index) => ({
        value: index + 1,
        color: "#CBD5E0",
        width: 1,
      })),
      lineWidth: 0,
      tickLength: 0,
      minPadding: 0,
      maxPadding: 0,
      gridLineWidth: 0,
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
      shared: true,
      formatter: function () {
        const [entry, overall] = this.points
        const multiSeriesList = [
          {
            label: "Bottleneck orders average",
            value: formatNumberThousandSeparatedWithoutCurrency(entry.y === 0.02 ? 0 : entry.y),
          },
          {
            label: "Healthy orders average",
            value: formatNumberThousandSeparatedWithoutCurrency(overall.y === 0.02 ? 0 : overall.y),
          },
        ]
        return renderToStaticMarkup(
          <ChartTooltip
            title={this.key}
            multiSeriesList={multiSeriesList}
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
      // series: {
      //   stacking: "stream",
      // }
    },
    series: getSeriesData(data, config),
  };

  return chartOptions
};