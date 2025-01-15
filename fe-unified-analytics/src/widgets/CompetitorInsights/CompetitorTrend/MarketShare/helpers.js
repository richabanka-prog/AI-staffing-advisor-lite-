import React from 'react';
import { renderToStaticMarkup } from "react-dom/server";
import { format, isSameMonth } from 'date-fns';

import ChartTooltip from '../../../../components/common/ChartTooltip';

import { formatNumberThousandSeparatedWithoutCurrency, getChartHeight } from "../../../../utils/helpers";
import { CHART_TYPES } from '../helpers';
import { parseDateToCurrentTimezone } from '../../../../utils/dateHelpers';

export const isDataEmpty = (data, config) => {
  if (!data?.length || !config) return true
  return data.every(item => !(item?.[config.valueTargetKey]?.[config.valueValueKey]))
}

const getLatestData = (data, config) => {
  if (!data?.length || !config) return []
  const latestMonth = data
    .map(item => parseDateToCurrentTimezone(item?.[config.dateTargetKey]?.[config.dateValueKey]))
    .sort((a, b) => b - a)[0]

  return data
    .filter(item => {
      const date = parseDateToCurrentTimezone(item?.[config.dateTargetKey]?.[config.dateValueKey])
      return isSameMonth(date, latestMonth)
    })
}

const getCategories = (data, config) => {
  const uniqueData = [...new Set(data.map(item => item?.[config.labelTargetKey]?.[config.labelValueKey]))]
  return uniqueData
}

export const processMarketShareData = (data, config, type) => {
  if (type === CHART_TYPES[1]) return data
  return getLatestData(data, config)
}

export const getLegends = (data, config) => {
  const categories = getCategories(data, config)

  return categories.map((item, index) => ({
    name: item,
    color: config?.colors[index]
  }))
}

export const getDescription = (data, config) => {
  if (!data?.length || !config) return ""
  const latestMonth = data
    .map(item => parseDateToCurrentTimezone(item?.[config.dateTargetKey]?.[config.dateValueKey]))
    .sort((a, b) => b - a)[0]

  return `Market share data is shown till ${format(latestMonth, "MMMM yyyy")}`
}

const parseChartData = (data, config) => {
  if (!data?.length || !config) return []

  const categories = getCategories(data, config)
  const categoryData = categories.map((category, index) => ({
    name: category,
    color: config?.colors[index],
    data: (() => {
      const allDates = [...new Set(data.map(item =>
        Date.parse(item[config.dateTargetKey]?.[config.dateValueKey])
      ))].sort();
      return allDates.map(date => {
        const matchingPoint = data.find(item =>
          item?.[config.labelTargetKey]?.[config.labelValueKey] === category &&
          Date.parse(item[config.dateTargetKey]?.[config.dateValueKey]) === date
        );
        return {
          x: date,
          y: matchingPoint ? matchingPoint[config.valueTargetKey]?.[config.valueValueKey] : 0
        };
      });
    })()
  }))
  return categoryData
}

export const constructChart = ({ data, config, uiConfig }) => {
  if (!data?.length || !config) return null
  if (isDataEmpty(data, config)) return null
  const chartData = parseChartData(data, config)

  return {
    chart: {
      height: getChartHeight(uiConfig?.width, { chartHeight: config?.chartHeight?.trend }, 200, 280, 250),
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
        const date = parseDateToCurrentTimezone(this.x, "T");
        const formattedDate = format(date, "MMMM yyyy");
        const name = this.series.name
        const value = `${formatNumberThousandSeparatedWithoutCurrency(this.y)}%`

        return renderToStaticMarkup(
          <ChartTooltip
            title={name}
            label={formattedDate}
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
      type: "datetime",
      labels: {
        useHTML: true,
        style: {
          fontFamily: "San Francisco"
        },
        formatter: function () {
          const date = parseDateToCurrentTimezone(this.value, "T");
          return format(date, "MMM yyyy");
        },
      },
      tickLength: 0,
    },
    legend: {
      symbolHeight: 25,
      symbolWidth: 25,
      symbolRadius: 20,
      itemStyle: {
        color: "#718096",
        fontSize: "14px",
        fontWeight: "normal",
        textOverflow: "ellipsis",
        fontFamily: "San Francisco",
      },
      lineHeight: 25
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