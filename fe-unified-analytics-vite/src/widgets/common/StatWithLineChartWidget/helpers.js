import React from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { compareAsc, format, subMonths } from "date-fns";

import ChartTooltip from "../../../components/common/ChartTooltip";
import {
  convertNegativePercentageToPositive,
  formatNumberThousandSeparated,
  formatNumberThousandSeparatedWithoutCurrency,
  getChartHeight,
  getDateStringFromMonthAndYear,
} from "../../../utils/helpers";
import { CURRENCY_SIGN_TO_KEY_MAP } from "../../../constants/AppConstants";
import { parseDateToCurrentTimezone } from "../../../utils/dateHelpers";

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

const getPrefix = (type) => {
  if (type === "percentage") {
    return "%";
  }
  if (type === "time") {
    return "s";
  }
  return "";
}

const getDiffIcon = (value) => {
  if (value > 0) {
    return "greenUp";
  }
  if (value < 0) {
    return "redDown";
  }
  return null;
};

const getDescription = (diffPercentage) => {
  if (isNaN(diffPercentage)) {
    return "";
  }
  const parsedValue = diffPercentage.toFixed(2);
  if (parsedValue === 0.00) {
    return "No change";
  }
  return `${convertNegativePercentageToPositive(parsedValue)}% from previous period`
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

const parseSecondsForLabel = (secondsValue, decimalPlaces = 0) => {
  if (secondsValue <= 60) return `${(secondsValue).toFixed(decimalPlaces)}s`
  return parseSeconds(secondsValue)
}

const parseScore = (data, config, filter) => {
  let yAxisTargetKey, yAxisValueKey, type;

  if (filter) {
    ({ targetKey: yAxisTargetKey, valueKey: yAxisValueKey, type } = filter);
  } else {
    yAxisTargetKey = config.yAxisTargetKey;
    yAxisValueKey = config.yAxisValueKey;
    type = config.yAxistype;
  }
  if (!yAxisTargetKey || !yAxisValueKey) {
    return null;
  }
  if (config?.scoreType === "percentage") {
    const value = data[yAxisTargetKey][yAxisValueKey] * 100
    return `${formatNumberThousandSeparatedWithoutCurrency(value, "standard", 0, 0)}%`
  }
  if (config?.currencyRequired) {
    return data[yAxisTargetKey][yAxisValueKey];
  }
  return formatNumberThousandSeparatedWithoutCurrency(data[yAxisTargetKey][yAxisValueKey], "standard", 0, 0)
}

const getDiffValue = (data, config) => {
  const prev = data.filter(item => item[config?.prevCurrentTargetKey]?.[config?.prevCurrentValueKey] === "Previous")
  const current = data.filter(item => item[config?.prevCurrentTargetKey]?.[config?.prevCurrentValueKey] === "Current")
  if (!current?.length) return 0
  const prevAvg = prev.reduce((acc, item) => acc + item[config?.yAxisTargetKey][config?.yAxisValueKey], 0) / prev.length
  const currentAvg = current.reduce((acc, item) => acc + item[config?.yAxisTargetKey][config?.yAxisValueKey], 0) / current.length
  const diff = parseFloat(currentAvg) - parseFloat(prevAvg)
  return diff
}

const getDiffPercentage = (data, config) => {
  const prev = data.filter(item => item[config?.prevCurrentTargetKey]?.[config?.prevCurrentValueKey] === "Previous")
  const current = data.filter(item => item[config?.prevCurrentTargetKey]?.[config?.prevCurrentValueKey] === "Current")
  if (!current?.length) return 0;
  const prevAvg = prev.reduce((acc, item) => acc + item[config?.yAxisTargetKey][config?.yAxisValueKey], 0) / prev.length
  const currentAvg = current.reduce((acc, item) => acc + item[config?.yAxisTargetKey][config?.yAxisValueKey], 0) / current.length
  const diff = parseFloat(currentAvg) - parseFloat(prevAvg)
  const diffPercentage = (diff / prevAvg) * 100
  return diffPercentage;
}

export const getDesciptionFields = (data, config, filter) => {
  if (config?.options) {
    return {
      description: `${config?.scorePrefix} ${filter?.display.startsWith(config?.scorePrefix)
        ? filter?.display.split(" ").slice(1)
        : filter?.display
        }`,
    };
  }
  else if (config?.parseDiffFromPrevious) {
    const diffValue = getDiffValue(data, config);
    const diffPercentage = getDiffPercentage(data, config);
    return {
      diffIcon: getDiffIcon(diffValue),
      description: getDescription(diffPercentage),
    }
  }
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

  if (!yAxisTargetKey || !yAxisValueKey) {
    return null;
  }

  let currentData = config?.parseDiffFromPrevious
    ? data.filter(
      (item) =>
        item[config?.prevCurrentTargetKey]?.[config?.prevCurrentValueKey] ===
        "Current"
    )
    : data;

  if (!currentData?.length) {
    return null;
  }

  if (!currentData?.length) {
    return null;
  }

  if (!config?.scoreParseType) {
    const lastObj = currentData.at(-1)
    return {
      value: parseScore(lastObj, config, filter),
      ...getDesciptionFields(data, config, filter)
    };
  }
  if (config?.scoreParseType === "sum") {
    const sum = currentData?.reduce((acc, item) => acc + item[yAxisTargetKey][yAxisValueKey], 0)
    return {
      value: formatNumberThousandSeparatedWithoutCurrency(sum, "standard", 0, 0),
      ...getDesciptionFields(data, config, filter)
    }
  }
  if (config?.scoreParseType === "averageTime") {
    const average = currentData?.reduce((acc, item) => acc + item[yAxisTargetKey][yAxisValueKey], 0) / currentData?.length
    return {
      value: parseSecondsForLabel(average, 1),
      ...getDesciptionFields(data, config, filter)
    }
  }
  if (config?.scoreParseType === "averagePercentage") {
    const average = currentData?.reduce((acc, item) => acc + item[yAxisTargetKey][yAxisValueKey], 0) / currentData?.length
    return {
      value: `${(Number(average) * 100).toFixed(2)} %`,
      ...getDesciptionFields(data, config, filter)
    }
  }
}

function getSeriesData(data, config, filter) {
  let yAxisTargetKey, yAxisValueKey, type, display;

  if (filter) {
    ({ targetKey: yAxisTargetKey, valueKey: yAxisValueKey, type, display } = filter);
  } else {
    yAxisTargetKey = config.yAxisTargetKey;
    yAxisValueKey = config.yAxisValueKey;
    type = config.yAxistype;
    display = config?.title;
  }

  if (!yAxisTargetKey || !yAxisValueKey) {
    return null;
  }

  let seriesData = [];

  if (config?.multi) {
    seriesData = config?.seriesDataMap.map((mapItem) => ({
      name: mapItem?.display,
      yAxis: mapItem?.axis,
      data: data?.map((dataItem) => ({
        y:
          mapItem?.type === "percentage"
            ? Number(dataItem[yAxisTargetKey][yAxisValueKey]).toFixed(2) * 100
            : dataItem[mapItem?.targetKey][mapItem?.valueKey],
        x: Date.parse(dataItem[config.xAxisTargetKey][config.xAxisValueKey]),
      })),
      color: mapItem?.color,
      tooltip: {
        valueSuffix: mapItem?.type,
      },
      marker: {
        enabled: false
      },
    }));
  } else {
    seriesData = [
      {
        name: display,
        data: data?.map((item) => ({
          y: item[yAxisTargetKey][yAxisValueKey],
          x:
            config?.xAxisType === "month"
              ? Date.parse(
                getDateStringFromMonthAndYear(
                  item[config.dateMonthTargetKey][config.dateMonthValueKey],
                  item[config.dateYearTargetKey][config.dateYearValueKey]
                )
              )
              : Date.parse(item[config.xAxisTargetKey][config.xAxisValueKey]),
        })),
        color: isDataSame(
          data?.map((item) => item[yAxisTargetKey][yAxisValueKey])
        )
          ? "#F57850"
          : gradient,
        marker: {
          enabled: false,
        },
      },
    ];
  }
  seriesData.forEach(series => {
    series.data.sort((a, b) => compareAsc(new Date(a.x), new Date(b.x)));
  });
  return seriesData;
}

const getYAxisData = (data, config, filter) => {
  if (!data?.length || !config) return null;

  let yAxisTargetKey, yAxisValueKey, type;

  if (filter) {
    ({ targetKey: yAxisTargetKey, valueKey: yAxisValueKey, type } = filter);
  } else {
    yAxisTargetKey = config.yAxisTargetKey;
    yAxisValueKey = config.yAxisValueKey;
    type = config.yAxistype;
  }

  if (!yAxisTargetKey || !yAxisValueKey) {
    return null;
  }

  if (config?.multi) {
    const yAxisSeriesData = config?.seriesDataMap.map((item, index) => ({
      title: {
        enabled: true,
        text: item?.display,
      },
      visible: true,
      labels: {
        formatter: function () {
          if (item?.type === "percentage") {
            return `${Number(this.value).toFixed(0)}${getPrefix(item?.type)}`
          }
          return this.value;
        },
      },
      gridLineWidth: 0,
      lineWidth: 1,
      min: 0,
      opposite: index === 0,
    }));
    return yAxisSeriesData;
  }
  return {
    title: {
      enabled: false,
    },
    visible: config?.enableYAxis ? true : false,
    labels: {
      formatter: function () {
        return parseSecondsForLabel(this.value);
      },
    },
    gridLineWidth: 0,
    lineWidth: 1,
    min: 0,
  }
}

export const constructChart = (data, config, filter, currencySign, uiConfig) => {
  if (!data?.length || !config) return null;

  let yAxisTargetKey, yAxisValueKey, type, hasDummyPoint;

  if (filter) {
    ({ targetKey: yAxisTargetKey, valueKey: yAxisValueKey, type } = filter);
  } else {
    yAxisTargetKey = config.yAxisTargetKey;
    yAxisValueKey = config.yAxisValueKey;
    type = config.yAxistype;
  }

  if (!yAxisTargetKey || !yAxisValueKey) {
    return null;
  }

  if (config?.parseDiffFromPrevious) {
    data = data.filter(
      (item) =>
        item[config?.prevCurrentTargetKey]?.[config?.prevCurrentValueKey] ===
        "Current"
    );
    if (!data?.length) return null;
  }

  const seriesData = getSeriesData(data, config, filter)

  const xAxisMin = (() => {
    if (seriesData?.length === 1) {
      if (seriesData[0]?.data?.length === 1) {
        return seriesData[0]?.data[0]?.x
      }
    }
    return undefined
  })()

  if (seriesData?.length === 1) {
    if (seriesData[0]?.data?.length === 1) {
      const x = seriesData[0].data[0].x
      const y = seriesData[0].data[0].y
      const subtractedDate = subMonths(new Date(x), 1)
      hasDummyPoint = true
      seriesData[0].data = [
        {
          y: y,
          x: Date.parse(subtractedDate),
        },
        {
          y: y,
          x,
        }
      ]
    }
  }

  return {
    chart: {
      type: "spline",
      height: getChartHeight(uiConfig?.width, config, 80, 120, 200),
      borderRadius: "0.5rem",
    },
    credits: {
      enabled: false,
    },
    title: {
      text: "",
    },
    yAxis: getYAxisData(data, config, filter),
    xAxis: [
      {
        type: "datetime",
        tickLength: 0.8,
        startOnTick: true,
        endOnTick: true,
        min: xAxisMin,
        labels: {
          formatter: function () {
            if (hasDummyPoint) {
              if (!!this.isFirst) return ""
            }
            const d = parseDateToCurrentTimezone(this.value, "T");
            const month = format(d, "MMM");
            if (config?.xAxisType === "month") {
              return month;
            } else {
              return `${d.getUTCDate()} ${month}`;
            }
          },
        },
      },
    ],
    tooltip: {
      useHTML: true,
      backgroundColor: "rgba(31, 31, 31, 0.9)",
      formatter: function () {
        const d = parseDateToCurrentTimezone(this.x, "T");
        const formattedMonth = format(d, "MMM, yyyy");
        const title = config?.xAxisType === "month" ? formattedMonth : formatDate(this.x)
        const formattedValue = formatNumberThousandSeparatedWithoutCurrency(
          this.y
        );
        const suffix = config?.multi
          ? this.series.tooltipOptions?.valueSuffix
          : config?.scoreType;
        return renderToStaticMarkup(
          <ChartTooltip
            title={title}
            label={
              config?.xAxisType === "month" ? "" : this?.series?.name || ""
            }
            value={
              config?.xAxisType === "month"
                ? formatNumberThousandSeparated(
                  this.y,
                  CURRENCY_SIGN_TO_KEY_MAP[currencySign]
                )
                : `${formattedValue}${getPrefix(suffix)}`
            }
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
    series: seriesData,
  };
};
