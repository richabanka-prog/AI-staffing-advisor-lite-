import React from "react";
import { renderToStaticMarkup } from "react-dom/server";

import ChartTooltip from "../../../components/common/ChartTooltip";

import { DEVICE_SIZES_PX } from "../../../constants/AppConstants";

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
        const title = this.y?.toFixed(2);

        return renderToStaticMarkup(
          <ChartTooltip title={this.x} label={title} />
        );
      },
    },
    xAxis: {
      categories: data.map(
        (item) => item?.[config?.xAxisTargetKey]?.[config?.xAxisValueKey]
      ),
    },
    yAxis: [
      {
        min: 0,
        title: {
          enabled: false,
        },
        labels: {
          formatter: function () {
            if (this.value < 0) {
              return "";
            }

            let value = this.value;
            let suffix = "";

            if (value >= 1000000) {
              value /= 1000000;
              suffix = "M";
            } else if (value >= 1000) {
              value /= 1000;
              suffix = "K";
            }
            return Math.trunc(value) + suffix;
          },
        },
      },
    ],
    legend: {
      enabled: false,
    },
    series: [
      {
        name: "Series 1",
        data: data.map(
          (item) =>
            item?.[config?.yAxisTargetKey1]?.[config?.yAxisValueKey] || 0
        ),
        color: "#525DC2",
      },
      {
        name: "Series 2",
        data: data.map(
          (item) =>
            item?.[config?.yAxisTargetKey2]?.[config?.yAxisValueKey] || 0
        ),
        color: "#649EF5",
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
