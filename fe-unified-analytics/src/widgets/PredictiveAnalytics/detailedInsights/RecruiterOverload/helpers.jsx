import { renderToStaticMarkup } from "react-dom/server";

import ChartTooltip from "../../../../components/common/ChartTooltip";

export const LEGENDS = [
  { label: "Risky orders", color: "#EF9A9A" },
  { label: "Others", color: "#649EF5" },
];

export const constructChart = ({ data, config }) => {
  if (!data?.length || !config) return null;

  const categories = [...new Set(data.map((item) => item[config.labelKey]))].filter(Boolean);

  const series = [
    {
      name: "Risky orders",
      data: categories.map(
        (category) =>
          data.find((item) => item[config.labelKey] === category)?.[config.riskyJobsKey] || 0
      ),
      color: "#EF9A9A",
    },
    {
      name: "Others",
      data: categories.map(
        (category) =>
          data.find((item) => item[config.labelKey] === category)?.[config.otherJobsKey] || 0
      ),
      color: "#649EF5",
    },
  ];

  const chartOptions = {
    chart: {
      type: "bar",
      height: 350,
      backgroundColor: "transparent",
      scrollablePlotArea: {
        minHeight: series?.[0]?.data?.length > 10 ? series?.[0]?.data?.length * 30 : 350,
        opacity: 1,
      },
    },
    title: {
      text: null,
    },
    xAxis: {
      categories,
      title: {
        text: "",
      },
      lineColor: "rgba(0, 0, 0, 0.12)",
      lineWidth: 1,
      tickLength: 0,
      labels: {
        enabled: true,
        style: {
          color: "#718096",
          fontSize: "12px",
          fontWeight: 400,
          fontFamily: "San Francisco",
        },
      },
    },
    yAxis: {
      title: {
        text: "",
      },
      gridLineWidth: 0,
      labels: {
        enabled: false,
      },
    },
    plotOptions: {
      series: {
        stacking: "normal",
      },
      bar: {
        pointWidth: 20,
        pointPadding: 0.3,
        states: {
          inactive: {
            enabled: false,
          },
        },
      },
    },
    series,
    tooltip: {
      backgroundColor: "rgba(31, 31, 31, 1)",
      useHTML: true,
      style: {
        zIndex: 101,
      },
      formatter: function () {
        return renderToStaticMarkup(
          <ChartTooltip
            title={this.series.name}
            label={this.x}
            value={`${this.y.toString()} orders`}
          />
        );
      },
    },
    credits: {
      enabled: false,
    },
    legend: {
      enabled: false,
    },
  };
  return chartOptions;
};
