import React from "react";
import { renderToStaticMarkup } from "react-dom/server";
import Highcharts from "highcharts";

import ChartTooltip from "../../../components/common/ChartTooltip";
import { formatNumberThousandSeparatedWithoutCurrency } from "../../../utils/helpers";

const gradient = {
  linearGradient: { x1: 0, x2: 0, y1: 0, y2: 1 },
  stops: [
    [0, "#89CB8C"],
    [1, "#F57850"],
  ],
};

const parseScore = (data, config) => {
  if (config?.scoreType === "percentage") {
    const value = data[config.scoreTargetKey][config.scoreValueKey] * 100;
    return `${formatNumberThousandSeparatedWithoutCurrency(
      value,
      "standard",
      0,
      0
    )}%`;
  }
  return formatNumberThousandSeparatedWithoutCurrency(
    data[config.scoreTargetKey][config.scoreValueKey],
    "standard",
    0,
    0
  );
};

export const getScore = (data, config, selectedMetric) => {
  if (!data?.length || !config || !selectedMetric) return null;

  const lastObj = data.at(-1);
  return {
    value: parseScore(lastObj, config),
    label: config.scorePrefix + ` ${selectedMetric?.[config?.optionValueKey]?.toLowerCase()}`,
  };
};

export const constructChart = (data, config) => {
  if (!data?.length || !config) return null;

  return {
    chart: {
      height: 150,
    },
    credits: {
      enabled: false,
    },
    title: {
      text: "",
    },
    yAxis: {
      title: {
        enabled: false,
      },
      min: 0,
      visible: false,
      labels: {
        enabled: false,
      },
    },
    xAxis: {
      type: "datetime",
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
        const formattedDate = Highcharts.dateFormat("%b %Y", this.x);

        return renderToStaticMarkup(
          <ChartTooltip title={formattedDate} label={this.y} />
        );
      },
    },
    legend: {
      enabled: false,
    },

    plotOptions: {
      line: {
        marker: {
          enabled: false,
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
          x: Date.parse(item[config.xAxisTargetKey][config.xAxisValueKey]),
          y: item[config.scoreTargetKey][config.scoreValueKey],
        })),
        color: gradient,
      },
    ],
  };
};
