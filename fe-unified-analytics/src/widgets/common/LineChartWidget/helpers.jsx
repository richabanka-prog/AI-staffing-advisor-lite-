import React from "react";
import { renderToStaticMarkup } from "react-dom/server";

import ChartTooltip from "../../../components/common/ChartTooltip";
import { formatDateForWidget, parseSecondsForLabel } from "../../../utils/dateHelpers";
import { formatNumberThousandSeparatedWithoutCurrency } from "../../../utils/helpers";

const gradient = {
  linearGradient: { x1: 0, x2: 0, y1: 0, y2: 1 },
  stops: [
    [0, "#89CB8C"],
    [1, "#F57850"],
  ],
};

export const constructChart = (data, config, selectedFilter, uiConfig) => {
  if (!data?.length || !config) return null;

  const yAxisKey = selectedFilter?.key || config?.yAxisKey;
  const yAxisLabel = selectedFilter?.label || config?.yAxisLabel;
  const yAxisType = selectedFilter?.type || "number";

  return {
    chart: {
      height: config?.chartHeight || 220,
      spacing: [config?.spacingTop || 10, 0, 0, 0],
    },
    credits: {
      enabled: false,
    },
    title: {
      text: "",
    },
    yAxis: {
      title: {
        text: yAxisLabel || "",
      },
      min: 0,
      labels: {
        style: {
          textOverflow: 'none',
          whiteSpace: 'nowrap',
          color: '#718096',
          fontSize: '12px',
        },
        formatter: function () {
          if (yAxisType === "time") return parseSecondsForLabel(this.value);
          if (yAxisType === "percentage") return `${this.value*100}%`
          return formatNumberThousandSeparatedWithoutCurrency(this.value, "compact", 0 , 2);
        },
      },
    },
    xAxis: {
      type: "datetime",
      title: {
        text: config?.xAxisLabel || "",
      },
      lineColor: "rgba(0, 0, 0, 0.12)",
      lineWidth: 1,
      tickLength: 0,
      labels: {
        formatter: function () {
          const d = new Date(this.value);
          const month = d.toLocaleDateString("en-US", {
            month: "short",
            timeZone: "UTC",
          });
          return `${d.getUTCDate()} ${month}`;
        },
      },
    },
    tooltip: {
      useHTML: true,
      backgroundColor: "rgba(31, 31, 31, 0.9)",
      formatter: function () {
        const formattedDate = formatDateForWidget(this.x);
        const value = (() => {
          if (yAxisType === "time") return parseSecondsForLabel(this.y);
          if (yAxisType === "percentage") {
            return `${Number(this.y*100).toFixed(2)}%`;
          }
          return formatNumberThousandSeparatedWithoutCurrency(this.y);
        })();

        return renderToStaticMarkup(
          <ChartTooltip
            title={formattedDate}
            label={yAxisLabel}
            value={value}
          />
        );
      },
    },
    legend: {
      enabled: false,
    },

    plotOptions: {
      line: {
        marker: {
          enabled: data?.length === 1,
        },
      },
      series: {
        label: {
          enabled: false,
        },
      },
    },

    series: [
      {
        name: config?.title,
        data: data.map((item) => ({
          x: Date.parse(item[config.xAxisKey]),
          y: item[yAxisKey],
        })),
        strokeWidth: config?.strokeWidth || 2,
        color: config?.color || gradient,
      },
    ],
  };
};
