import React from "react";
import { renderToStaticMarkup } from "react-dom/server";

import ChartTooltip from "../../../../../components/common/ChartTooltip";

import { formatNumberThousandSeparatedWithoutCurrency, formatUAData, getChartHeight, getCurrencyKey, getYAxisLabel } from "../../../../../utils/helpers";

const COLUMN_COLOR = "#6E78D9";
const LINE_COLOR = "#30388D80";

const isDataNull = (data, key) => {
  return data.every((item) => !item[key]);
};

// ... existing code ...

export const constructChart = ({
  data,
  config,
  selectedFilter,
  selectedMetric,
  uiConfig
}) => {
  if (!data?.length || !config || !selectedFilter || !selectedMetric) return null;

  const colors = config.colors;
  const currencyKey = "USD";

  return {
    chart: {
      type: "column",
      height: getChartHeight(uiConfig?.width, config, 300, 300, 300),
      // width: uiConfig?.width || 400,
    },
    title: {
      text: null,
    },
    credits: {
      enabled: false,
    },
    xAxis: {
      type: "category",
      categories: data.map(item => item.title),
      labels: {
        style: {
          fontSize: "12px",
          color: "#777777",
        },
      },
      lineColor: "#929AAF",
      lineWidth: 2,
    },
    yAxis: {
      min: 0,
      title: {
        text: getYAxisLabel(selectedMetric.title, currencyKey),
      },
      labels: {
        style: {
          color: "#777777",
        },
        formatter: function() {
          const val = this.value;
          return formatNumberThousandSeparatedWithoutCurrency(val, "compact");
        },
      },
    },
    tooltip: {
      useHTML: true,
      backgroundColor: "rgba(31, 31, 31, 0.9)",
      formatter: function() {
        const categoryName = this.key;
        const value = formatUAData({
          column: selectedMetric.title,
          value: this.y,
          currency: currencyKey,
          type: "standard",
        });
        
        return renderToStaticMarkup(
          <ChartTooltip
            title={categoryName}
            label={selectedMetric.title}
            value={value}
          />
        );
      },
    },
    legend: {
      enabled: false,
    },
    plotOptions: {
      column: {
        pointWidth: 20,
        borderRadius: {
          radius: 5
        },
        dataLabels: {
          enabled: false,
          style: {
            fontSize: "11px",
            color: "#6E78D9",
          },
          formatter: function() {
            return formatNumberThousandSeparatedWithoutCurrency(this.y, "compact");
          },
        },
      },
      series: {
        lineWidth: 3,
        states: {
          inactive: {
            opacity: 1,
          },
        },
      },
    },
    series: [
      {
        name: selectedMetric.title,
        data: data.map((item, index) => ({
          y: item[selectedMetric.key] || 0,
        })),
        color: "#6E78D9",
      },
    ],
  };
};
