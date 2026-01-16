import React from 'react';
import { renderToStaticMarkup } from "react-dom/server";
import ChartTooltip from '../../../components/common/ChartTooltip';
import { formatNumberThousandSeparatedWithoutCurrency, getChartHeight } from "../../../utils/helpers";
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
      height: getChartHeight(uiConfig?.width, config, 120, 180, 180),
      width: config?.width || 180,
      spacing: [10, 0 , 0 ,0]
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

