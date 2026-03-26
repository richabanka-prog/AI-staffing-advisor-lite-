import { renderToStaticMarkup } from "react-dom/server";
import {
  formatNumberThousandSeparatedWithoutCurrency,
  formatUAData,
} from "../../../../../utils/helpers";
import ChartTooltip from "../../../../../components/common/ChartTooltip";

export const constructBarChart = ({ data, config }) => {
  if (!data?.length || !config) return null;
  const colors = config.colors;

  return {
    chart: {
      type: "column",
      height: 250,
      width: 450,
    },
    credits: {
      enabled: false,
    },
    title: {
      text: null,
    },
    xAxis: {
      categories: data.map((item) => item[config.columnKey]),
      labels: {
        style: {
          fontSize: "12px",
          color: "#777777",
        },
      },
      lineColor: "#929AAF",
      lineWidth: 2,
    },
    yAxis: {
      min: 0,
      title: {
        text: null,
      },
      labels: {
        style: {
          color: "#777777",
        },
        formatter: function () {
          const val = this.value;
          return formatNumberThousandSeparatedWithoutCurrency(val, "compact");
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
          <ChartTooltip title={categoryName} label={label} value={value} />
        );
      },
    },
    plotOptions: {
      column: {
        pointWidth: 15,
        borderRadius: {
          radius: 5,
        },
        dataLabels: {
          enabled: false,
          style: {
            fontSize: "11px",
            color: "#6E78D9",
          },
          formatter: function () {
            return formatNumberThousandSeparatedWithoutCurrency(this.y, "compact");
          },
        },
      },
    },
    colors,
    series: [
      {
        name: "Target",
        data: data.map((item) => item.Target),
        color: colors[0],
      },
      {
        name: "Current Pipeline",
        data: data.map((item) => item.Current),
        color: colors[1],
      },
    ],
  };
};
