import React from 'react';
import { renderToStaticMarkup } from "react-dom/server";
import ChartTooltip from '../../../components/common/ChartTooltip';
import { formatNumberThousandSeparatedWithoutCurrency, getChartHeight } from "../../../utils/helpers";
import { formatDateForWidget, parseDateToCurrentTimezone } from "../../../utils/dateHelpers";
import { InnerText, SubInnerText } from './styles';


export const getLegends = ({ data, config }) => {
   if (!data?.length || !config) return [];

   const colors = config.colors || ["#F4A582", "#92C47D"];
   const value1Key = config?.value1Key || "";
   const value2Key = config?.value2Key || "";
   
   const value1DataSum = data.reduce((acc, item) => acc + (item[value1Key] || 0), 0);
   const value2DataSum = data.reduce((acc, item) => acc + (item[value2Key] || 0), 0);
   const totalDataSum = value1DataSum + value2DataSum;

   const value1DataPercentage = totalDataSum > 0 ? (value1DataSum / totalDataSum * 100).toFixed(1) : 0;
   const value2DataPercentage = totalDataSum > 0 ? (value2DataSum / totalDataSum * 100).toFixed(1) : 0;

   return [
     {
       color: colors[0],
       label: "Questions covered by the knowledge base",
       value: value1DataSum,
       percentage: value1DataPercentage,
     },
     {
       color: colors[1],
       label: "Questions not covered by the knowledge base",
       value: value2DataSum,
       percentage: value2DataPercentage,
     }
   ];
}

export const constructPieChartOptions = ({ data, config, totalQuestions, uiConfig }) => {
  if (!data?.length || !config) return null;

  const colors = config.colors || ["#F4A582", "#92C47D"];
  const value1Key = config?.value1Key || "";
  const value2Key = config?.value2Key || "";
  
  const value1DataSum = data.reduce((acc, item) => acc + item[value1Key], 0);
  const value2DataSum = data.reduce((acc, item) => acc + item[value2Key], 0);
  const totalDataSum = value1DataSum + value2DataSum;

  const value1DataPercentage = totalDataSum > 0 ? (value1DataSum / totalDataSum * 100) : 0;
  const value2DataPercentage = totalDataSum > 0 ? (value2DataSum / totalDataSum * 100) : 0;

  const series = [
    {
      name: "Questions",
      colorByPoint: true,
      data: [
        {
          name: "Questions covered",
          y: value1DataSum,
          percentage: value1DataPercentage,
          color: colors[0],
        },
        {
          name: "Questions uncovered",
          y: value2DataSum,
          percentage: value2DataPercentage,
          color: colors[1],
        },
      ],
    },
  ];

  return {
    chart: {
      type: "pie",
      height: getChartHeight(uiConfig?.width, config, 120, 180, 160),
      width: 200,
      spacing: [0, 40, 0, 0],
    },
    title: {
      text: null,
    },
    subtitle: {
      useHTML: true,
      text: renderToStaticMarkup(
        <InnerText>
          {formatNumberThousandSeparatedWithoutCurrency(totalDataSum)}
          <SubInnerText>{config.totalLabel || "Total questions"}</SubInnerText>
        </InnerText>
      ),
      floating: true,
      verticalAlign: "middle",
      y: 10,
    },
    credits: {
      enabled: false,
    },
    labels: {
      enabled: false,
    },
    tooltip: {
      useHTML: true,
      backgroundColor: "rgba(31, 31, 31, 0.9)",
      outside: true,
      style: {
        zIndex: 1000,
      },
      formatter: function () {
        const percentage = this.point.percentage.toFixed(1);
        return renderToStaticMarkup(
          <ChartTooltip
            title={this.key}
            label={`${formatNumberThousandSeparatedWithoutCurrency(this.y)} (${percentage}%)`}
          />
        );
      },
    },
    plotOptions: {
      pie: {
        dataLabels: {
          enabled: false,
        },
        size: "100%",
        innerSize: config.innerSize || "70%",
        borderWidth: 0,
      },
      series: {
        states: {
          hover: {
            enabled: true,
            brightness: 0.1,
          },
        },
      },
    },
    legend: {
      enabled: true,
      layout: 'vertical',
      align: 'right',
      verticalAlign: 'middle',
      itemMarginTop: 10,
      itemMarginBottom: 10,
      symbolRadius: 0,
      symbolHeight: 12,
      symbolWidth: 12,
      itemStyle: {
        color: '#2C3E50',
        fontSize: '14px',
        fontWeight: 'normal',
      },
      labelFormatter: function () {
        const percentage = this.percentage.toFixed(1);
        return `<span style="font-weight: 600; font-size: 16px;">${formatNumberThousandSeparatedWithoutCurrency(this.y)}(${percentage}%)</span><br/><span style="color: #718096;">${this.name}</span>`;
      },
    },
    series,
  };
};

export const constructLineChartOptions = ({ data, config, uiConfig }) => {
  if (!data?.length || !config) return null;

  return {
    chart: {
      type: 'line',
      height: config?.chartHeight || 180,
      spacing: [20, 0, 0, 0],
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
        style: {
          color: '#718096',
          fontSize: '12px',
        },
      },
      min: config?.yAxisMin || 0,
      max: config?.yAxisMax || null,
      lineWidth: 0,
      gridLineColor: 'rgba(0, 0, 0, 0.05)',
      labels: {
        style: {
          color: '#718096',
          fontSize: '12px',
        },
        formatter: function () {
          if (config?.yAxisType === "percentage") return `${this.value*100}%`;
          return this.value + (config?.yAxisSuffix || '');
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
          const d = parseDateToCurrentTimezone(this.value, "T");
          const day = d.getUTCDate();
          const month = d.toLocaleDateString("en-US", {
            month: "short",
            timeZone: "UTC",
          });
          return `${day} ${month}`;
        },
      },
    },
    tooltip: {
      useHTML: true,
      backgroundColor: "rgba(31, 31, 31, 0.9)",
      formatter: function () {
        const d = parseDateToCurrentTimezone(this.x, "T");
        const day = d.getUTCDate();
        const month = d.toLocaleDateString("en-US", {
          month: "short",
          timeZone: "UTC",
        });
        const year = d.getUTCFullYear();
        const formattedDate = `${day} ${month}, ${year}`;
        const value = config?.yAxisType === "percentage" ? `${(this.y*100).toFixed(2)}%` : this.y.toFixed(1) + (config?.yAxisSuffix || '');

        return renderToStaticMarkup(
          <ChartTooltip
            title={formattedDate}
            label="Questions uncovered"
            value={value}
          />
        );
      },
    },
    legend: {
      enabled: false,
    },
    plotOptions: {
      line: {
        marker: {
          enabled: false,
          states: {
            hover: {
              enabled: true,
              radius: 4,
            },
          },
        },
        lineWidth: config?.strokeWidth || 2,
      },
      series: {
        label: {
          enabled: false,
        },
      },
    },
    series: [
      {
        name: config?.title || "Questions uncovered",
        data: data.map((item) => ({
          x: Date.parse(item[config.xAxisKey]),
          y: item[config.yAxisKey],
        })),
        color: config?.color || '#6E78D9',
      },
    ],
  };
};

