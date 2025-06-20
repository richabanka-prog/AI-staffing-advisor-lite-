import React from "react";
import { renderToStaticMarkup } from "react-dom/server";

import ChartTooltip from "../../../../components/common/ChartTooltip";

import { formatNumberThousandSeparatedWithoutCurrency, getChartHeight } from "../../../../utils/helpers";
import { formatDateForWidget, parseDateToCurrentTimezone } from "../../../../utils/dateHelpers";

const GREEN = "#89CB8C"
const RED = "#F57850"

const gradient = {
  linearGradient: { x1: 0, x2: 0, y1: 0, y2: 1 },
  stops: [
    [0, GREEN],
    [1, RED],
  ]
}

const isDataSame = (data) => {
  return data.every((item, index, arr) => index > 0 ? item === arr[index - 1] : true)
}

const getChartColor = (data) => {
  const value = data[0]
  return value >= 70 ? GREEN : RED
}

const parseScore = (data, config) => {
  if (config?.scoreType === "percentage") {
    const value = data[config.scoreTargetKey][config.scoreValueKey] * 100
    return `${formatNumberThousandSeparatedWithoutCurrency(value, "standard", 0, 0)}%`
  }
  return formatNumberThousandSeparatedWithoutCurrency(data[config.scoreTargetKey][config.scoreValueKey], "standard", 0, 0)
}

const parseProgressBarStats = (data, config) => {
  if (config?.type === "percentage") {
    return Number(data[config.targetKey][config.valueKey]).toFixed(2) * 100
  }
  return formatNumberThousandSeparatedWithoutCurrency(
    data[config.targetKey][config.valueKey],
    "standard",
    0,
    0
  )
}

const parseProgressBarScale = (data, config) => {
  const value = data[config.targetKey][config.valueKey]
  if (typeof value !== "number") return "N/A"

  if (config?.type === "percentage") {
    const value = data[config.targetKey][config.valueKey] * 100
    return `${formatNumberThousandSeparatedWithoutCurrency(value, "standard", 0, 0)}%`
  }
  return formatNumberThousandSeparatedWithoutCurrency(
    data[config.targetKey][config.valueKey], "standard", 0, 0
  )
}

const parseChartValues = (data, config) => {
  if (config?.scoreType === "percentage") {
    return parseFloat(Number(data[config.scoreTargetKey][config.scoreValueKey]).toFixed(2) * 100)
  }
  return parseFloat(Number(data[config.scoreTargetKey][config.scoreValueKey],).toFixed(2))
}

export const getScore = (data, config) => {
  if (!data?.length || !config) return null

  if (!config?.scoreParseType) {
    const lastObj = data.at(-1)
    return {
      value: parseScore(lastObj, config),
      label: config.scoreLabel
    }
  }
  if (config?.scoreParseType === "sum") {
    const sum = data?.reduce((acc, item) => acc + parseChartValues(item, config), 0)
    return {
      value: formatNumberThousandSeparatedWithoutCurrency(sum, "standard", 0, 0),
      label: config.scoreLabel
    }
  }
}

export const getProgressBarStats = (data, config) => {
  if (!data?.length || !config) return [];

  if (!config?.statsConfig?.length) return [];

  const lastObj = data.at(-1);

  return config.statsConfig.map((item) => ({
    name: item.label,
    value: parseProgressBarStats(lastObj, item),
    displayValue: parseProgressBarScale(lastObj, item),
    color: !!config.progressBarColorRequired
      ? parseProgressBarStats(lastObj, item) > 30
        ? "#6E78D9"
        : "#EC2B2B"
      : null,
  }));
};

export const constructChart = (data, config, uiConfig) => {
  if (!data?.length || !config) return null;

  return {
    chart: {
      type: "spline",
      height: getChartHeight(uiConfig?.width, config, 80, 80, 80),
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
      min: 0,
    },
    xAxis: [
      {
        type: "datetime",
        tickLength: 0.8,
        labels: {
          formatter: function () {
            const d = parseDateToCurrentTimezone(this.value, "T");
            const day = d.getUTCDate();
            const month = d.toLocaleDateString("en-US", {
              month: "short",
              timeZone: "UTC",
            });
            return `${day} ${month}`;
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
            title={formatDateForWidget(this.x)}
            label={config?.title || ""}
            value={`${formatNumberThousandSeparatedWithoutCurrency(this.y, "standard", 0, 0)}${config.scoreType === "percentage" ? "%" : ""}`}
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
        y: parseChartValues(item, config),
        x: Date.parse(item[config.xAxisTargetKey][config.xAxisValueKey]),
      })),
      color: isDataSame(data.map(item => item[config.scoreTargetKey][config.scoreValueKey]))
        ? getChartColor(data.map(item => item[config.scoreTargetKey][config.scoreValueKey]), config)
        : gradient
    }],
  }
}
