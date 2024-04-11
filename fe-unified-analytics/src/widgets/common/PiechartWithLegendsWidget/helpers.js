import React from 'react';
import { renderToStaticMarkup } from "react-dom/server";

import ChartTooltip from '../../../components/common/ChartTooltip';
import { formatNumberThousandSeparatedWithoutCurrency } from '../../../utils/helpers';

export const parseData = (data, config) => {
  if (!data?.length || !config) return null

  const colors = config.colors
  return data.map((item, index) => ({
    name: item[config.labelTargetKey][config.labelValueKey],
    value: item[config.valueTargetKey][config.valueValueKey],
    color: colors[index]
  }))
}

export const constructChartDataAndLegends = (data) => {
  if (!data?.length) return null

  return {
    options: {
      chart: {
        type: "pie",
        height: 250,
        width: 250
      },
      title: {
        text: ""
      },
      credits: {
        enabled: false
      },
      labels: {
        enabled: false,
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
      plotOptions: {
        series: {
          dataLabels: [{
            enabled: false
          }]
        }
      },
      series: [
        {
          name: 'Percentage',
          colorByPoint: true,
          data: data.map(item => ({
            name: item.name,
            y: item.value,
            color: item.color
          }))
        }
      ]
    },
    legends: data.map(item => ({
      color: item.color,
      label: item.name
    }))
  }
}
