import React from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import ChartTooltip from "../../../components/common/ChartTooltip";
import { formatNumberThousandSeparatedWithoutCurrency } from '../../../utils/helpers';

const gradient = {
  linearGradient: { x1: 0, x2: 0, y1: 0, y2: 1 },
  stops: [
    [0, '#00ff00'],
    [0.5, '#000000'],
    [0.65, '#ffff00'],
    [1, '#ff0000']
  ]
}

export const constructChart = (data, config) => {
  if (!data?.length || !config) return null

  return {
    chart: {
      height: 40,
      width: 150
    },
    credits: {
      enabled: false
    },
    title: {
      text: '',
    },
    yAxis: {
      title: {
        enabled: false
      },
      visible: false,
      labels: {
        enabled: false
      },
    },
    xAxis: {
      visible: false,
      labels: {
        enabled: false
      },
    },
    tooltip: {
      useHTML: true,
      backgroundColor: "rgba(31, 31, 31, 0.9)",
      formatter: function () {
        return renderToStaticMarkup(
          <ChartTooltip
            title={this.key}
            label={formatNumberThousandSeparatedWithoutCurrency(this.y)}
          />
        );
      },
    },
    legend: {
      enabled: false
    },

    plotOptions: {
      line: {
        marker: {
          enabled: false
        }
      },
      series: {
        label: {
          enabled: false
        }
      }
    },

    series: [{
      name: config?.title,
      data: data.map(item => item[config.plotTargetKey][config.plotValueKey]),
      color: gradient
    }],
  }
}
