import { renderToStaticMarkup } from "react-dom/server";

import ChartTooltip from "../../../../components/common/ChartTooltip";

import { formatPredictiveMetrics } from "../../../../utils/predictiveAnalyticsFormatters";

export const PLOT_LEGENDS = [
  { label: "Average time to fill", color: "#7681E8" },
  { label: "Average fill probability", color: "#82B2F9" },
];

export const constructChart = ({ data, config, insight }) => {
  if (!data?.length || !config || !insight) return null;
  const categories = [...new Set(data.map((item) => item[config.labelKey]))];

  const orderIds = JSON.parse(insight?.["Order Ids"]).map((id) =>
    id.toString(),
  );
  const series = config.legends.map((legend) => {
    const name = legend.label;
    const seriesData = categories.map((category) => {
      const entry = data.find((item) => item[config.labelKey] === category);
      const avgTimeToFill = entry[config.timeToFillKey];
      const fillProbability = entry[config.fillProbabilityKey];
      const color = (() => {
        if (orderIds.includes(entry["Job ID"])) {
          return config.affectedColor;
        }
        return config.nonAffectedColor;
      })();
      return {
        x: avgTimeToFill,
        y: fillProbability,
        name: category,
        color,
        marker: { radius: 6, opacity: config?.opacity || 0.5 },
      };
    });
    return { name, data: seriesData, marker: { symbol: "circle" } };
  });

  const chartOptions = {
    chart: {
      type: "scatter",
      height: 350,
    },
    title: {
      text: "",
    },
    xAxis: {
      title: {
        text: "Time to fill (days)",
        style: {
          fontSize: "12px",
          fontWeight: "400",
          color: "text.dark",
        },
      },
      lineColor: "rgba(0, 0, 0, 0.12)",
      lineWidth: 1,
      tickLength: 0,
      plotLines: [
        {
          color: "#7681E8",
          dashStyle: "ShortDash",
          value: data?.[0]?.[config.entityAvgTimeToFillKey],
          width: 2,
          // label: {
          //   text: `Avg. time to fill: ${formatPredictiveMetrics({ value: data?.[0]?.[config.entityAvgTimeToFillKey], column: "Time to fill" })}`,
          //   style: {
          //     fontSize: "12px",
          //   }
          // }
        },
      ],
    },
    yAxis: {
      title: {
        text: "Fill probability (%)",
        style: {
          fontSize: "12px",
          fontWeight: "400",
          color: "text.dark",
        },
      },
      min: 0,
      max: 1,
      labels: {
        formatter: function () {
          return formatPredictiveMetrics({
            value: this.value,
            column: "Fill probability",
          }).replace("%", "");
        },
      },
      plotLines: [
        {
          color: "#82B2F9",
          dashStyle: "ShortDash",
          value: data?.[0]?.[config.entityFillProbabilityKey],
          width: 2,
          // label: {
          //   text: `Avg. fill probability: ${formatPredictiveMetrics({
          //     value: data?.[0]?.[config.entityFillProbabilityKey],
          //     column: "Fill probability",
          //   })}`,
          //   style: {
          //     fontSize: "12px",
          //   },
          //   align: "right",
          //   x: 0,
          // },
        },
      ],
    },
    tooltip: {
      useHTML: true,
      backgroundColor: "rgba(31, 31, 31, 0.9)",
      shared: true,
      formatter: function () {
        const entry = data.find((item) => item[config.labelKey] === this.key);
        const title = entry[config.titleKey] || this.key;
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
          <ChartTooltip title={title} multiSeriesList={multiSeriesList} />,
        );
      },
    },
    plotOptions: {
      scatter: {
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
        jitter: {
          x: 0.005,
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
