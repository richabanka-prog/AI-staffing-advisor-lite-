import React from 'react';
import { renderToStaticMarkup } from "react-dom/server";

import ChartTooltip from '../../../components/common/ChartTooltip';
import { formatNumberThousandSeparatedWithoutCurrency } from '../../../utils/helpers';

export const constructChartOptions = ({ data, config, filter }) => {
  if (!data?.length || !config) return null

  const {
    xAxisTargetKey,
    xAxisValueKey,
    yAxisTargetKey,
    yAxisValueKey,
  } = config

  return {
    chart: {
      height: 250,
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
            title={filter?.display}
            label={filter?.display}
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
    yAxis: [
      {
        min: 0,
        title: {
          enabled: false,
        },
      },
    ],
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
