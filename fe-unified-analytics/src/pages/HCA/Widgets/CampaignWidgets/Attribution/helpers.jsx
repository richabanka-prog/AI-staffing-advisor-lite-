import React from "react";
import { renderToStaticMarkup } from "react-dom/server";

import ChartTooltip from "../../../../../components/common/ChartTooltip";

import { formatNumberThousandSeparatedWithoutCurrency, formatUAData, getCurrencyKey } from "../../../../../utils/helpers";

export const formatData = (data, currencyKey, filter, type = "standard") => {
   if (filter?.type === "currency") {
     return formatNumberThousandSeparated(data, currencyKey, type);
   }
   if (filter?.type === "percentage") {
     return `${formatNumberThousandSeparatedWithoutCurrency(data)}%`
   }
   return formatNumberThousandSeparatedWithoutCurrency(data, type);
 }

export const getLegends = ({ data, config }) => {
   if (!data?.length ) return [];
   const colors = config.colors;
 
   return data.map((item, index) => {
     return {
       color: colors[index % colors.length],
       label: `${item?.title}`,
     }
   });
 }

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
      type: "pie",
      height: 250,
      width: 250,
      // width: uiConfig?.width || 400,
    },
    title: {
      text: null,
    },
    credits: {
      enabled: false,
    },
    colors,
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
    plotOptions: {
      series: {
        dataLabels: {
            enabled: false,
        },
        size: "100%",
      },
    },
    series: [
      {
        name: selectedMetric.title,
        data: data.map((item, index) => {
          return {
            name: item?.title,
            y: item[selectedMetric.key] || 0,
            color: colors[index % colors.length],
          }
        }),
      },
    ],
  };
};
