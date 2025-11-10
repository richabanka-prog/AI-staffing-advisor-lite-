import React from 'react';
import { renderToStaticMarkup } from "react-dom/server";

import ChartTooltip from '../../../components/common/ChartTooltip';

import { formatNumberThousandSeparatedWithoutCurrency, getChartHeight } from '../../../utils/helpers';
import { formatDateForWidget, parseDateToCurrentTimezone } from '../../../utils/dateHelpers';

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

export const constructChart = ({ data, config, filter }) => {
  if (!data?.length || !config) return null;

  let yAxisKey, type;

  if (filter) {
    ({ key: yAxisKey, type } = filter);
  } else {
    yAxisKey = config.yAxisKey;
    type = config.type;
  }

  return {
    chart: {
      height: config?.chartHeight || 300,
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
          if (type === "time") return parseSeconds(this.y);
          if (type === "percentage")
            return `${Number(this.y).toPrecision(2) * 100}%`;
          return formatNumberThousandSeparatedWithoutCurrency(this.y);
        })();

        return renderToStaticMarkup(
          <ChartTooltip
            title={type === "date" ? formatDateForWidget(this.x) : this.x}
            label={filter?.display}
            value={value}
          />
        );
      },
    },
    xAxis: [
      {
        type: type === "date" ? "datetime" : "category",
        ...(type !== "date" && {
          categories: data.map(
            (item) => item?.[config?.xAxisKey]
          ),
        }),
        tickLength: 0.8,
        labels: {
          formatter: function () {
            if (type !== "date") return this.value;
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
    yAxis: [
      {
        min: 0,
        title: {
          enabled: false,
        },
        labels: {
          formatter: function () {
            if (type === "time") return parseSecondsForLabel(this.value);
            if (type === "percentage")
              return `${Number(this.value).toPrecision(2) * 100}%`;
            return this.value;
          },
        },
      },
    ],
    legend: {
      enabled: false,
    },
    series: [
      {
        name: "Demand",
        data: type === "date" ? data.map((item) => ({
          x: Date.parse(item[config?.xAxisKey]),
          y: item?.[yAxisKey] || 0,
          color: "#6E78D9",
        })) :
          data.map(
            (item) => item?.[yAxisKey] || 0
          ),
        color: "#525DC2",
      },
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
  };
}
