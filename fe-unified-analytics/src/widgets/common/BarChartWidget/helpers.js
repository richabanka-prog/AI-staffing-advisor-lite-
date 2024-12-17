import React from 'react';
import { renderToStaticMarkup } from "react-dom/server";

import ChartTooltip from '../../../components/common/ChartTooltip';
import { formatNumberThousandSeparatedWithoutCurrency, getChartHeight } from '../../../utils/helpers';

export const constructChartOptions = (data, config, uiConfig) => {
  if (!config) return null

  const {
    xAxisTargetKey,
    xAxisValueKey,
    yAxisTargetKey,
    yAxisValueKey,
  } = config

  return {
    chart: {
      type: "bar",
      height: getChartHeight(uiConfig?.width, config, 200, 220, 250),
    },
    credits: {
      enabled: false,
    },
    title: {
      text: "",
    },
    legend: {
      enabled: false,
    },
    yAxis: {
      title: {
        enabled: false,
      },
      min: 0,
    },
    xAxis: {
      title: {
        enabled: false,
      },
    },
    tooltip: {
      useHTML: true,
      backgroundColor: "rgba(31, 31, 31, 0.9)",
      formatter: function () {
        const value = formatNumberThousandSeparatedWithoutCurrency(
          this.y,
          "standard",
          0,
          0
        );

        return renderToStaticMarkup(
          <ChartTooltip
            title="Session"
            label="Session duration"
            value={value}
          />
        );
      },
    },
    plotOptions: {
      series: {
        groupPadding: 0.2,
        // pointWidth: 30,
        pointPadding: 0,
        shadow: {
          // color: "blue",
          offsetX: 0,
          offsetY: 0,
          opacity: 0.9,
          // width: 50
        },
        borderWidth: 0,
        maxPointWidth: 40,
      },
    },
    series: [
      {
        name: "Year 1800",
        data: [10],
        color: config.colors[0],
      },
      {
        name: "Year 1900",
        data: [5],
        color: config.colors[1],
      },
      {
        name: "Year 2000",
        data: [21],
        color: config.colors[2],
      },
    ],
  };
}
