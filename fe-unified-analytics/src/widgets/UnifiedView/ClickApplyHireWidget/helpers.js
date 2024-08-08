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
  const series = labelsArr.map(label => {
    return data.find(item => item?.[config.labelTargetKey]?.[config.labelValueKey].toLocaleLowerCase() === label)
  })
  return series.map((item, index) => {
    const data = config?.dataMap?.map(mapItem => {
      return item?.[mapItem.dataTargetKey]?.[mapItem.dataValueKey]
    })
    return {
      name: item?.[config.labelTargetKey]?.[config.labelValueKey],
      data,
      color: config?.colors[index]
    }
  })
}

export const constructChart = (data, config, labels, uiConfig) => {
  const chartData = parseChartData(data, config, labels)

  return {
    chart: {
      type: 'column',
      height: getChartHeight(uiConfig?.width, config, 200, 280, 280),
    },
    credits: {
      enabled: false
    },
    title: {
      text: '',
    },
    subtitle: {
      enabled: false
    },
    xAxis: {
      type: "category",
      categories: config?.dataMap.map(item => item.name),
    },
    yAxis: {
      min: 0,
      title: {
        enabled: false
      }
    },
    legend: {
      enabled: false
    },
    tooltip: {
      useHTML: true,
      backgroundColor: "rgba(31, 31, 31, 0.9)",
      formatter: function () {
        const name = this.series.name
        const value = formatNumberThousandSeparatedWithoutCurrency(this.y)
        const xAxisLabel = this.x

        return renderToStaticMarkup(
          <ChartTooltip
            title={xAxisLabel}
            label={name}
            value={value}
          />
        );
      },
    },
    plotOptions: {
      series: {
        lineWidth: 2,
        borderRadiusTopLeft: "5px",
        borderRadiusTopRight: "5px",
        states: {
          inactive: {
            opacity: 1,
          },
        },
      },
      column: {
        maxPointWidth: 16,
        pointPadding: 0.2,
        groupPadding: 0.4,
      }
    },
    series: chartData
  }
}