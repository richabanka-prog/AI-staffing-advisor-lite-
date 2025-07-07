import React from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { endOfWeek, getWeek, startOfWeek, format } from "date-fns";

import {
  formatUAData,
  getChartHeight,
  getCurrencyKey,
  getFormattedDate,
  getYAxisLabel,
  formatNumberThousandSeparatedWithoutCurrency
} from "../../../utils/helpers";
import ChartTooltip from "../../../components/common/ChartTooltip";
import { CURRENCY_KEY_TO_SIGN_MAP, DEVICE_SIZES_PX } from "../../../constants/AppConstants";
import { UNITS_CONFIG } from "../../../constants/Units";
import { formatDateWithTimeFilter, parseDateToCurrentTimezone } from "../../../utils/dateHelpers";

const colors = ["#5C6BC080", "#7FC48580", "#5C6BC0", "#64B4F6", "#4DCFE1", "#7FC485", "#9FA6B2"];

const TICK_INTERVAL_PER_WEEK = 24 * 3600 * 1000 * 7

export const TIME_OPTIONS = [
  { key: "Daily", display: "Daily" },
  { key: "Weekly", display: "Weekly" },
  { key: "Monthly", display: "Monthly" }
]

export const parseMetrics = ({
  data,
  config,
  filter
}) => {
  const sources = Object.keys(data[0][filter.key]);
  const dates = data.map((d) => d[config.dateKey]);
  const parsedData = sources.map((source) => ({
    source: source,
    metrics: dates.map((date) => ({
      date,
      value: data.find(
        (d) => d[config.dateKey] === date
      )[filter.key][source] || 0,
    })),
  }));
  const sortedData = parsedData.sort((a, b) => {
    const aMaxValue = a.metrics[a.metrics.length - 1].value;
    const bMaxValue = b.metrics[b.metrics.length - 1].value;
    return bMaxValue - aMaxValue;
  });
  return sortedData.map((d, i) => ({ ...d, color: colors[i] }));
};

export const constructChartOptions = ({
  data,
  config,
  filter,
  uiConfig,
  timeFilter,
  weekStartDay
}) => {
  const weekStart = parseInt(weekStartDay || 1)
  const currencyKey = getCurrencyKey(data);

  return {
    chart: {
      type: "areaspline",
      height: getChartHeight(uiConfig?.width, config, 240, 280, 300),
    },
    title: {
      text: "",
    },
    legend: {
      enabled: false,
    },
    xAxis: {
      type: "datetime",
      ...(timeFilter?.display === "Weekly" && {
        tickInterval: TICK_INTERVAL_PER_WEEK,
      }),
      tickLength: 0.8,
      lineColor: "rgba(0, 0, 0, 0.12)",
      lineWidth: 1,
      labels: {
        style: {
          color: "#777777",
          fontStyle: "normal",
          fontWeight: "400",
          fontSize: "0.8rem",
        },
        useHTML: timeFilter?.display === "Weekly",
        formatter: function () {
          if (!timeFilter || timeFilter?.display === "Daily") {
            const d = parseDateToCurrentTimezone(this.value, "T");
            const day = d.getUTCDate();
            const month = d.toLocaleDateString("en-US", {
              month: "short",
              timeZone: "UTC",
            });
            return `${day} ${month}`;
          }
          return formatDateWithTimeFilter({ value: this.value, timeFilter, returnType: "html", weekStartDay: weekStart });
        },
      },
    },
    yAxis: {
      title: {
        text: getYAxisLabel(filter.display, currencyKey),
      },
      min: 0,
      opposite: true,
      labels: {
        style: {
          color: "#777777",
        },
        formatter: function () {
          const val = this.value;
          return formatNumberThousandSeparatedWithoutCurrency(val, "compact", 0, 0);
        }
      },
    },
    tooltip: {
      shared: true,
      useHTML: true,
      backgroundColor: "rgba(31, 31, 31, 0.9)",
      formatter: function () {
        const totalSpend = this.points[0].total;
        const multiSeriesList = this.points.map((point) => ({
          label: point.series.name,
          value: formatUAData({
            value: point.y,
            currency: currencyKey,
            column: filter.display,
            type: "standard",
          }),
        }));
        multiSeriesList.unshift({
          label: "Total",
          value: formatUAData({
            value: totalSpend,
            currency: currencyKey,
            column: filter.display,
            type: "standard",
          }),
        });
        return renderToStaticMarkup(
          <ChartTooltip
            title={formatDateWithTimeFilter({ value: this.x, timeFilter, weekStartDay: weekStart })}
            multiSeriesList={multiSeriesList}
          />
        );
      },
    },
    plotOptions: {
      series: {
        stacking: "normal",
      }
    },
    credits: {
      enabled: false,
    },
    series: data.map((d) => ({
      name: d.source,
      fillColor: d.color,
      color: d.color,
      marker: {
        enabled: false,
      },
      data: d.metrics.map((metric) => ({
        y: metric.value,
        x: Date.parse(metric.date),
      })),
    })),
  };
};

export const isNonJoveoNull = (data, options) => {
  return options.every(option => {
    const { key } = option
    return data.every(item => {
      const nonJoveo = Object.keys(item[key]).find(key => key === "Non joveo")
      return !(!!nonJoveo)
    })
  })
}
