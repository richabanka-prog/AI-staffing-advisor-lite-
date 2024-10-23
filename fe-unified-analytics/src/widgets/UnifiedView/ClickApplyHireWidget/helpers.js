import React from 'react';
import { renderToStaticMarkup } from "react-dom/server";

import { formatNumberThousandSeparatedWithoutCurrency, getChartHeight } from "../../../utils/helpers";

import ChartTooltip from '../../../components/common/ChartTooltip';

export const getLegends = (labels, config) => {
  if (!labels?.length || !config) return []

  return labels.map((item, index) => ({
    name: item,
    color: config?.colors[index]
  }))
}

const parseChartData = (data, config, labels) => {
  if (!data?.length || !config || !labels?.length) return []

  const labelsArr = labels.map(label => label.toLocaleLowerCase())
  const seriesData = labelsArr.map(label => {
    return data.find(item => item?.[config.labelTargetKey]?.[config.labelValueKey].toLocaleLowerCase() === label)
  })

  const series = seriesData.map((item, index) => ({
    name: item?.[config.labelTargetKey]?.[config.labelValueKey],
    type: index === 0 ? "column" : "spline",
    color: config?.colors[index],
    yAxis: index,
    marker: {
      enabled: !!data && data.length === 1,
    },
    data: config?.dataMap?.map(mapItem => {
      return item?.[mapItem.dataTargetKey]?.[mapItem.dataValueKey]
    }),
  }))
  return series
}

export const constructChart = (data, config, labels, uiConfig) => {
  const chartData = parseChartData(data, config, labels)

  return {
    chart: {
      type: 'column',
      height: getChartHeight(uiConfig?.width, config, 200, 280, 280),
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
        const title = this.key;
        const dataSet1 = data.find(item => item[config.labelTargetKey][config.labelValueKey] === labels[0])
        const dataSet2 = data.find(item => item[config.labelTargetKey][config.labelValueKey] === labels[1])
        const dataMap = config.dataMap.find(item => item.name === title)
        const value1 = dataSet1[dataMap.dataTargetKey][dataMap.dataValueKey]
        const value2 = dataSet2[dataMap.dataTargetKey][dataMap.dataValueKey]

        const multiSeriesList = [
          {
            label: labels[0],
            value: formatNumberThousandSeparatedWithoutCurrency(value1),
          },
          {
            label: labels[1],
            value: formatNumberThousandSeparatedWithoutCurrency(value2),
          },
        ];

        return renderToStaticMarkup(
          <ChartTooltip
            title={title}
            multiSeriesList={multiSeriesList}
          />
        );
      },
    },
    xAxis: [
      {
        type: "category",
        categories: config?.dataMap.map(item => item.name),
        tickLength: 0.8,
        lineColor: '#929AAF',
        lineWidth: 2
      },
    ],
    yAxis: [
      {
        min: 0,
        title: {
          text: labels[0],
        },
        labels: {
          style: {
            color: "#777777",
          },
        },
      },
      {
        min: 0,
        title: {
          text: labels[1],
        },
        labels: {
          style: {
            color: "#777777",
          },
        },
        opposite: true,
      },
    ],
    legend: {
      enabled: false,
    },
    series: chartData,
    plotOptions: {
      series: {
        lineWidth: 1,
        borderRadiusTopLeft: "3px",
        borderRadiusTopRight: "3px",
        states: {
          inactive: {
            opacity: 1,
          },
        },
      },
      column: {
        pointWidth: 15,
      },
    },
  };
}
