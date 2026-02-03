import React from "react";
import { renderToStaticMarkup } from "react-dom/server";
import Highcharts from "highcharts";
import StockChart from "highcharts/modules/stock";
import ChartTooltip from "../../../components/common/ChartTooltip";

import {
  getCurrencyKey,
  getCurrencySign,
  formatUAData,
  getChartHeight,
  formatNumberThousandSeparatedWithoutCurrency,
} from "../../../utils/helpers";

StockChart(Highcharts);

export const parseStatsData = (data, config) => {
  if (!data?.length) return null;
  
  const latestData = data[0] || {};
  const currencyKey = getCurrencyKey(data);
  
  return {
    marketCPA: formatUAData({
      value: latestData[config?.marketCPAKey || "marketCPA"] || 56,
      currency: currencyKey,
      column: "CPA",
      type: "standard",
    }),
    targetCPA: formatUAData({
      value: latestData[config?.targetCPAKey || "targetCPA"] || 48,
      currency: currencyKey,
      column: "CPA",
      type: "standard",
    }),
    currentCPA: `${formatUAData({
      value: latestData[config?.currentCPAMinKey || "currentCPAMin"] || 48,
      currency: currencyKey,
      column: "CPA",
      type: "standard",
    })}-${formatUAData({
      value: latestData[config?.currentCPAMaxKey || "currentCPAMax"] || 49,
      currency: currencyKey,
      column: "CPA",
      type: "standard",
    })}`,
    newApplications: latestData[config?.newApplicationsKey || "newApplications"] || 24,
    applicationsChange: latestData[config?.applicationsChangeKey || "applicationsChange"] || "+4 from last bid",
    progress: latestData[config?.progressKey || "progress"] || "244/430 achieved",
  };
};

const getChartData = (data, config) => {
  if (!data?.length) return { candleStickData: [], maxDataValue: 0 };
  
  const candleStickData = [];
  let maxDataValue = 0;

  console.log({data})
  
  data.forEach((item, index) => {
    const timestamp = Date.parse(item[config?.dateKey || "date"]) || index;
    const open = item[config?.openKey || "open"] || (48 + Math.random() * 8);
    const close = item[config?.closeKey || "close"] || (48 + Math.random() * 8);
    
    // Track the maximum value in the data
    maxDataValue = Math.max(maxDataValue, open, close);
    
    // Since we removed high/low, use open/close values for high/low
    const high = Math.max(open, close);
    const low = Math.min(open, close);
    
    // Candlestick data format: [timestamp, open, high, low, close]
    candleStickData.push([timestamp, open, high, low, close]);
  });
  
  return { candleStickData, maxDataValue };
};

export const constructChart = ({ data, config, uiConfig }) => {
  const { candleStickData, maxDataValue } = getChartData(data, config);
  const currencyKey = getCurrencyKey(data);
  
  if (!candleStickData.length) {
    return null;
  }

  // Get marketCPA from the first data point
  const marketCPA = data[0]?.marketCPA || 56;
  const targetCPA = data[0]?.targetCPA || 48;
  
  // Calculate Y-axis maximum as the max of marketCPA and data values, with some padding
  const yAxisMax = Math.max(marketCPA, maxDataValue) * 1.1; // Add 10% padding

  return {
    chart: {
      height: getChartHeight(uiConfig?.width, config, 220, 280, 320),
      width: null, // Allow responsive width
      backgroundColor: "transparent",
      marginRight: 60,
      // panKey: "shift",
      // zoomType: "x",
      // scrollablePlotArea: {
      //   minWidth: data.length * 150,
      //   scrollPositionX: 0,
      // },
    },
    title: {
      text: null,
    },
    tooltip: {
      useHTML: true,
      backgroundColor: "rgba(31, 31, 31, 0.9)",
      formatter: function () {
        const point = this.point || this;
        return renderToStaticMarkup(
          <div style={{ color: 'white', fontSize: '12px', padding: '8px' }}>
            <div><strong>{new Date(point.x).toLocaleDateString()}</strong></div>
            <div>Open: {formatUAData({ value: point.open, currency: currencyKey, column: "CPA", type: "standard" })}</div>
            <div>Close: {formatUAData({ value: point.close, currency: currencyKey, column: "CPA", type: "standard" })}</div>
          </div>
        );
      },
    },
    legend: {
      enabled: false,
    },
    xAxis: {
      type: "datetime",
      lineWidth: 0,
      gridLineWidth: 0,
      gridLineColor: "#f0f0f0",
      labels: {
        style: {
          color: "#777777",
          fontSize: "12px",
        },
        y: 20,
      },
      tickLength: 0,
    },
    yAxis: {
      title: {
        enabled: true,
        text: "Volume",
        style: {
          color: "#4F64D1",
          fontSize: "12px",
        },
        align: "middle",
        rotation: -90,
        x: 35,
      },
      max: yAxisMax, // Dynamic max based on data and marketCPA
      lineWidth: 0,
      gridLineWidth: 0,
      gridLineColor: "#f0f0f0",
      labels: {
        enabled: true,
        style: {
          color: "#777777",
          fontSize: "12px",
        },
        align: "right",
        x: 20,
        y: 4,
        formatter: function () {
          return formatNumberThousandSeparatedWithoutCurrency(this.value, "compact");
        },
      },
      opposite: true,
      plotLines: [
        {
          color: '#C4C4C4',
          width: 2,
          value: marketCPA,
          dashStyle: 'Dash',
          label: {
            text: `Market CPA $56`,
            align: 'left',
            x: 10,
            style: {
              color: '#C4C4C4',
              fontSize: '14px'
            }
          }
        },
        {
          color: '#C4C4C4',
          width: 2,
          value: targetCPA,
          dashStyle: 'Dash',
          label: {
            text: `Target CPA $48`,
            align: 'left',
            x: 10,
            style: {
              color: '#C4C4C4',
              fontSize: '14px'
            }
          }
        }
      ],
    },
    series: [
      {
        type: 'candlestick',
        name: 'CPA',
        data: candleStickData,
        color: '#B2B9CF',
        upColor: '#43A047',
        lineColor: 'transparent',
        upLineColor: 'transparent',
        lineWidth: 0,
        whiskerLength: 0,
        tooltip: {
          pointFormat: '<span style="color:{point.color}">●</span> <b>{series.name}</b><br/>' +
            'Open: {point.open}<br/>' +
            'Close: {point.close}<br/>'
        }
      },
    ],
    rangeSelector: {
      enabled: false,
    },
    navigator: {
      enabled: false,
    },
    scrollbar: {
      enabled: false,
    },
    credits: {
      enabled: false,
    },
    plotOptions: {
      candlestick: {
        lineWidth: 0,
        whiskerLength: 0,
        lineColor: 'transparent',
        upLineColor: 'transparent',
      },
      series: {
        clip: true,
        states: {
          inactive: {
            opacity: 1,
          },
          hover: {
            enabled: true,
            halo: {
              size: 0,
            },
          },
        },
      },
    },
  };
};
