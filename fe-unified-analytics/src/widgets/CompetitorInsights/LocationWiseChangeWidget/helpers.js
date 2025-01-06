import React from 'react';
import { renderToStaticMarkup } from "react-dom/server";

import { LabelText } from './styles';

import Tooltip from "./Tooltip"

import { getChartHeight } from '../../../utils/helpers';

const POSITIVE_COLOR = "#525DC2"
const NEGATIVE_COLOR = "#82B2F9"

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

export const constructChartOptions = (data, config, uiConfig) => {
  if (!config || !data?.length) return null

  const {
    xAxisTargetKey,
    xAxisValueKey,
    yAxisTargetKey,
    yAxisValueKey,
    xAxisKeyType
  } = config

  return {
    chart: {
      type: "bar",
      height: getChartHeight(uiConfig?.width, config, 200, 220, 250),
      scrollablePlotArea: {
        minHeight: 1000,
      },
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
      gridLineWidth: 1,
      // opposite: true,
      labels: {
        // enabled: false,
        zIndex: 2
      }
      // min: 0,
    },
    xAxis: {
      title: {
        enabled: false,
      },
      type: "category",
      categories: data.map(item => item[xAxisTargetKey]?.[xAxisValueKey]),
      gridLineWidth: 0,
      lineWidth: 0,
      tickLength: 0
    },
    tooltip: {
      useHTML: true,
      backgroundColor: "#FFFFFF",
      formatter: function () {
        const entry = data?.find(item => item[xAxisTargetKey]?.[xAxisValueKey] === this.x)
        const parsed = JSON.parse(entry?.[config.tooltipTargetKey]?.[config.tooltipValueKey] || "{}")
        const items = Object.entries(parsed).map(([label, value]) => ({ label, value }))
        return renderToStaticMarkup(
          <Tooltip
            title={this.x}
            items={items}
          />
        );
      },
    },
    plotOptions: {
      bar: {
        dataLabels: {
          enabled: !!config.showDataLabels,
          useHTML: true,
          formatter: function () {
            return renderToStaticMarkup(
              <LabelText>{this.name}</LabelText>
            );
          },
        },
        borderRadius: '3px',
        pointWidth: 20,
        pointPadding: 0.6
      },
      series: {
        groupPadding: 0,
        pointWidth: 25,
        pointPadding: 0.5
      }
    },
    series: [
      {
        name: config.title,
        data: data.slice(0, 50).map((item, index) => {
          const x = xAxisKeyType === "date" ? Date.parse(item[xAxisTargetKey]?.[xAxisValueKey]) : item[xAxisTargetKey]?.[xAxisValueKey]
          const y = config.yAxisType === "percentage" ?
            (item?.[yAxisTargetKey]?.[yAxisValueKey] || 0) * 100 :
            item?.[yAxisTargetKey]?.[yAxisValueKey] || 0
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
