import React from "react";
import { renderToStaticMarkup } from "react-dom/server";

import ChartTooltip from "../../../../../components/common/ChartTooltip";

import { formatNumberThousandSeparatedWithoutCurrency, formatUAData } from "../../../../../utils/helpers";

const COLUMN_COLOR = "#6E78D9";
export const constructChartOptions = ({
  data,
  config,
}) => {
  if (!data?.length || !config) return null;

  return {
    chart: {
      type: "bar",
      height: config?.chartHeight || 280,
    },
    title: {
      text: null,
    },
    credits: {
      enabled: false,
    },
    xAxis: {
      type: "category",
      categories: data.map(item => item[config?.labelKey]),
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
        enabled: false,
      },
      opposite: true,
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
      backgroundColor: "rgba(31, 31, 31, 0.9)",
      formatter: function () {
        const categoryName = this.key;
        const value = formatUAData({
          column: categoryName,
          value: this.y,
          type: "standard",
        });

        return renderToStaticMarkup(
          <ChartTooltip
            title={categoryName}
            label={config?.label}
            value={value}
          />
        );
      },
    },
    legend: {
      enabled: false,
    },
    plotOptions: {
      column: {
        pointWidth: 15,
        borderRadius: {
          radius: 5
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
      series: {
        lineWidth: 3,
        states: {
          inactive: {
            opacity: 1,
          },
        },
      },
    },
    series: [
      {
        name: config?.label,
        data: data.map((item, index) => ({
          y: item[config?.valueKey] || 0,
          color: config?.colors?.[index] || COLUMN_COLOR,
        })),
      },
    ],
  };
};
