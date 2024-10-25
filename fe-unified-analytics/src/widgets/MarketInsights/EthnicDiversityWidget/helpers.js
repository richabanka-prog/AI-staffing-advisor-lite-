import React from "react";
import { renderToStaticMarkup } from "react-dom/server";
import ChartTooltip from "../../../components/common/ChartTooltip";
import { getChartHeight } from "../../../utils/helpers";

export const isDataNull = (data, config) => {
  if (!data || !config) return true
  const isEmpty = config?.dataMap.every((dataObj) => !data?.[dataObj?.dataTargetKey]?.[dataObj?.dataValueKey]);
  return isEmpty
}

export const getChartDataOptions = ({ dataToParse, config, uiConfig }) => {
  if (!dataToParse || !config || isDataNull(dataToParse, config)) {
    return null;
  }

  const categories = config?.dataMap.map((dataObj) => dataObj?.label);

  const data = config?.dataMap.map((dataObj) => ({
    y: dataToParse?.[dataObj?.dataTargetKey]?.[dataObj?.dataValueKey],
    color: dataObj?.color,
  }));

  return {
    chart: {
      type: "bar",
      zoomType: "y",
      height: getChartHeight(uiConfig?.width, config, 160, 180, 200),
    },
    title: null,
    credits: {
      enabled: false,
    },
    xAxis: {
      categories,
      title: {
        text: null,
      },
      labels: {
        style: {
          color: "var(--Plain-Gray-700, #374151)",
          textAlign: "right",
          fontSize: "0.8rem",
          fontWeight: 400,
        },
      },
    },
    yAxis: {
      min: 0,
      max: Math.max(...data.map((obj) => obj.y)),
      tickInterval: 5,
      title: {
        text: null,
      },
      labels: {
        overflow: "justify",
        format: "{value}",
        style: {
          color: "var(--Plain-Gray-500, #6B7280)",
          fontSize: "0.8rem",
          fontWeight: "500",
        },
      },
      opposite: true,
    },
    plotOptions: {
      bar: {
        dataLabels: {
          enabled: true,
          format: "{y}%",
          style: {
            color: "#1A202C",
            fontSize: "0.8rem",
            fontWeight: "500",
          },
        },
        pointWidth: 15,
        borderRadiusTopRight: 5,
        borderRadiusBottomRight: 0,
        borderRadiusTopLeft: 5,
        borderRadiusBottomLeft: 0,
      },
    },
    tooltip: {
      valueSuffix: "%",
      useHTML: true,
      borderWidth: 0,
      backgroundColor: "rgba(31, 31, 31, 0.9)",
      formatter: function () {
        const value = `${this.y}%`;

        return renderToStaticMarkup(<ChartTooltip title={value} />);
      },
    },
    legend: {
      enabled: false,
    },
    series: [
      {
        data,
      },
    ],
  };
};
