import React from "react";
import { renderToStaticMarkup } from "react-dom/server";

import {
  formatUAData,
  getFormattedDate
} from "../../../utils/helpers";
import ChartTooltip from "../../../components/common/ChartTooltip";
import { CURRENCY_KEY_TO_SIGN_MAP, DEVICE_SIZES_PX } from "../../../constants/AppConstants";
import { UNITS_CONFIG } from "../../../constants/Units";
import { parseDateToCurrentTimezone } from "../../../../../fe-unified-analytics/src/utils/dateHelpers";

const colors = ["#5C6BC080", "#7FC48580", "#5C6BC0", "#64B4F6", "#4DCFE1", "#7FC485", "#9FA6B2"];

export const TIME_OPTIONS = [
  { key: "Daily", display: "Daily" },
  { key: "Weekly", display: "Weekly" },
  { key: "Monthly", display: "Monthly" }
]

export const parseMetrics = (data, metricTargetKey, metricValueKey, dateKey) => {
  const sources = Object.keys(data[0][metricTargetKey]);
  const dates = data.map((d) => d[dateKey]);
  const parsedData = sources.map((source) => ({
    source: source,
    metrics: dates.map((date) => ({
      date,
      value: data.find(
        (d) => d[dateKey].value === date.value
      )[metricTargetKey][source][metricValueKey],
    })),
  }));
  const sortedData = parsedData.sort((a, b) => {
    const aMaxValue = a.metrics[a.metrics.length - 1].value;
    const bMaxValue = b.metrics[b.metrics.length - 1].value;
    return bMaxValue - aMaxValue;
  });
  return sortedData.map((d, i) => ({ ...d, color: colors[i] }));
};

const getYAxisLabel = (displayKey, currency) => {
  const type = UNITS_CONFIG.find(item => item.name === displayKey.toLowerCase())?.type
  if (type === "currency") {
    return `${displayKey} (${CURRENCY_KEY_TO_SIGN_MAP[currency]})`
  }
  if (type === "percentage") {
    return `${displayKey} (%)`
  }
  return displayKey
}

export const constructChartOptions = (data, currencyKey, metric, uiConfig) => {
  return {
    chart: {
      type: "areaspline",
      height:
        !!uiConfig && !!uiConfig.width && uiConfig.width < DEVICE_SIZES_PX.MOBILE
          ? 240
          : 300,
      marginRight: 80,
    },
    title: {
      text: "",
    },
    legend: {
      enabled: false,
    },
    xAxis: {
      type: "datetime",
      gridLineWidth: 1,
      labels: {
        style: {
          color: "#777777",
          fontStyle: "normal",
          fontWeight: "400",
          fontSize: "0.8rem",
        },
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
    yAxis: {
      title: {
        text: getYAxisLabel(metric, currencyKey),
      },
      opposite: true,
    },
    tooltip: {
      shared: true,
      useHTML: true,
      backgroundColor: "rgba(31, 31, 31, 0.9)",
      formatter: function () {
        const totalSpend = this.points[0].total;
        const multiSeriesList = this.points.map((point) => ({
          label: point.series.name,
          value: formatUAData({ value: point.y, currency: currencyKey, column: metric, type: "standard" })
        }));
        multiSeriesList.unshift({
          label: "Total",
          value: formatUAData({ value: totalSpend, currency: currencyKey, column: metric, type: "standard" })
        });
        return renderToStaticMarkup(
          <ChartTooltip
            title={getFormattedDate(this.x)}
            multiSeriesList={multiSeriesList}
          />
        );
      },
    },
    plotOptions: {
      series: {
        stacking: "normal",
      },
    },
    credits: {
      enabled: false,
    },
    series: data.map((d) => ({
      name: d.source,
      fillColor: d.color,
      color: d.color,
      marker: {
        enabled: false
      },
      data: d.metrics.map((metric) => ({
        y: metric.value,
        x: Date.parse(metric.date.value),
      })),
    })),
  };
};

export const isNonJoveoNull = (data, options) => {
  return options.every(option => {
    const { targetKey } = option
    return data.every(item => {
      const nonJoveo = Object.keys(item[targetKey]).find(key => key === "Non joveo")
      return !(!!nonJoveo)
    })
  })
}
