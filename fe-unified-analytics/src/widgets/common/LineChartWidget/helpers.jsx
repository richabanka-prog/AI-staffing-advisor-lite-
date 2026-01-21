import React from "react";
import { renderToStaticMarkup } from "react-dom/server";

import ChartTooltip from "../../../components/common/ChartTooltip";
import { formatDateForWidget, formatDateWithTimeFilter, parseDateToCurrentTimezone, parseSecondsForLabel } from "../../../utils/dateHelpers";
import { CHART_X_AXIS_LABEL_STYLES } from "../../../constants/AppConstants";
import { formatNumberThousandSeparatedWithoutCurrency } from "../../../utils/helpers";

export const PERIOD_OPTIONS = [
  { key: "Daily", display: "Daily" },
  { key: "Weekly", display: "Weekly" },
  { key: "Monthly", display: "Monthly" }
]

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
      key: item,
      display: item,
    })),
  ]
  return options;
};

export const constructChart = ({ data, config, selections, filters }) => {
  if (!data?.length || !config) return null;

  const metricFilter = selections?.metric || config?.filters?.find(f => f?.type !== "trigger")
  const selectedPeriod = selections?.period

  const yAxisKey = config?.yAxisKey || metricFilter?.key;
  const yAxisLabel = metricFilter?.label || config?.yAxisLabel;
  const yAxisType = metricFilter?.type || "number";
  const timeFilter = {
    display: selectedPeriod?.label || "Daily",
    key: selectedPeriod?.key || "day",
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
        style: CHART_X_AXIS_LABEL_STYLES,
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
        const subValue = this.point?.subValue ? getSubMetricValueForTooltip(this.point.subValue, metricFilter) : "";
        const valueToRender = `${value} ${subValue ? `(${subValue})` : ""}`
        return renderToStaticMarkup(
          <ChartTooltip
            title={formattedDate}
            label={config?.yAxisLabel || metricFilter?.display || ""}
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
          enabled: metricFilter?.showMarkers || data?.length === 1,
          radius: metricFilter?.showMarkers ? 2 : 0,
          symbol: metricFilter?.showMarkers ? 'circle' : null,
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
          subValue: item[metricFilter?.subMetricKey],
          subValueType: metricFilter?.subMetricType,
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
