import React from 'react';
import { renderToStaticMarkup } from "react-dom/server";

import { formatNumberThousandSeparated, formatNumberThousandSeparatedWithoutCurrency, getChartHeight, getCurrencyKey } from "../../../../utils/helpers";

import ChartTooltip from '../../../../components/common/ChartTooltip';

import { CHART_TYPES } from '../helpers';

export const LABELS = ["Current month", "Previous month"]

export const getLegends = (config) => {
  if (!LABELS?.length || !config) return []

  return LABELS.map((item, index) => ({
    name: item,
    color: config?.colors[index]
  }))
}

const getCurrentData = (data, config) => {
  if (!data?.length || !config) return []
  return data
    .filter(item => item?.[config.prevCurrentTargetKey]?.[config.prevCurrentValueKey] === "CURRENT")
    .map(item => item?.[config.yAxisTargetKey]?.[config.yAxisValueKey])
}

const getPreviousData = (data, config) => {
  if (!data?.length || !config) return []
  return data
    .filter(item => item?.[config.prevCurrentTargetKey]?.[config.prevCurrentValueKey] === "PREVIOUS")
    .map(item => item?.[config.yAxisTargetKey]?.[config.yAxisValueKey])
}

const parseChartData = (data, config) => {
  if (!data?.length || !config) return []

  const currentData = getCurrentData(data, config)
  const previousData = getPreviousData(data, config)

  return [
    {
      name: LABELS[0],
      color: config.colors[0],
      data: currentData
    },
    {
      name: LABELS[1],
      color: config.colors[1],
      data: previousData
    },
  ]
}

export const constructChart = ({ data, config, uiConfig, type }) => {
  if (!data?.length || !config) return null
  const chartData = parseChartData(data, config)
  const currency = getCurrencyKey(data)

  const currentData = data.filter(item => item?.[config.prevCurrentTargetKey]?.[config.prevCurrentValueKey] === "CURRENT")
  const previousData = data.filter(item => item?.[config.prevCurrentTargetKey]?.[config.prevCurrentValueKey] === "PREVIOUS")
  const categories = (currentData?.length > previousData?.length ? currentData : previousData)?.map(item => item?.[config.xAxisTargetKey]?.[config.xAxisValueKey])

  if (type === CHART_TYPES[0]) {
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
        categories,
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
          const name = config?.title
          const value = config.yAxisValueType === "currency" ? formatNumberThousandSeparated(this.y, currency) : formatNumberThousandSeparatedWithoutCurrency(this.y)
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
          maxPointWidth: 32,
          pointPadding: 0.2,
          groupPadding: 0.3,
        }
      },
      series: chartData
    }
  }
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
      categories,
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