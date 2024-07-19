import React from 'react';
import { renderToStaticMarkup } from "react-dom/server";

import ChartTooltip from '../../../components/common/ChartTooltip';

import { formatNumberThousandSeparatedWithoutCurrency } from '../../../utils/helpers';
import { DEVICE_SIZES_PX } from '../../../constants/AppConstants';
import { parseDateToCurrentTimezone } from '../../../utils/dateHelpers';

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

const parseChartValues = (data, config) => {
  if (config?.scoreType === "percentage") {
    return parseFloat(Number(data[config.scoreTargetKey][config.scoreValueKey]).toFixed(2) * 100)
  }
  return parseFloat(Number(data[config.scoreTargetKey][config.scoreValueKey],).toFixed(2))
}

export const getScore = (data, config) => {
  if (!data?.length || !config || !config?.scoreType) return null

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

export const constructChartOptions = ({ data, config, filter, uiConfig }) => {
  if (!data?.length || !config) return null;

  let yAxisTargetKey, yAxisValueKey, type;

  if (filter) {
    ({ targetKey: yAxisTargetKey, valueKey: yAxisValueKey, type } = filter);
  } else {
    yAxisTargetKey = config.yAxisTargetKey;
    yAxisValueKey = config.yAxisValueKey;
    type = config.yAxistype;
  }


  return {
    chart: {
      height: !!uiConfig &&
        !!uiConfig.width &&
        uiConfig.width < DEVICE_SIZES_PX.MOBILE
        ? 200
        : !!uiConfig &&
          !!uiConfig.width &&
          uiConfig.width < DEVICE_SIZES_PX.TABLET
          ? 220
          : 250,
      type: "column",
      panning: true,
      panKey: "shift",
      zoomType: "x",
    },
    credits: {
      enabled: false,
    },
    title: {
      text: "",
    },
    tooltip: {
      useHTML: true,
      backgroundColor: "rgba(31, 31, 31, 0.9)",
      formatter: function () {
        const value = (() => {
          if (type === "time") return parseSeconds(this.y)
          if (type === "percentage") return `${Number(this.y).toPrecision(2) * 100}%`
          return formatNumberThousandSeparatedWithoutCurrency(this.y)
        })()

        return renderToStaticMarkup(
          <ChartTooltip
            title={formatDate(this.x)}
            label={filter?.display}
            value={value}
          />
        );
      },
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
    // xAxis: {
    //   categories: data.map(
    //     (item) => item?.[config?.xAxisTargetKey]?.[config?.xAxisValueKey]
    //   ),
    // },
    yAxis: [
      {
        min: 0,
        title: {
          enabled: false,
        },
        labels: {
          formatter: function () {
            if (type === "time") return parseSecondsForLabel(this.value)
            if (type === "percentage") return `${Number(this.value).toPrecision(2) * 100}%`
            return this.value
          }
        }
      },
    ],
    legend: {
      enabled: false,
    },
    series: [
      {
        name: 'Demand',
        data: data.map(item => ({
          x: Date.parse(item[config?.xAxisTargetKey]?.[config?.xAxisValueKey]),
          y: item?.[yAxisTargetKey]?.[yAxisValueKey] || 0,
          color: "#6E78D9",
        })),
      }
    ],
    plotOptions: {
      series: {
        lineWidth: 1,
        borderRadiusTopLeft: "5px",
        borderRadiusTopRight: "5px",
        states: {
          inactive: {
            opacity: 1,
          },
        },
      },
      column: {
        maxPointWidth: 20,
      },
    },
  }
}
