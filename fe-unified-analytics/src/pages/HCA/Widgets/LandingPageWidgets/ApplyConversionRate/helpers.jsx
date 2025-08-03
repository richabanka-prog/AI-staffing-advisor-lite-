// helpers.js
import { renderToStaticMarkup } from "react-dom/server";
import ChartTooltip from "../../../../../components/common/ChartTooltip";
import { formatNumberThousandSeparatedWithoutCurrency, formatUAData } from "../../../../../utils/helpers";

export const constructBarChart = ({ data, config }) => {
   console.log("data", data);
   console.log("config", config);
  if (!data?.length || !config) return null;
  const colors = config.colors;

  return {
    chart: {
      type: "column",
      height: 350,
      width: 650,
    },
    title: {
      text: null,
    },
    credits: {
      enabled: false,
    },
    labels: {
      enabled: true,
    },
    xAxis: {
      categories: data.map((item) => item[config.columnKey]),
      labels: {
        style: {
          fontSize: "12px",
          color: "#777777",
        },
      },
      title: {
        text: config?.xAxisLabel || "",
      },
      lineColor: "#929AAF",
      lineWidth: 2,
    },
    yAxis: {
      min: 0,
      title: {
        text: config?.yAxisLabel || "",
      },
      labels: {
        enabled: true,
        style: {
          fontSize: "12px",
          color: "#777777",
        },
        formatter: function() {
          return formatNumberThousandSeparatedWithoutCurrency(this.value, "compact");
        },
      },
    },
    tooltip: {
      useHTML: true,
      enabled: true,
      backgroundColor: "rgba(31, 31, 31, 0.9)",
      formatter: function () {
        const categoryName = this.key;
        const label = this.series.name;
        const value = formatUAData({
          column: categoryName,
          value: this.y,
          type: "standard",
        });

        return renderToStaticMarkup(
          <ChartTooltip label={categoryName} value={value} />
        );
      },
    },
    plotOptions: {
      column: {
        pointWidth: config?.barWidth || 15,
        borderRadius: {
          radius: 5,
        },
        dataLabels: {
          enabled: false,
          style: {
            fontSize: "11px",
            color: "#6E78D9",
          },
          formatter: function() {
            return formatNumberThousandSeparatedWithoutCurrency(this.y, "compact");
          },
        },
      },
    },
    colors,
    series: [
      {
        ...(config?.seriesName && { name: config.seriesName }), // Only include name if seriesName exists
        colorByPoint: false,
        data: data.map((item, index) => ({
          name: item[config.columnKey],
          y: item[config.valueKey],
          color: config?.colors[index],
        })),
        showInLegend: !!config?.seriesName, // Only show in legend if seriesName exists
        marker: {
          enabled: !!config?.seriesName, // Enable marker only if seriesName exists
        },
      },
    ],
  };
};