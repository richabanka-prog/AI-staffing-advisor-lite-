import React from 'react';
import { renderToStaticMarkup } from "react-dom/server";

import { formatNumberThousandSeparatedWithoutCurrency, getChartHeight } from "../../../../utils/helpers";

import ChartTooltip from '../../../../components/common/ChartTooltip';
import { CHART_TYPES } from '../helpers';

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

export const constructChart = (data, config, labels, uiConfig, type) => {
  if (type === CHART_TYPES[0]) {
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
  return {
    chart: {
      height: 250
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
    series: [{
      name: 'Installation & Developers',
      data: [
        43934, 48656, 65165, 81827, 112143, 142383,
        171533, 165174, 155157, 161454, 154610, 168960, 171558
      ]
    }, {
      name: 'Manufacturing',
      data: [
        24916, 37941, 29742, 29851, 32490, 30282,
        38121, 36885, 33726, 34243, 31050, 33099, 33473
      ]
    }, {
      name: 'Sales & Distribution',
      data: [
        11744, 30000, 16005, 19771, 20185, 24377,
        32147, 30912, 29243, 29213, 25663, 28978, 30618
      ]
    }, {
      name: 'Operations & Maintenance',
      data: [
        null, null, null, null, null, null, null,
        null, 11164, 11218, 10077, 12530, 16585
      ]
    }, {
      name: 'Other',
      data: [
        21908, 5548, 8105, 11248, 8989, 11816, 18274,
        17300, 13053, 11906, 10073, 11471, 11648
      ]
    }],
  }
}