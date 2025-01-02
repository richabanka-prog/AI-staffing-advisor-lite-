import React from 'react';
import { renderToStaticMarkup } from "react-dom/server";

import { formatNumberThousandSeparatedWithoutCurrency, getChartHeight } from "../../../../utils/helpers";

import ChartTooltip from '../../../../components/common/ChartTooltip';

export const LABELS = ["Current month", "Previous month"]

export const getLegends = (config) => {
  if (!LABELS?.length || !config) return []

  return LABELS.map((item, index) => ({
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

export const constructChart = ({ data, config, uiConfig }) => {
  const chartData = parseChartData(data, config)

  return {
    chart: {
      height: getChartHeight(uiConfig?.width, config, 200, 280, 250),
    },
    title: {
      text: '',
    },
    subtitle: {
      enabled: false
    },
    credits: {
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
    yAxis: {
      title: {
        enabled: false
      },
    },
    xAxis: {
      title: {
        enabled: false
      },
      type: "category",
      categories: data.map(item => item?.[config.xAxisTargetKey]?.[config.xAxisValueKey]),
      tickLength: 0,
    },
    legend: {
      enabled: false
    },
    plotOptions: {
      line: {
        marker: {
          enabled: false,
        },
      },
      series: {
        label: {
          enabled: false,
        },
      },
    },
    series: chartData
  }
}