import React from 'react';
import { renderToStaticMarkup } from "react-dom/server";
import ChartTooltip from '../../../components/common/ChartTooltip';
import { formatNumberThousandSeparatedWithoutCurrency, getChartHeight } from "../../../utils/helpers";
import { formatDateForWidget, formatDateWithTimeFilter, parseDateToCurrentTimezone, parseMinutesForLabel, parseSeconds, parseSecondsForLabel } from "../../../utils/dateHelpers";

const LabelText = ({ children }) => (
  <p style={{ color: '#718096', fontSize: '0.8rem', fontWeight: 400 }}>
    {children}
  </p>
);

export const getBarChartData = ({ data, config, selectedMetric }) => {
   // Group data by channel and aggregate based on parseType
   const groupedData = data.reduce((acc, item) => {
    const channel = item?.[config.channelKey];
    const metricValue = item?.[selectedMetric?.key] || 0;
    const weightValue = selectedMetric?.weightKey ? (item?.[selectedMetric.weightKey] || 0) : 1;
    
    if (!acc[channel]) {
      acc[channel] = { sum: 0, count: 0, weightedSum: 0, totalWeight: 0 };
    }
    acc[channel].sum += metricValue;
    acc[channel].count += 1;
    acc[channel].weightedSum += metricValue * weightValue;
    acc[channel].totalWeight += weightValue;
    return acc;
   }, {});
   
   // Convert to array and calculate value based on parseType
   return Object.entries(groupedData)
    .map(([channel, { sum, count, weightedSum, totalWeight }]) => {
      let value;
      if (selectedMetric?.parseType === "weightedAverage" && selectedMetric?.weightKey) {
        // Weighted average: sum(value * weight) / sum(weight)
        value = totalWeight > 0 ? parseFloat((weightedSum / totalWeight).toFixed(2)) : 0;
      } else if (selectedMetric?.parseType === "average") {
        // Simple average
        value = count > 0 ? parseFloat((sum / count).toFixed(2)) : 0;
      } else {
        // Sum (default)
        value = sum;
      }
      return {
        name: channel,
        value,
        label: selectedMetric?.label,
      };
    })
    .sort((a, b) => b.value - a.value);
}

export const getLineChartData = ({ data, config, selectedMetric }) => {
  // Group data by channel
  const groupedByChannel = data.reduce((acc, item) => {
    const channel = item?.[config.channelKey];
    const metricValue = item?.[selectedMetric?.key] || 0;
    const date = item?.[config.dateKey];
    
    if (!acc[channel]) {
      acc[channel] = [];
    }
    acc[channel].push({
      date: date,
      value: metricValue
    });
    return acc;
  }, {});

  // Transform to series format and sort data points by date
  return Object.entries(groupedByChannel).map(([channel, dataPoints]) => ({
    name: channel,
    data: dataPoints
      .sort((a, b) => Date.parse(a.date) - Date.parse(b.date)) // Sort by date ascending
      .map(point => ({
        x: Date.parse(point.date),
        y: point.value
      }))
  }));
}

export const constructBarChartOptions = ({ data, config, uiConfig, selectedMetric }) => {
   if (!config || !data?.length) return null;

  const categories = data.map(item => item?.name.charAt(0).toUpperCase() + item?.name.slice(1));
  const label = data?.[0]?.label || "";
  const yAxisType = selectedMetric?.type || "number";

  return {
    chart: {
      type: "column",
      height: getChartHeight(uiConfig?.width, config, 200, 220, 270),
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
        style: {
          color: '#718096',
          fontSize: '12px',
        },
      },
      lineWidth: 0,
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
          if (yAxisType === "time") return parseSecondsForLabel(this.value);
          if (yAxisType === "timeInMinutes") return parseMinutesForLabel(this.value);
          if (yAxisType === "percentage") return `${this.value}%`
          return formatNumberThousandSeparatedWithoutCurrency(this.value, "compact", 0 , 2);
        },
      },
    },
    tooltip: {
      useHTML: true,
      backgroundColor: "rgba(31, 31, 31, 0.9)",
      formatter: function () {
        const value = (() => {
          if (yAxisType === "time") return parseSeconds(this.y);
          if (yAxisType === "timeInMinutes") return parseMinutesForLabel(this.y);
          if (yAxisType === "percentage") {
            return `${Number(this.y).toFixed(2)}%`;
          }
          return formatNumberThousandSeparatedWithoutCurrency(this.y);
        })();
        
        return renderToStaticMarkup(
          <ChartTooltip
            title={this.x}
            label={label}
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

export const constructLineChartOptions = ({ data, config , uiConfig, selectedMetric, selectedDayFilter, filters }) => {
   if (!data?.length || !config) return null;

  const yAxisType = selectedMetric?.type || "number";
  const timeFilter = {
    display: selectedDayFilter?.label || "Daily",
    key: selectedDayFilter?.key || "day",
  }
  const weekStartDay = parseInt(filters?.weekStartDay || 1);
  // Transform data to series format with colors
  const series = data.map((item) => ({
    name: item.name.charAt(0).toUpperCase() + item.name.slice(1),
    data: item.data,
    color: config.channelColors?.[item.name] || '#6E78D9',
    marker: {
      fillColor: config.channelColors?.[item.name] || '#6E78D9',
      lineWidth: 0,
      lineColor: config.channelColors?.[item.name] || '#6E78D9',
      symbol: 'circle',
      radius: 2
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
          if (yAxisType === "time") return parseSecondsForLabel(this.value);
          if (yAxisType === "timeInMinutes") return parseMinutesForLabel(this.value);
          if (yAxisType === "percentage") return `${this.value}%`;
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
        useHTML: timeFilter?.display === "Weekly",
        formatter: function () {
          if (timeFilter?.display === "Daily") {
            const d = parseDateToCurrentTimezone(this.value, "T");
            const day = d.getUTCDate();
            const month = d.toLocaleDateString("en-US", {
              month: "short",
              timeZone: "UTC",
            });
            return `${day} ${month}`;
          }
          return formatDateWithTimeFilter({ value: this.value, timeFilter, returnType: "html", weekStartDay });
        },
      },
    },
    tooltip: {
      useHTML: true,
      backgroundColor: "rgba(31, 31, 31, 0.9)",
      shared: true,
      formatter: function () {
        const formattedDate = formatDateWithTimeFilter({ value: this.x, timeFilter, weekStartDay });

        const multiSeriesList = this.points.map(point => {
          let value;
          if (yAxisType === "time") {
            value = parseSeconds(point.y);
          } else if (yAxisType === "timeInMinutes") {
            value = parseMinutesForLabel(point.y);
          } else if (yAxisType === "percentage") {
            value = `${Number(point.y).toFixed(2)}%`;
          } else {
            value = formatNumberThousandSeparatedWithoutCurrency(point.y, "standard", 0, 2);
          }
          
          return {
            label: point.series.name,
            value: value,
            color: point.color
          };
        });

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