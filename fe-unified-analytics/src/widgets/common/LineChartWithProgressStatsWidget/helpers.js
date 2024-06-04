import React from "react";
import { renderToStaticMarkup } from "react-dom/server";

import ChartTooltip from "../../../components/common/ChartTooltip";

import { formatNumberThousandSeparatedWithoutCurrency } from "../../../utils/helpers";

const gradient = {
  linearGradient: { x1: 0, x2: 0, y1: 0, y2: 1 },
  stops: [
    [0, "#F57850"],
    [1, "#89CB8C"],
  ]
}

const isDataSame = (data) => {
  return data.every((item, index, arr) => index > 0 ? item === arr[index - 1] : true)
}

const formatDate = (timestamp) => {
  const date = new Date(timestamp);
  const day = date.getUTCDate();
  const month = date.toLocaleString("default", {
    month: "short",
    timeZone: "UTC",
  });
  const year = date.getUTCFullYear();
  return `${day} ${month}, ${year}`;
};

export const getScore = (data, config) => {
  if (!data?.length || !config) return null

  const lastObj = data.at(-1)
  return {
    value: formatNumberThousandSeparatedWithoutCurrency(lastObj[config.scoreTargetKey][config.scoreValueKey]),
    label: config.scoreLabel
  }
}

export const getProgressBarStats = (data, config) => {
  if (!data?.length || !config) return [];

  if (!config?.statsConfig?.length) return [];

  const lastObj = data.at(-1);

  return config.statsConfig.map((item) => ({
    name: item.label,
    value: formatNumberThousandSeparatedWithoutCurrency(
      lastObj[item.targetKey][item.valueKey]
    ),
    color: !!config.progressBarColorRequired
      ? lastObj[item.targetKey][item.valueKey] > 30
        ? "#6E78D9"
        : "#EC2B2B"
      : null,
  }));
};

export const constructChart = (data, config) => {
  if (!data?.length || !config) return null;

  return {
    chart: {
      type: "spline",
      height: 100,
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
      visible: false,
      labels: {
        enabled: false,
      },
    },
    xAxis: [
      {
        type: "datetime",
        tickLength: 0.8,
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
    ],
    tooltip: {
      useHTML: true,
      backgroundColor: "rgba(31, 31, 31, 0.9)",
      formatter: function () {
        return renderToStaticMarkup(
          <ChartTooltip
            title={formatDate(this.x)}
            label={formatNumberThousandSeparatedWithoutCurrency(this.y)}
          />
        );
      },
    },
    legend: {
      enabled: false,
    },

    plotOptions: {
      spline: {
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

    series: [{
      name: config?.title,
      data: data.map(item => ({
        y: item[config.scoreTargetKey][config.scoreValueKey],
        x: Date.parse(item[config.xAxisTargetKey][config.xAxisValueKey]),
      })),
      color: isDataSame(data.map(item => item[config.scoreTargetKey][config.scoreValueKey])) ? "#F57850" : gradient
    }],
  }
}
