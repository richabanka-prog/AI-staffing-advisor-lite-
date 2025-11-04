import React from "react";
import { renderToStaticMarkup } from "react-dom/server";

import ChartTooltip from "../../../components/common/ChartTooltip";
import { formatDateForWidget, formatDateWithTimeFilter, parseDateToCurrentTimezone, parseSecondsForLabel } from "../../../utils/dateHelpers";
import { formatNumberThousandSeparatedWithoutCurrency } from "../../../utils/helpers";

const gradient = {
  linearGradient: { x1: 0, x2: 0, y1: 0, y2: 1 },
  stops: [
    [0, "#89CB8C"],
    [1, "#F57850"],
  ],
};

export const getOptionsFromFilters = ({ filters, filter }) => {
  const optionsString = filters?.[filter?.optionsKey] || "";
  if (!optionsString) return [];
  const parsed = JSON.parse(optionsString);
  if (!parsed || !parsed?.length) return [filter?.defaultOption];
  const options = [
    ...(filter?.defaultOption ? [filter?.defaultOption] : []),
    ...parsed.map(item => ({
      key: Object.values(item)[0],
      display: Object.values(item)[0],
    })),
  ]
  return options;
};

export const constructChart = (data, config) => {
  if (!data?.length || !config) return null;

  const yAxisKey = selectedFilter?.key || config?.yAxisKey;
  const yAxisLabel = selectedFilter?.label || config?.yAxisLabel;
  const yAxisType = selectedFilter?.type || "number";
  const timeFilter = {
    display: selectedDayFilter?.label || "Daily",
    key: selectedDayFilter?.key || "day",
  }
  const weekStartDay = parseInt(filters?.weekStartDay || 1);

  return {
    chart: {
      height: config?.chartHeight || 220,
    },
    credits: {
      enabled: false,
    },
    title: {
      text: "",
    },
    yAxis: {
      title: {
        text: yAxisLabel || "",
        style: {
          color: '#718096',
          fontSize: '12px',
        },
      },
      min: 0,
      labels: {
        style: {
          textOverflow: 'none',
          whiteSpace: 'nowrap',
          color: '#718096',
          fontSize: '12px',
        },
        formatter: function () {
          if (yAxisType === "time") return parseSecondsForLabel(this.value, config?.secondsDecimalPlaces || 0);
          if (yAxisType === "percentage") return `${this.value * 100}%`
          return formatNumberThousandSeparatedWithoutCurrency(this.value, "compact", 0, 2);
        },
      },
    },
    xAxis: {
      type: "datetime",
      title: {
        text: config?.xAxisLabel || "",
      },
      lineColor: "rgba(0, 0, 0, 0.12)",
      lineWidth: 1,
      tickLength: 0,
      labels: {
        style: {
          color: '#718096',
          fontSize: '12px',
        },
        useHTML: timeFilter?.display === "Weekly",
        formatter: function () {
          if (timeFilter?.display === "Daily") {
            const d = parseDateToCurrentTimezone(this.value, "T");
            const day = d.getUTCDate();
            const month = d.toLocaleDateString("en-US", {
              month: "short",
              timeZone: "UTC",
            });
            return `${day} ${month}`;
          }
          return formatDateWithTimeFilter({ value: this.value, timeFilter, returnType: "html", weekStartDay });
        },
      },
    },
    tooltip: {
      useHTML: true,
      backgroundColor: "rgba(31, 31, 31, 0.9)",
      formatter: function () {
        const formattedDate = formatDateWithTimeFilter({ value: this.x, timeFilter, weekStartDay });
        const value = (() => {
          if (yAxisType === "time") return parseSecondsForLabel(this.y, config?.secondsDecimalPlaces || 0);
          if (yAxisType === "percentage") {
            return `${Number(this.y * 100).toFixed(2)}%`;
          }
          return formatNumberThousandSeparatedWithoutCurrency(this.y);
        })();
        const subValue = this.point?.subValue ? getSubMetricValueForTooltip(this.point.subValue, selectedFilter) : "";
        const valueToRender = `${value} ${subValue ? `(${subValue})` : ""}`
        return renderToStaticMarkup(
          <ChartTooltip
            title={formattedDate}
            label={config?.yAxisLabel || ""}
            value={this.y}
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
          enabled: selectedFilter?.showMarkers || data?.length === 1,
          radius: selectedFilter?.showMarkers ? 2 : 0,
          symbol: selectedFilter?.showMarkers ? 'circle' : null,
        },
      },
      series: {
        label: {
          enabled: false,
        },
        connectNulls: false,
      },
    },

    series: [
      {
        name: config?.title,
        data: data.map((item) => ({
          x: Date.parse(item[config.xAxisKey]),
          y: item[yAxisKey],
          subValue: item[selectedFilter?.subMetricKey],
          subValueType: selectedFilter?.subMetricType,
        })),
        strokeWidth: config?.strokeWidth || 2,
        color: config?.color || gradient,
        marker: {
          enabled: data?.length === 1,
          radius: 2,
          symbol: 'circle',
        },
      },
    ],
  };
};
