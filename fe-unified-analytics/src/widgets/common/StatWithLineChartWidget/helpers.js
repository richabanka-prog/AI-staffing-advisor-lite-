import React from "react";
import { renderToStaticMarkup } from "react-dom/server";
import Highcharts from "highcharts";

import ChartTooltip from "../../../components/common/ChartTooltip";
import {
  formatNumberThousandSeparated,
  formatNumberThousandSeparatedWithoutCurrency,
  getChartHeight,
  getDateStringFromMonthAndYear,
} from "../../../utils/helpers";
import { CURRENCY_SIGN_TO_KEY_MAP } from "../../../constants/AppConstants";

const gradient = {
  linearGradient: { x1: 0, x2: 0, y1: 0, y2: 1 },
  stops: [
    [0, "#F57850"],
    [1, "#89CB8C"],
  ],
};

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

const parseSeconds = (secondsValue) => {
  const date = new Date(secondsValue * 1000);
  const [hours, mins, seconds] = date.toISOString().slice(11, 19).split(":");
  return `${hours !== "00" ? hours + "h " : ""}${mins}m  ${seconds}s`
}

const parseSecondsForLabel = (secondsValue) => {
  if (secondsValue <= 60) return `${parseInt(secondsValue)}s`
  return parseSeconds(secondsValue)
}

const parseScore = (data, config) => {
  if (config?.scoreType === "percentage") {
    const value = data[config.scoreTargetKey][config.scoreValueKey] * 100
    return `${formatNumberThousandSeparatedWithoutCurrency(value, "standard", 0, 0)}%`
  }
  return formatNumberThousandSeparatedWithoutCurrency(data[config.scoreTargetKey][config.scoreValueKey], "standard", 0, 0)
}

export const getScore = (data, config, filter) => {
  if (!data?.length || !config) return null

  let yAxisTargetKey, yAxisValueKey, type;

  if (filter) {
    ({ targetKey: yAxisTargetKey, valueKey: yAxisValueKey, type } = filter);
  } else {
    yAxisTargetKey = config.yAxisTargetKey;
    yAxisValueKey = config.yAxisValueKey;
    type = config.yAxistype;
  }

  if(!yAxisTargetKey || !yAxisValueKey){
    return null;
  }

  if (!config?.scoreParseType) {
    const lastObj = data.at(-1)
    return {
      value: parseScore(lastObj, config),
      label: config.scoreLabel
    }
  }
  if (config?.scoreParseType === "sum") {
    const sum = data?.reduce((acc, item) => acc + item[yAxisTargetKey][yAxisValueKey], 0)
    return {
      value: formatNumberThousandSeparatedWithoutCurrency(sum, "standard", 0, 0),
      label: config.scoreLabel
    }
  }
}

const parseChartValues = (data, config) => {
  if (config?.scoreType === "percentage") {
    return parseFloat(Number(data[config.scoreTargetKey][config.scoreValueKey]).toFixed(2) * 100)
  }
  return parseFloat(Number(data[config.scoreTargetKey][config.scoreValueKey]).toFixed(2))
}

function getSeriesData(data, config) {
  let seriesData = [];

  if (config?.multi) {
    seriesData = config?.seriesDataMap.map((mapItem) => ({
      name: mapItem?.display,
      data: data?.map((dataItem) => ({
        y: dataItem[mapItem?.targetKey][mapItem?.valueKey],
        x: Date.parse(dataItem[config.xAxisTargetKey][config.xAxisValueKey]),
      })),
      color: mapItem?.color,
    }));
  } else {
    seriesData = [
      {
        name: config?.title,
        data: data?.map((item) => ({
          y: item[config.scoreTargetKey][config.scoreValueKey],
          x: Date.parse(item[config.xAxisTargetKey][config.xAxisValueKey]),
        })),
        color: isDataSame(
          data?.map((item) => item[config.scoreTargetKey][config.scoreValueKey])
        )
          ? "#F57850"
          : gradient,
      },
    ];
  }
  return seriesData;
}

export const constructChart = (data, config , filter, uiConfig) => {
  if (!data?.length || !config) return null;

  return {
    chart: {
      type: "spline",
      height: getChartHeight(uiConfig?.width, config, 80, 120, 160),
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
    xAxis: {
      type: "datetime",
      labels: {
        format: "{value:%b}", // Short month name (e.g., Jan, Feb)
      },
    },
    tooltip: {
      useHTML: true,
      backgroundColor: "rgba(31, 31, 31, 0.9)",
      formatter: function () {
        const formattedDate = Highcharts.dateFormat("%b %Y", this.x);

        return renderToStaticMarkup(
          <ChartTooltip
            title={formattedDate}
            label={formatNumberThousandSeparated(
              this.y,
              CURRENCY_SIGN_TO_KEY_MAP[currencySign]
            )}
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
          x: Date.parse(
            getDateStringFromMonthAndYear(
              item[config.dateMonthTargetKey][config.dateMonthValueKey],
              item[config.dateYearTargetKey][config.dateYearValueKey]
            )
          ),

          y: item[config.statTargetKey][config.statValueKey],
        })),
        color: gradient,
      },
    ],
  };
};
