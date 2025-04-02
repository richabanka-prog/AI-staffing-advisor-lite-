import React from "react";
import { renderToStaticMarkup } from "react-dom/server";

import ChartTooltip from "../../../components/common/ChartTooltip";

import { formatNumberThousandSeparatedWithoutCurrency, getChartHeight } from "../../../utils/helpers";

const gradient = {
  linearGradient: { x1: 0, x2: 0, y1: 0, y2: 1 },
  stops: [
    [0, "#89CB8C"],
    [1, "#F57850"],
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

const parseScore = (data, config) => {
  if (config?.scoreType === "percentage") {
    const value = data[config.scoreTargetKey][config.scoreValueKey] * 100
    return `${formatNumberThousandSeparatedWithoutCurrency(value, "standard", 0, 0)}%`
  }
  return formatNumberThousandSeparatedWithoutCurrency(data[config.scoreTargetKey][config.scoreValueKey], "standard", 0, 0)
}

const parseChartValues = (data, config) => {
  if (config?.scoreType === "percentage") {
    return parseFloat(Number(data[config.scoreTargetKey][config.scoreValueKey]).toFixed(2) * 100)
  }
  return parseFloat(Number(data[config.scoreTargetKey][config.scoreValueKey]).toFixed(2))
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

export const parseBreakupData = (data, config) => {
  if (!data?.length || !config) return []
  if (!config?.scoreParseType) {
    const dataToParse = data?.[0];

    if (!dataToParse) {
      return null;
    }

    return config.dataMap.map((dataObj) => ({
      label: dataObj.label,
      value: dataToParse[dataObj.dataTargetKey][dataObj.dataValueKey],
    }));
  }

  const sum = config.dataMap.reduce((acc, item) => {
    const columnSum = data.reduce((a, i) => a + parseFloat(i[item.dataTargetKey][item.dataValueKey] || 0), 0)
    return acc + columnSum
  }, 0)

  return config.dataMap.map((dataObj) => {
    const columnSum = data?.reduce((acc, item) => {
      const value = parseFloat(item[dataObj.dataTargetKey][dataObj.dataValueKey] || 0)
      return acc + value
    }, 0)

    return {
      label: dataObj.label,
      labelValue: formatNumberThousandSeparatedWithoutCurrency(columnSum, "standard", 0, 0),
      value: formatNumberThousandSeparatedWithoutCurrency((columnSum / sum) * 100, "standard", 0, 0),
      removePercentage: true
    }
  });
};

export const parseLegends = (data, config) => {
  if (!config) return []
  const sum = config.dataMap.reduce((acc, item) => {
    const columnSum = data.reduce((a, i) => a + parseFloat(i[item.dataTargetKey][item.dataValueKey] || 0), 0)
    return acc + columnSum
  }, 0)
  return ["0", Number(sum)]
}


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
            label={config?.title || ""}
            value={`${formatNumberThousandSeparatedWithoutCurrency(this.y)}${
              config.scoreType === "percentage" ? "%" : ""
            }`}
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

    series: [
      {
        name: config?.title,
        data: data.map((item) => ({
          y: parseChartValues(item, config),
          x: Date.parse(item[config.xAxisTargetKey][config.xAxisValueKey]),
        })),
        color: isDataSame(
          data.map((item) => item[config.scoreTargetKey][config.scoreValueKey])
        )
          ? "#F57850"
          : gradient,
      },
    ],
  };
}
