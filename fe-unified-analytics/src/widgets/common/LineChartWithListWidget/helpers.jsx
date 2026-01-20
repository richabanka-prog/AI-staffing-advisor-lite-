import React from "react";
import { renderToStaticMarkup } from "react-dom/server";

import ChartTooltip from "../../../components/common/ChartTooltip";
import { formatDateForWidget } from "../../../utils/dateHelpers";

const gradient = {
  linearGradient: { x1: 0, x2: 0, y1: 0, y2: 1 },
  stops: [
    [0, "#89CB8C"],
    [1, "#F57850"],
  ],
};

// Add this function to helpers.jsx
export const getListData = (data, config) => {
   if (!data?.length || !config?.showList || !config?.listConfig) return [];
   
   const lastDataPoint = data[data.length - 1];
   
   return config.listConfig.map(item => ({
     label: item.label,
     value: `${lastDataPoint.listData[item.key]}${item.unit || ''}`
   }));
 };
 
 // Update getScore function
 export const getScore = (data, config) => {
   if (!data?.length || !config) return null;
   
   const average = data.reduce((sum, item) => sum + item[config.yAxisKey], 0) / data.length;
   return {
     value: `${Math.round(average)}${config.scoreUnit || ''}`,
     label: config?.scoreLabel,
   };
 };

export const constructChart = (data, config) => {
  if (!data?.length || !config) return null;

  return {
    chart: {
      type: "spline",
      height: config?.chartHeight || 220,
      backgroundColor: 'transparent',
      spacingBottom: 20, 
      spacingLeft: 20,
      spacingRight: 20,
      spacingTop: 20,
    },
    credits: {
      enabled: false,
    },
    title: {
      text: "",
    },
    yAxis: {
      title: {
        enabled: false,
      },
      min: 0,
      visible: false,
      labels: {
        enabled: false,
      },
      gridLineWidth: 0,
    },
    xAxis: {
      type: "linear",
      title: {
        enabled: false,
      },
      lineColor: "rgba(0, 0, 0, 0.12)",
      lineWidth: 1,
      tickLength: 0,
      gridLineWidth: 0,
      labels: {
        style: {
          color: "#666",
          fontSize: "12px",
        },
      },
    },
    tooltip: {
      useHTML: true,
      backgroundColor: "rgba(31, 31, 31, 0.9)",
      formatter: function () {
        return renderToStaticMarkup(
          <ChartTooltip
            title={`Day ${this.x}`}
            label={`${this.y}%`}
          />
        );
      },
    },
    legend: {
      enabled: false,
    },
    plotOptions: {
      spline: {
        marker: {
          enabled: false,
          states: {
            hover: {
              enabled: true,
              radius: 4,
            },
          },
        },
        lineWidth: 2,
      },
      series: {
        label: {
          enabled: false,
        },
      },
    },

    series: [
      {
        name: config?.title,
        data: data.map((item, index) => ({
          x: (index + 1) * 4, // Creates points at 4, 8, 12, 16, 20, etc.
          y: item[config.yAxisKey],
        })),
        color: gradient,
      },
    ],
  };
};