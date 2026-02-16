import React from 'react';
import { renderToStaticMarkup } from "react-dom/server";

import { LabelText } from './styles';

import ChartTooltip from '../../../components/common/ChartTooltip';

import { formatNumberThousandSeparatedWithoutCurrency } from '../../../utils/helpers';
import { CHART_X_AXIS_LABEL_STYLES } from '../../../constants/AppConstants';

const getCategories = (data, config) => {
  if (config?.dataMap?.length) {
    return config.dataMap.map((item) => item.label)
  }
  const uniqueData = [...new Set(data.map(item => item?.[config.xAxisKey]))]
  if (!config?.showEntryForEmptyValues) return uniqueData
  const sorted = [...data].sort((a, b) => b?.[config.yAxisKey] - a?.[config.yAxisKey])
  return [...new Set(sorted.map(item => item?.[config.xAxisKey]))]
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

export const constructChart = ({ data, config, selections }) => {
  if (!config || !data?.length) return null
  const filters = config.filters
  if (!!filters?.length && !Object.keys(selections)?.length) return null

  const filter = filters?.find(item => item.type !== "trigger")
  const selection = selections?.[filter?.name]

  const { xAxisKey } = config
  let yAxisKey, xAxisKeyType, type, title, convertToPercentage

  if (!filters?.length) {
    ({
      yAxisKey,
      xAxisKeyType,
      convertToPercentage
    } = config)
    type = config.yAxisType
    title = config.yAxisTitle
  } else {
    yAxisKey = selection.key
    type = selection.type
    title = selection.display
    convertToPercentage = selection.convertToPercentage
  }

  const categories = getCategories(data, config)

  return {
    chart: {
      type: "bar",
      height: config?.chartHeight || 250,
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
          if (config?.dataMap?.length) return this.value;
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
      lineColor: "rgba(0, 0, 0, 0.12)",
      labels: {
        style: CHART_X_AXIS_LABEL_STYLES,
      },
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
        if (!title) {
          return renderToStaticMarkup(
            <ChartTooltip
              label={this.x}
              value={value}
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
          enabled: config?.showDataLabels,
          useHTML: true,
          formatter: function () {
            if (!config?.dataLabelKey) {
              return renderToStaticMarkup(
                <LabelText>{config.dataLabelsFormat === "percentage" ? `${this.y}%` : this.y}</LabelText>
              );
            }
            const entry = data.find(item => item[config.xAxisKey] === this.key)
            const value = entry?.[config.dataLabelKey]
            if (config?.dataLabelType === "percentage") {
              return renderToStaticMarkup(
                <LabelText>{Number(value).toFixed(2)}%</LabelText>
              );
            }
            return renderToStaticMarkup(
              <LabelText>{value}</LabelText>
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
          if (config?.dataMap?.length) {
            const dataArr = config.dataMap.map((item) => ({
              name: item.label,
              y: data[0][item.key],
              color: item.color,
            }))
            return dataArr
          }
          const dataArr = data.map((item) => {
            const x = xAxisKeyType === "date" ? Date.parse(item[xAxisKey]) : item[xAxisKey]
            const y = convertToPercentage ?
              (item?.[yAxisKey] || 0) * 100 :
              item?.[yAxisKey] || 0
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
