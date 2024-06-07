import React from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import ChartTooltip from "../../../components/common/ChartTooltip";
import { formatNumberThousandSeparatedWithoutCurrency } from '../../../utils/helpers';

const gradient = {
  linearGradient: { x1: 0, x2: 0, y1: 0, y2: 1 },
  stops: [
    [0, '#00ff00'],
    [0.5, '#000000'],
    [0.65, '#ffff00'],
    [1, '#ff0000']
  ]
}

export const constructChart = (data, config) => {
  if (!data?.length) return null

  const {
    xAxisTargetKey,
    xAxisValueKey,
    yAxisTargetKey,
    yAxisValueKey,
  } = config

  return {
    chart: {
      height: 150,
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
        const value = formatNumberThousandSeparatedWithoutCurrency(this.y, "standard", 0, 0)

        return renderToStaticMarkup(
          <ChartTooltip
            title="Session"
            label="Session duration"
            value={value}
          />
        );
      },
    },
    // xAxis: [
    //   {
    //     type: "datetime",
    //     tickLength: 0.8,
    //     labels: {
    //       formatter: function () {
    //         const d = new Date(this.value);
    //         const month = d.toLocaleDateString("en-US", {
    //           month: "short",
    //           timeZone: "UTC",
    //         });
    //         return `${d.getUTCDate()} ${month}`;
    //       },
    //     },
    //   },
    // ],
    yAxis: {
      min: 0,
      visible: false,
      title: {
        enabled: false,
      },
    },
    legend: {
      enabled: false,
    },
    series: [
      {
        name: 'Demand',
        data: data.map(item => ({
          // x: Date.parse(item[dateTargetKey][dateValueKey]),
          y: item[yAxisTargetKey][yAxisValueKey] || 0,
          color: "#6E78D9",
          name: "Session",
        })),
      }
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
  }
}
