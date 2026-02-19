import { renderToStaticMarkup } from "react-dom/server";

import ChartTooltip from "../../../../components/common/ChartTooltip";
import { formatNumberThousandSeparatedWithoutCurrency } from "../../../../utils/helpers";

/**
 * Build stats for single-funnel view: one row per stage with title, value, drop.
 */
export const constructStats = ({ data, config }) => {
  if (!data?.length || !config) return [];
  return data.map((item) => ({
    title: item[config.labelKey],
    value: formatNumberThousandSeparatedWithoutCurrency(
      item[config.valueKey],
      "compact",
    ),
    drop: item[config.dropKey] ?? null,
  }));
};

/**
 * Build Highcharts options for a single purple areaspline series.
 */
export const constructChart = ({ data, config, onLoad }) => {
  if (!data?.length || !config) return null;

  const seriesData = [
    ...data.map((item) => ({
      y:
        item[config.valueKey] === 0 ? 0.02 : Number(item[config.valueKey]),
      name: item[config.labelKey],
    })),
    {
      y:
        data[data.length - 1][config.valueKey] === 0
          ? 0.02
          : Number(data[data.length - 1][config.valueKey]),
      name: data[data.length - 1][config.labelKey],
    },
  ];

  const chartOptions = {
    chart: {
      height: 280,
      spacing: [0, 0, 0, 0],
      margin: [0, 0, 0, 0],
      plotBorderWidth: 0,
      events: {
        render() {
          onLoad?.(this.plotSizeX);
        },
      },
    },
    title: { text: "" },
    xAxis: {
      labels: { enabled: false },
      plotLines: data.map((_, index) => ({
        value: index + 1,
        color: "#CBD5E0",
        width: 1,
        zIndex: 10,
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
    },
    legend: { enabled: false },
    tooltip: {
      useHTML: true,
      followPointer: true,
      backgroundColor: "rgba(31, 31, 31, 0.9)",
      formatter: function () {
        const point = this.points?.[0] ?? this;
        const y = point.y === 0.02 ? 0 : point.y;
        const value = formatNumberThousandSeparatedWithoutCurrency(y);
        return renderToStaticMarkup(
          <ChartTooltip
            title={point.key}
            multiSeriesList={[{ label: "Value", value }]}
          />,
        );
      },
    },
    credits: { enabled: false },
    plotOptions: {
      areaspline: {
        marker: { enabled: false },
      },
    },
    series: [
      {
        type: "areaspline",
        data: seriesData,
        color: "#525DC2",
        fillOpacity: 1,
        states: { inactive: { opacity: 1 } },
      },
    ],
  };

  return chartOptions;
};
