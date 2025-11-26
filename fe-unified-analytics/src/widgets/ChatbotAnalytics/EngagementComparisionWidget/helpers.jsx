import React from 'react';
import { renderToStaticMarkup } from "react-dom/server";
import ChartTooltip from '../../../components/common/ChartTooltip';
import { formatNumberThousandSeparatedWithoutCurrency, getChartHeight } from "../../../utils/helpers";
import { formatDateForWidget } from "../../../utils/dateHelpers";

const LabelText = ({ children }) => (
  <p style={{ color: '#718096', fontSize: '0.8rem', fontWeight: 400 }}>
    {children}
  </p>
);

const parseSeconds = (secondsValue) => {
  const date = new Date(secondsValue * 1000);
  const [hours, mins, seconds] = date.toISOString().slice(11, 19).split(":");
  return `${hours !== "00" ? hours + "h " : ""}${mins}m  ${seconds}s`
}

const parseSecondsForLabel = (secondsValue) => {
  if (secondsValue <= 60) return `${parseInt(secondsValue)}s`
  return parseSeconds(secondsValue)
}

export const getBarChartData = ({ data, config, selectedMetric }) => {
   const filteredData = data.filter(item => item?.[config.metricKey] === selectedMetric?.key);
   const groupedData = filteredData.reduce((acc, item) => {
    acc[item?.[config.channelKey]] = (acc[item?.[config.channelKey]] || 0) + item?.[config.valueKey];
    return acc;
   }, {});
   return Object.entries(groupedData).map(([channel, value]) => ({
    name: channel,
    value: value,
    label: selectedMetric?.label,
   }));
}

export const getLineChartData = ({ data, config, selectedMetric }) => {
  const filteredData = data.filter(item => item?.[config.metricKey] === selectedMetric?.key);
  
  // Group data by channel
  const groupedByChannel = filteredData.reduce((acc, item) => {
    const channel = item?.[config.channelKey];
    if (!acc[channel]) {
      acc[channel] = [];
    }
    acc[channel].push({
      date: item?.[config.dateKey],
      value: item?.[config.valueKey]
    });
    return acc;
  }, {});

  // Transform to series format
  return Object.entries(groupedByChannel).map(([channel, dataPoints]) => ({
    name: channel,
    data: dataPoints.map(point => ({
      x: Date.parse(point.date),
      y: point.value
    }))
  }));
}

export const constructBarChartOptions = ({ data, config, uiConfig }) => {
   if (!config || !data?.length) return null;

  const categories = data.map(item => item?.name);
  const label = data?.[0]?.label || "";

  return {
    chart: {
      type: "column",
      height: getChartHeight(uiConfig?.width, config, 200, 220, 250),
      spacing: [40, 40, 0, 0],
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
    xAxis: {
      title: {
        enabled: false,
      },
      type: "category",
      categories,
      gridLineWidth: 0,
      lineWidth: 1,
      lineColor: "#CBD5E0",
      labels: {
        style: {
          color: '#718096',
          fontSize: '12px',
        },
      },
    },
    yAxis: {
      title: {
        enabled: true,
        text: label,
      },
      lineWidth: 1,
      lineColor: "#CBD5E0",
      min: 0,
      labels: {
        style: {
          textOverflow: 'none',
          whiteSpace: 'nowrap',
          color: '#718096',
          fontSize: '12px',
        },
        formatter: function () {
          if (config.yAxisType === "time") return parseSecondsForLabel(this.value);
          if (config.yAxisType === "percentage") return `${this.value}%`
          return formatNumberThousandSeparatedWithoutCurrency(this.value, "compact", 0 , 2);
        },
      },
    },
    tooltip: {
      useHTML: true,
      backgroundColor: "rgba(31, 31, 31, 0.9)",
      formatter: function () {
        const value = (() => {
          if (config.yAxisType === "time") return parseSeconds(this.y);
          if (config.yAxisType === "percentage") {
            return `${Number(this.y).toFixed(2)}%`;
          }
          return formatNumberThousandSeparatedWithoutCurrency(this.y);
        })();
        
        return renderToStaticMarkup(
          <ChartTooltip
            title={this.x}
            label={config.yAxisLabel || ""}
            value={value}
          />
        );
      },
    },
    plotOptions: {
      column: {
        dataLabels: {
          enabled: !!config.showDataLabels,
          useHTML: true,
          formatter: function () {
            return renderToStaticMarkup(
              <LabelText>{this.name}</LabelText>
            );
          },
        },
        borderRadius: 3,
        pointPadding: 0.2,
        groupPadding: 0.1,
      },
      series: {
        pointWidth: 25,
      }
    },
    series: [
      {
        name: config.title,
        data: data.map((item, index) => ({
          name: item.name,
          y: item.value,
          color: '#6E78D9'
        }))
      },
    ],
  };
}

export const constructLineChartOptions = ({ data, config , uiConfig}) => {
   if (!data?.length || !config) return null;

  // Transform data to series format with colors
  const series = data.map((item) => ({
    name: item.name,
    data: item.data,
    color: config.channelColors?.[item.name] || '#6E78D9',
    marker: {
      fillColor: 'transparent',
      lineWidth: 2,
      lineColor: config.channelColors?.[item.name] || '#6E78D9',
      symbol: 'circle'
    }
  }));

  return {
    chart: {
      height: getChartHeight(uiConfig?.width, config, 200, 220, 280),
      spacing: [40, 0, 0, 40],
    },
    credits: {
      enabled: false,
    },
    title: {
      text: "",
    },
    yAxis: {
      title: {
        text: config?.yAxisLabel || "",
      },
      min: 0,
      lineWidth: 0,
      lineColor: "rgba(0, 0, 0, 0.12)",
      labels: {
        style: {
          color: '#718096',
          fontSize: '12px',
        },
        formatter: function () {
          return formatNumberThousandSeparatedWithoutCurrency(this.value, "compact", 0, 2);
        },
      },
    },
    xAxis: {
      type: "datetime",
      title: {
        text: config?.xAxisLabel || "",
      },
      lineColor: "rgba(0, 0, 0, 0.12)",
      lineWidth: 1,
      tickLength: 0,
      labels: {
        style: {
          color: '#718096',
          fontSize: '12px',
        },
        formatter: function () {
          const d = new Date(this.value);
          const day = d.getUTCDate();
          return `${day}`;
        },
      },
    },
    tooltip: {
      useHTML: true,
      backgroundColor: "rgba(31, 31, 31, 0.9)",
      shared: true,
      formatter: function () {
        const d = new Date(this.x);
        const formattedDate = `${d.getUTCDate()} ${d.toLocaleDateString("en-US", {
          month: "short",
          timeZone: "UTC",
        })}`;

        const multiSeriesList = this.points.map(point => ({
          label: point.series.name,
          value: formatNumberThousandSeparatedWithoutCurrency(point.y, "compact", 0, 2),
          color: point.color
        }));

        return renderToStaticMarkup(
          <ChartTooltip
            title={formattedDate}
            multiSeriesList={multiSeriesList}
          />
        );
      },
    },
    legend: {
      enabled: true,
      layout: 'horizontal',
      align: 'center',
      verticalAlign: 'bottom',
      borderWidth: 0,
      itemStyle: {
        color: '#718096',
        fontSize: '12px',
        fontWeight: 'normal'
      },
      symbolRadius: 50,
      symbolHeight: 8,
      symbolWidth: 8,
    },

    plotOptions: {
      line: {
        marker: {
          enabled: false,
        },
        lineWidth: config?.strokeWidth || 2,
      },
      series: {
        label: {
          enabled: false,
        },
      },
    },

    series: series,
  };
}