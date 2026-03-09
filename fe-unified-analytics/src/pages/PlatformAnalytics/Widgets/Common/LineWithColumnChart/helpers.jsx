import React from "react";
import { renderToStaticMarkup } from "react-dom/server";

import ChartTooltip from "../../../../../components/common/ChartTooltip";

import { formatNumberThousandSeparatedWithoutCurrency, formatUAData, getYAxisLabel } from "../../../../../utils/helpers";

export const constructChart = ({
  data,
  config,
}) => {
  if (!data?.length || !config) return null;
  const lineSeries = config?.series.find((option) => option.type === "line");
  const columnSeries = config?.series.find((option) => option.type === "column");

  let series = [];

  if (!!lineSeries && !!columnSeries) {
    config.series.map((option) => {
      series.push({
        name: option.labelKey,
        type: option.type,
        yAxis: 0,
        data: data.map((item, index) => ({
          y: item[option.valueKey] || 0,
          color: option.color,
          name: item[option.labelKey],
        })),
      });
    });
  }

  return {
    chart: {
      height: config?.chartHeight || 280,
      panning: true,
      panKey: "shift",
      zoomType: "x",
      scrollablePlotArea: {
        minWidth: data.length * 150,
        scrollPositionX: 0,
      },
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
      shared: true,
      formatter: function () {
        const categoryName = this.point?.category || this.key;
        const entry = data.find((item) => item[config?.series?.[0]?.labelKey] === categoryName);
        const value = Number(this.y.toFixed(2));

        const multiSeriesList = [
          {
            label: columnSeries.label,
            value: formatUAData({
              column: columnSeries.labelKey,
              value: entry[columnSeries.valueKey],
              type: "standard",
            }),
          },
          {
            label: lineSeries.label,
            value: formatUAData({
              column: lineSeries.labelKey,
              value: entry[lineSeries.valueKey],
              type: "standard",
            }),
          },
        ];

        return renderToStaticMarkup(
          <ChartTooltip
            title={categoryName}
            multiSeriesList={multiSeriesList}
          />
        );
      },
    },
    xAxis: [
      {
        type: "category",
        categories: data.map((item) => item[config?.series?.[0]?.labelKey]),
        tickLength: 0.8,
        labels: {
          zIndex: 2,
          style: {
            fontSize: "12px",
            color: "#777777",
          },
        },
        lineColor: "#929AAF",
        lineWidth: 2,
      },
    ],
    yAxis: [
      {
        min: 0,
        yAxis: 0,
        title: {
          text: getYAxisLabel(lineSeries.name),
          enabled: true,
        },
        labels: {
          zIndex: 2,
          style: {
            color: "#777777",
          },
          formatter: function () {
            const val = this.value;
            return formatNumberThousandSeparatedWithoutCurrency(val, "compact");
          },
        },
      },
      {
        min: 0,
        yAxis: 1,
        title: {
          text: getYAxisLabel(columnSeries.name),
          enabled: true,
        },
        labels: {
          style: {
            color: "#777777",
            zIndex: 2,
          },
          formatter: function () {
            const val = this.value;
            return formatNumberThousandSeparatedWithoutCurrency(
              val,
              "compact"
            );
          },
        },
        opposite: true,
      }
    ],
    legend: {
      enabled: false,
    },
    series,
    plotOptions: {
      series: {
        lineWidth: 1,
        borderRadius: {
          radius: 5,
        },
        states: {
          inactive: {
            opacity: 1,
          },
        },
      },
      column: {
        pointWidth: 15,
      },
    },
  };
};
