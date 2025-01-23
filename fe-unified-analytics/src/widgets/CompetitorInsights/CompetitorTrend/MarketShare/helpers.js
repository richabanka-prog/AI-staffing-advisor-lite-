import React from 'react';
import { renderToStaticMarkup } from "react-dom/server";
import { format, isSameMonth } from 'date-fns';

import { LabelText } from './styles';

import ChartTooltip from '../../../../components/common/ChartTooltip';

import { formatNumberThousandSeparatedWithoutCurrency, getChartHeight } from "../../../../utils/helpers";
import { CHART_TYPES } from '../helpers';
import { parseDateToCurrentTimezone } from '../../../../utils/dateHelpers';

export const isDataEmpty = (data, config) => {
  if (!data?.length || !config) return true
  return data.every(item => !(item?.[config.yAxisTargetKey]?.[config.yAxisValueKey]))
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
  const uniqueData = [...new Set(data.map(item => item?.[config.xAxisTargetKey]?.[config.xAxisValueKey]))]
  return uniqueData
}

export const getDescription = (data, config) => {
  if (!data?.length || !config) return ""
  const latestMonth = data
    .map(item => parseDateToCurrentTimezone(item?.[config.dateTargetKey]?.[config.dateValueKey]))
    .sort((a, b) => b - a)[0]

  return `Market share data reflects up to ${format(latestMonth, "MMMM yyyy")}`
}

const parseChartData = (data, config, type) => {
  if (!data?.length || !config) return []

  const latestData = getLatestData(data, config)
  const categories = getCategories(data, config)

  if (type === CHART_TYPES[0]) {
    const allCompetitors = []
    categories.forEach(category => {
      const doesDataExist = latestData.find(item => item?.[config.xAxisTargetKey]?.[config.xAxisValueKey] === category)
      if (!!doesDataExist) {
        allCompetitors.push(doesDataExist)
      } else {
        allCompetitors.push({
          [config.xAxisTargetKey]: {
            [config.xAxisValueKey]: category
          },
          [config.yAxisTargetKey]: {
            [config.yAxisValueKey]: 0
          }
        })
      }
    })
    return [
      {
        name: config.title,
        data: allCompetitors.map((item, index) => {
          const x = item?.[config.xAxisTargetKey]?.[config.xAxisValueKey]
          const y = item?.[config.yAxisTargetKey]?.[config.yAxisValueKey]
          const color = y === 0 ? "#A0AEC0" : config.colors[index % config.colors.length]
          return {
            name: x,
            y,
            color
          }
        })
      }
    ]
  }

  const categoryData = categories.map((category, index) => ({
    name: category,
    color: config?.colors[index],
    data: (() => {
      const allDates = [...new Set(data.map(item =>
        Date.parse(item[config.dateTargetKey]?.[config.dateValueKey])
      ))].sort();
      return allDates.map(date => {
        const matchingPoint = data.find(item =>
          item?.[config.xAxisTargetKey]?.[config.xAxisValueKey] === category &&
          Date.parse(item[config.dateTargetKey]?.[config.dateValueKey]) === date
        );
        const y = (matchingPoint && matchingPoint[config.yAxisTargetKey]?.[config.yAxisValueKey]) || 0
        return {
          x: date,
          y
        };
      });
    })()
  }))
  return categoryData
}

export const constructChart = ({ data, config, type, uiConfig }) => {
  if (!data?.length || !config) return null
  if (isDataEmpty(data, config)) return null

  const categories = getCategories(data, config)
  const chartData = parseChartData(data, config, type)

  if (type === CHART_TYPES[0]) {
    return {
      chart: {
        type: "bar",
        height: getChartHeight(
          uiConfig?.width,
          { chartHeight: config?.chartHeight?.trend, chartHeightMobile: config?.chartHeightMobile?.trend },
          200, 280, 250
        ),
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
            if (config.yAxisType === "percentage") return `${this.value}%`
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
            if (config.yAxisType === "percentage") {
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
              label={config?.yAxisTitle || "Market share"}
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
      series: chartData
    }
  }

  return {
    chart: {
      height: getChartHeight(
        uiConfig?.width,
        { chartHeight: config?.chartHeight?.trend, chartHeightMobile: config?.chartHeightMobile?.trend },
        200, 280, 250
      ),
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