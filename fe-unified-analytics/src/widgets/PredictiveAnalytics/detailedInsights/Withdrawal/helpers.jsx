import { renderToStaticMarkup } from "react-dom/server";

import ChartTooltip from "../../../../components/common/ChartTooltip";
import { formatPredictiveMetrics } from "../../../../utils/predictiveAnalyticsFormatters";
import { WidgetLabelText } from "../../../../pages/PredictiveAnalytics/styles";

export const PLOT_LEGENDS = [{ label: "Average withdrawal rate", color: "#82B2F9" }];

export const constructChart = ({ data, config }) => {
  if (!data?.length || !config) return null;

  const categories = [...new Set(data.map((item) => item[config.labelKey]))].filter(Boolean);

  const series = [
    {
      name: "Withdrawal rate (%)",
      data: categories.map(
        (category) =>
          data.find((item) => item[config.labelKey] === category)?.[config.countKey] || 0
      ),
    },
  ];

  const chartOptions = {
    chart: {
      type: "column",
      height: 350,
      backgroundColor: "transparent",
    },
    title: {
      text: null,
    },
    xAxis: {
      categories,
      title: {
        text: "Withdrawal rate (%)",
      },
      lineColor: "rgba(0, 0, 0, 0.12)",
      lineWidth: 1,
      tickLength: 0,
      labels: {
        useHTML: true,
        formatter: function () {
          return renderToStaticMarkup(
            <WidgetLabelText>{this.value.toLocaleLowerCase()}</WidgetLabelText>
          );
        },
      },
    },
    yAxis: {
      title: {
        text: "No of orders",
      },
      gridLineWidth: 0.5,
      gridLineColor: "#E0E0E0",
      gridLineDashStyle: "ShortDash",
      // plotLines: [
      //   {
      //     color: "#82B2F9",
      //     dashStyle: "ShortDash",
      //     value: data?.[0]?.[config.entityWithdrawalKey],
      //     width: 2,
      //   },
      // ]
    },
    plotOptions: {
      column: {
        borderRadius: 5,
        color: "#6E78D9",
      },
    },
    series,
    tooltip: {
      useHTML: true,
      backgroundColor: "rgba(31, 31, 31, 0.9)",
      formatter: function () {
        return renderToStaticMarkup(
          <ChartTooltip
            title={this.series.name}
            label={this.x + "%"}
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
