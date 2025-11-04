import React from 'react';
import { renderToStaticMarkup } from "react-dom/server";

import { LabelText } from './styles';

import ChartTooltip from '../../../components/common/ChartTooltip';

import { formatNumberThousandSeparatedWithoutCurrency, getChartHeight } from '../../../utils/helpers';

const getCategories = (data, config) => {
  const uniqueData = [...new Set(data.map(item => item?.[config.xAxisTargetKey]?.[config.xAxisValueKey]))]
  if (!config?.showEntryForEmptyValues) return uniqueData
  const sorted = [...data].sort((a, b) => b?.[config.yAxisTargetKey]?.[config.yAxisValueKey] - a?.[config.yAxisTargetKey]?.[config.yAxisValueKey])
  return [...new Set(sorted.map(item => item?.[config.xAxisTargetKey]?.[config.xAxisValueKey]))]
}

const parseSeconds = (secondsValue) => {
  const date = new Date(secondsValue * 1000);
  const [hours, mins, seconds] = date.toISOString().slice(11, 19).split(":");
  return `${hours !== "00" ? hours + "h " : ""}${mins}m  ${seconds}s`
}

const parseSecondsForLabel = (secondsValue) => {
  if (secondsValue <= 60) return `${parseInt(secondsValue)}s`
  return parseSeconds(secondsValue)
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

export const constructChartOptions = ({ data, config, uiConfig, selections }) => {
  if (!config || !data?.length) return null
  const filters = config.filters
  if (!!filters?.length && !Object.keys(selections)?.length) return null

  const filter = filters?.find(item => !item.isTrigger)
  const selection = selections?.[filter?.name]

  const { xAxisTargetKey, xAxisValueKey } = config
  let yAxisTargetKey, yAxisValueKey, xAxisKeyType, type, title, convertToPercentage

  if (!filters?.length) {
    ({
      yAxisTargetKey,
      yAxisValueKey,
      xAxisKeyType,
      convertToPercentage
    } = config)
    type = config.yAxisType
    title = config.yAxisTitle
  } else {
    yAxisTargetKey = selection.targetKey
    yAxisValueKey = selection.valueKey
    type = selection.type
    title = selection.display
    convertToPercentage = selection.convertToPercentage
  }

  const categories = getCategories(data, config)

  return {
    chart: {
      type: "bar",
      height: getChartHeight(uiConfig?.width, config, 200, 220, 250),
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
      lineWidth: 1,
      lineColor: "#CBD5E0",
      opposite: true,
      min: 0,
      labels: {
        style: {
          textOverflow: 'none',
          whiteSpace: 'nowrap',
          color: '#718096',
          fontSize: '12px',
        },
        formatter: function () {
          if (type === "time") return parseSecondsForLabel(this.value);
          if (type === "percentage") return `${this.value}%`
          return formatNumberThousandSeparatedWithoutCurrency(this.value);
        },
      },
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
    },
    tooltip: {
      useHTML: true,
      backgroundColor: "rgba(31, 31, 31, 0.9)",
      formatter: function () {
        const value = (() => {
          if (type === "time") return parseSeconds(this.y);
          if (type === "percentage") {
            return `${Number(this.y).toFixed(2)}%`;
          }
          return formatNumberThousandSeparatedWithoutCurrency(this.y);
        })();

        if (this.y === 0 && !!config.showEntryForEmptyValues) {
          return renderToStaticMarkup(
            <ChartTooltip
              title={this.x}
              label={config.emptyValueTooltipText}
            />
          );
        }

        return renderToStaticMarkup(
          <ChartTooltip
            title={this.x}
            label={title}
            value={value}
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
        pointPadding: 0.5,
        ...(config?.showEntryForEmptyValues && {
          minPointLength: 5,
        })
      }
    },
    series: [
      {
        name: config.title,
        data: (() => {
          const dataArr = data.map((item) => {
            const x = xAxisKeyType === "date" ? Date.parse(item[xAxisTargetKey]?.[xAxisValueKey]) : item[xAxisTargetKey]?.[xAxisValueKey]
            const y = convertToPercentage ?
              (item?.[yAxisTargetKey]?.[yAxisValueKey] || 0) * 100 :
              item?.[yAxisTargetKey]?.[yAxisValueKey] || 0
            return {
              name: x,
              y,
            }
          })
          if (config.showEntryForEmptyValues) {
            dataArr.sort((a, b) => b.y - a.y)
          }
          return dataArr.map((item, index) => ({
            ...item,
            color: item.y === 0 ? "#A0AEC0" : config.colors[index % config.colors.length]
          }))
        })()
      },
    ],
  };
}
