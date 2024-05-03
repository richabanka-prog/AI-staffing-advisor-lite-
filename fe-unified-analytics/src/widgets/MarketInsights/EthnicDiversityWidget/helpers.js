import React from "react";
import { renderToStaticMarkup } from "react-dom/server";
import Highcharts from "highcharts";
import ChartTooltip from "../../../components/common/ChartTooltip";

export const getChartDataOptions = ({ dataToParse, config }) => {
  const categories = config?.dataMap.map((dataObj) => dataObj.label);

  const data = config?.dataMap.map((dataObj) => ({
    y: dataToParse[dataObj.dataTargetKey][dataObj.dataValueKey],
    color: dataObj.color,
  }));

  return {
    chart: {
      type: "bar",
      zoomType: "y",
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
    },
    yAxis: {
      min: 0,
      max: 30,
      tickInterval: 10,
      title: {
        text: null,
      },
      labels: {
        overflow: "justify",
        format: "{value}%",
      },
      opposite: true,
    },
    plotOptions: {
      bar: {
        dataLabels: {
          enabled: true,
          format: "{y}%",
        },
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
