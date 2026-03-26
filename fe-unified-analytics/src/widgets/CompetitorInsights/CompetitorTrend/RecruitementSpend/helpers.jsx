import React from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { differenceInMonths, format, isThisMonth } from "date-fns";

import ChartTooltip from "../../../../components/common/ChartTooltip";

import {
  formatNumberThousandSeparated,
  formatNumberThousandSeparatedWithoutCurrency,
  getCurrencyKey,
} from "../../../../utils/helpers";
import { CHART_TYPES } from "../helpers";
import { parseDateToCurrentTimezone } from "../../../../utils/dateHelpers";
import { CHART_X_AXIS_LABEL_STYLES } from "../../../../constants/AppConstants";

export const LABELS = ["Current month", "Previous month"];

export const isDataEmpty = (data, config) => {
  if (!data?.length || !config) return true;
  return data.every((item) => !item?.[config.yAxisKey]);
};

const getCurrentData = (data, config) => {
  if (!data?.length || !config) return [];
  return data.filter((item) => {
    const date = parseDateToCurrentTimezone(item?.[config.dateKey]);
    return isThisMonth(date);
  });
};

const getPreviousData = (data, config) => {
  if (!data?.length || !config) return [];
  return data.filter((item) => {
    const date = parseDateToCurrentTimezone(item?.[config.dateKey]);
    return differenceInMonths(new Date(), date) === 1;
  });
};

const getCategories = (data, config) => {
  const uniqueData = [...new Set(data.map((item) => item?.[config.xAxisKey]))];
  return uniqueData;
};

const parseChartData = (data, config, type) => {
  if (!data?.length || !config) return [];

  const currentData = getCurrentData(data, config);
  const previousData = getPreviousData(data, config);
  const categories = getCategories(data, config);

  if (type === CHART_TYPES[0]) {
    return [
      {
        name: LABELS[0],
        color: config.colors[0],
        data: categories.map((category) => {
          const currentItem = currentData.find((item) => item?.[config.xAxisKey] === category);
          const y = currentItem?.[config.yAxisKey] || 0;
          if (y === 0) {
            const prevItem = previousData.find((item) => item?.[config.xAxisKey] === category);
            const prev = prevItem?.[config.yAxisKey] || 0;
            if (prev === 0) {
              return {
                y: 0,
                name: "N/A",
                color: "#A0AEC0",
              };
            }
          }
          return {
            y,
            color: y === 0 ? "#A0AEC0" : config.colors[0],
          };
        }),
      },
      {
        name: LABELS[1],
        color: config.colors[1],
        data: categories.map((category) => {
          const prevItem = previousData.find((item) => item?.[config.xAxisKey] === category);
          const y = prevItem?.[config.yAxisKey] || 0;
          if (y === 0) {
            const currentItem = currentData.find((item) => item?.[config.xAxisKey] === category);
            const current = currentItem?.[config.yAxisKey] || 0;
            if (current === 0) return null;
          }
          return {
            y,
            color: y === 0 ? "#A0AEC0" : config.colors[1],
          };
        }),
      },
    ];
  }

  return categories.map((category, index) => ({
    name: category,
    color: config?.colors[index],
    data: (() => {
      const allDates = [...new Set(data.map((item) => Date.parse(item[config.dateKey])))].sort();
      return allDates.map((date) => {
        const matchingPoint = data.find(
          (item) =>
            item?.[config.xAxisKey] === category && Date.parse(item[config.dateKey]) === date
        );
        const y = (matchingPoint && matchingPoint[config.yAxisKey]) || 0;
        return {
          x: date,
          y,
        };
      });
    })(),
  }));
};

export const constructChart = ({ data, config, type }) => {
  if (!data?.length || !config) return null;
  if (isDataEmpty(data, config)) return null;

  const chartData = parseChartData(data, config, type);
  const currency = getCurrencyKey(data);
  const categories = getCategories(data, config);

  if (type === CHART_TYPES[0]) {
    return {
      chart: {
        type: "column",
        height: config?.chartHeight?.comparison || 280,
      },
      credits: {
        enabled: false,
      },
      title: {
        text: "",
      },
      subtitle: {
        enabled: false,
      },
      xAxis: {
        type: "category",
        categories,
        lineColor: "rgba(0, 0, 0, 0.12)",
        lineWidth: 1,
        labels: {
          style: CHART_X_AXIS_LABEL_STYLES,
        },
      },
      yAxis: {
        min: 0,
        title: {
          enabled: false,
        },
      },
      legend: {
        symbolHeight: 8,
        symbolWidth: 25,
        symbolRadius: 2,
        itemStyle: {
          color: "#718096",
          fontSize: "14px",
          fontWeight: "normal",
          textOverflow: "ellipsis",
          fontFamily: "San Francisco",
        },
      },
      tooltip: {
        useHTML: true,
        backgroundColor: "rgba(31, 31, 31, 0.9)",
        formatter: function () {
          const name = this.series.name;
          const value =
            config.yAxisType === "currency"
              ? formatNumberThousandSeparated(this.y, currency)
              : formatNumberThousandSeparatedWithoutCurrency(this.y);
          const xAxisLabel = this.x;
          if (this.y === 0) {
            return renderToStaticMarkup(
              <ChartTooltip
                title={xAxisLabel}
                label={`${this.key === "N/A" ? "" : `${name}: `} No data available`}
              />
            );
          }

          return renderToStaticMarkup(
            <ChartTooltip title={xAxisLabel} label={name} value={value} />
          );
        },
      },
      plotOptions: {
        series: {
          lineWidth: 2,
          borderRadiusTopLeft: "5px",
          borderRadiusTopRight: "5px",
          minPointLength: 5,
          states: {
            inactive: {
              opacity: 1,
            },
          },
        },
        column: {
          maxPointWidth: 32,
          pointPadding: 0.2,
          groupPadding: 0.3,
          color: "#000",
        },
      },
      series: chartData,
    };
  }

  return {
    chart: {
      height: config?.chartHeight?.trend || 250,
    },
    title: {
      text: "",
    },
    subtitle: {
      enabled: false,
    },
    credits: {
      enabled: false,
    },
    tooltip: {
      useHTML: true,
      backgroundColor: "rgba(31, 31, 31, 0.9)",
      formatter: function () {
        const date = parseDateToCurrentTimezone(this.x, "T");
        const formattedDate = format(date, "MMMM yyyy");
        const name = this.series.name;
        const value =
          config.yAxisType === "currency"
            ? formatNumberThousandSeparated(this.y, currency)
            : formatNumberThousandSeparatedWithoutCurrency(this.y);

        return renderToStaticMarkup(
          <ChartTooltip title={name} label={formattedDate} value={value} />
        );
      },
    },
    yAxis: {
      title: {
        enabled: false,
      },
    },
    xAxis: {
      title: {
        enabled: false,
      },
      type: "datetime",
      lineColor: "rgba(0, 0, 0, 0.12)",
      lineWidth: 1,
      labels: {
        style: CHART_X_AXIS_LABEL_STYLES,
        useHTML: true,
        formatter: function () {
          const date = parseDateToCurrentTimezone(this.value, "T");
          return format(date, "MMM yyyy");
        },
      },
      tickLength: 0,
    },
    legend: {
      symbolHeight: 20,
      symbolWidth: 25,
      symbolRadius: 20,
      itemStyle: {
        color: "#718096",
        fontSize: "14px",
        fontWeight: "normal",
        textOverflow: "ellipsis",
        fontFamily: "San Francisco",
      },
      lineHeight: 25,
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
    series: chartData,
  };
};
