import React from "react";
import { renderToStaticMarkup } from "react-dom/server";

import ChartTooltip from "../../../components/common/ChartTooltip";

import { DEVICE_SIZES_PX } from "../../../constants/AppConstants";

const parseSeconds = (secondsValue) => {
  const date = new Date(secondsValue * 1000);
  const [hours, mins, seconds] = date.toISOString().slice(11, 19).split(":");
  return `${hours !== "00" ? hours + "h :" : ""}${mins}m : ${seconds}s`;
};

const parseSecondsForLabel = (secondsValue) => {
  if (secondsValue <= 60) return `${parseInt(secondsValue)}s`;
  return parseSeconds(secondsValue);
};

export const constructChartOptions = ({ data, config, uiConfig }) => {
  if (!data?.length || !config) return null;

  return {
    chart: {
      height:
        !!uiConfig &&
        !!uiConfig.width &&
        uiConfig.width < DEVICE_SIZES_PX.MOBILE
          ? 200
          : !!uiConfig &&
            !!uiConfig.width &&
            uiConfig.width < DEVICE_SIZES_PX.TABLET
          ? 220
          : 250,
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
        const title = `${this.y * 100}%`;

        return renderToStaticMarkup(
          <ChartTooltip title={this.x} label={title} />
        );
      },
    },
    xAxis: {
      categories: data.map(
        (item) => item?.[config?.xAxisTargetKey]?.[config?.xAxisValueKey]
      ),
      gridLineWidth: 0,
    },
    yAxis: [
      {
        min: 0,
        title: {
          enabled: false,
        },
        labels: {
          formatter: function () {
            return this.value;
          },
        },
        lineWidth: 1,
        gridLineWidth: 0,
      },
    ],
    legend: {
      enabled: false,
    },
    series: [
      {
        name: "Demand",
        data: data.map(
          (item) => item?.[config?.yAxisTargetKey]?.[config?.yAxisValueKey] || 0
        ),
        lineWidth: 2, // Increase line thickness
        color: "#525DC2",
        marker: {
          enabled: false, // Remove markers
        },
        states: {
          // Show markers only on hover
          hover: {
            marker: {
              enabled: true,
              radius: 2,
            },
          },
        },
      },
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
  };
};
