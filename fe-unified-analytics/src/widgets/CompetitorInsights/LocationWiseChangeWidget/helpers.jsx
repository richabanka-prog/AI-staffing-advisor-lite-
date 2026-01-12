import React from 'react';
import { renderToStaticMarkup } from "react-dom/server";

import { LabelText } from './styles';

import Tooltip from './Tooltip';

import { formatNumberThousandSeparatedWithoutCurrency } from '../../../utils/helpers';
import { CHART_X_AXIS_LABEL_STYLES } from '../../../constants/AppConstants';

const POSITIVE_COLOR = "#525DC2"
const NEGATIVE_COLOR = "#82B2F9"

const isDataEmpty = (data, config) => {
  if (!data?.length || !config) return true
  return data.every(item => {
    const y = config.yAxisType === "percentage" ?
      (item?.[config.yAxisKey] || 0) * 100 :
      item?.[config.yAxisKey] || 0
    return y === 0
  })
}

export const parseOptions = (optionsStr, config) => {
  const defaultOpt = config.defaultOption
  try {
    const optArr = JSON.parse(optionsStr)
    if (!optArr || !optArr?.length === 0) return [defaultOpt]
    return [
      defaultOpt,
      ...optArr
        .filter(item => !!Object.values(item)[0])
        .map(item => ({
          display: Object.values(item)[0],
          key: Object.values(item)[0]
        }))
    ]
  } catch (e) {
    return [defaultOpt]
  }
}

export const constructChartOptions = (data, config) => {
  if (!config || !data?.length) return null
  if (isDataEmpty(data, config)) return null

  const isScrollable = data?.length > 10

  const {
    xAxisKey,
    yAxisKey,
    tooltipKey,
  } = config

  return {
    chart: {
      type: "bar",
      height: config?.chartHeight || 300,
      ...(isScrollable && {
        scrollablePlotArea: {
          minHeight: 1000,
          opacity: 1
        },
      }),
      events: {
        load: function () {
          const interval = this.yAxis[0].tickInterval
          const currentMax = this.yAxis[0].max
          const currentMin = this.yAxis[0].min
          const newMax = currentMax + interval
          const newMin = currentMin - interval
          this.yAxis[0].update({
            max: newMax,
            min: newMin
          })
        }
      }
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
    yAxis: {
      title: {
        enabled: false,
      },
      zIndex: 1,
      gridLineWidth: 1,
      opposite: true,
      lineWidth: 1,
      lineColor: "rgba(0, 0, 0, 0.12)",
      labels: {
        style: CHART_X_AXIS_LABEL_STYLES,
      },
    },
    xAxis: {
      title: {
        enabled: false,
      },
      type: "category",
      categories: data.map(item => item[xAxisKey]),
      gridLineWidth: 0,
      lineColor: "rgba(0, 0, 0, 0.12)",
      lineWidth: 1,
      labels: {
        style: CHART_X_AXIS_LABEL_STYLES,
      },
      tickLength: 0,
    },
    tooltip: {
      useHTML: true,
      backgroundColor: "rgba(31, 31, 31, 0.9)",
      shared: true,
      formatter: function () {
        const entry = data?.find(item => item[xAxisKey] === this.x)
        const parsed = JSON.parse(entry?.[tooltipKey] || "{}")
        const items = Object.entries(parsed).map(([label, value]) => ({ label, value }))
        return renderToStaticMarkup(
          <Tooltip title={this.x} items={items} />
        );
      },
    },
    plotOptions: {
      bar: {
        dataLabels: {
          enabled: !!config.showDataLabels,
          useHTML: true,
          formatter: function () {
            const value = `${this.y > 0 ? "+" : ""}${formatNumberThousandSeparatedWithoutCurrency(this.y)}%`
            return renderToStaticMarkup(
              <LabelText value={this.y}>{this.y === 0 ? "No change" : value}</LabelText>
            );
          },
        },
        borderRadius: '6px',
        pointWidth: 18,
        pointPadding: 1
      },
      series: {
        // groupPadding: 0,
        // pointWidth: 25,
        // pointPadding: 0.9
      }
    },
    series: [
      {
        name: config.title,
        data: data.map((item) => {
          const x = item[xAxisKey]
          const y = config.yAxisType === "percentage" ?
            (item?.[yAxisKey] || 0) * 100 :
            item?.[yAxisKey] || 0
          return {
            name: x,
            y,
            color: y > 0 ? POSITIVE_COLOR : NEGATIVE_COLOR,
          }
        })
      },
    ],
  };
}
