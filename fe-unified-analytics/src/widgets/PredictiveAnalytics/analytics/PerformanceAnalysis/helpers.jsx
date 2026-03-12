import { renderToStaticMarkup } from "react-dom/server";

import ChartTooltip from "../../../../components/common/ChartTooltip";

import { formatPredictiveMetrics } from "../../../../utils/predictiveAnalyticsFormatters";

export const LEGENDS = [
  { label: "Very high risk", color: "#FB5C5B", key: "VERY_HIGH_RISK" },
  { label: "High risk", color: "#FC8170", key: "HIGH_RISK" },
  { label: "Medium risk", color: "#FFBF94", key: "MEDIUM_RISK" },
  { label: "Low risk", color: "#A6F0AC", key: "LOW_RISK" },
  { label: "Very low risk", color: "#85CB8B", key: "VERY_LOW_RISK" },
];

export const constructChart = ({ data, config, dimension }) => {
  if (!data?.length || !config || !dimension) return null;
  const categories = [
    ...new Set(data.map((item) => item[dimension.column])),
  ].filter(Boolean);

  const series = LEGENDS.map((legend) => {
    const name = legend.label;
    const seriesData = categories.map((category) => {
      const entry = data.find((item) => item[dimension.column] === category);
      const avgTimeToFill = entry[config.timeToFillKey];
      const fillProbability = entry[config.fillProbabilityKey];
      const label = entry[config.labelKey];
      const color = LEGENDS.find((l) => l.label === label)?.color;
      const noOfJobs = entry[config.noOfJobsKey];
      return {
        x: avgTimeToFill,
        y: fillProbability,
        z: noOfJobs,
        name: category,
        color,
      };
    });
    return { name, data: seriesData };
  });

  const chartOptions = {
    chart: {
      type: "bubble",
      height: 320,
    },
    title: {
      text: "",
    },
    xAxis: {
      title: {
        text: "Time to fill (days)",
      },
      lineColor: "rgba(0, 0, 0, 0.12)",
      lineWidth: 1,
      tickLength: 0,
      labels: {
        formatter: function () {
          const value = Number(Number(this.value).toFixed(0));
          return value;
        },
      },
    },
    yAxis: {
      title: {
        text: "Fill probability (%)",
      },
      labels: {
        formatter: function () {
          return formatPredictiveMetrics({
            value: this.value,
            column: "Fill probability",
          }).replace("%", "");
        },
      },
      min: 0,
      max: 1,
    },
    tooltip: {
      useHTML: true,
      backgroundColor: "rgba(31, 31, 31, 0.9)",
      shared: true,
      formatter: function () {
        const entry = data.find((item) => item[dimension.column] === this.key);
        const title = `${this.key} ${
          entry?.[config.noOfJobsKey]
            ? `(${entry?.[config.noOfJobsKey]} orders)`
            : ""
        }`;
        const multiSeriesList = [
          {
            label: "Time to fill",
            value: formatPredictiveMetrics({
              value: entry[config.timeToFillKey],
              column: "Time to fill",
            }),
          },
          {
            label: "Fill probability",
            value: formatPredictiveMetrics({
              value: entry[config.fillProbabilityKey],
              column: "Fill probability",
            }),
          },
          {
            label: "Risk score",
            value: formatPredictiveMetrics({
              value: entry[config.riskScoreKey],
              column: "Risk score",
            }),
          },
        ];
        return renderToStaticMarkup(
          <ChartTooltip
            title={
              title.toLocaleLowerCase().charAt(0).toUpperCase() +
              title.toLocaleLowerCase().slice(1)
            }
            multiSeriesList={multiSeriesList}
          />,
        );
      },
    },
    plotOptions: {
      bubble: {
        opacity: 0.3,
        marker: {
          symbol: "circle",
          states: {
            hover: {
              enabled: true,
              lineColor: "rgb(100,100,100)",
            },
          },
        },
        states: {
          inactive: {
            enabled: false,
          },
        },
      },
    },
    series,
    legend: {
      enabled: false,
    },
    credits: {
      enabled: false,
    },
  };

  return chartOptions;
};
