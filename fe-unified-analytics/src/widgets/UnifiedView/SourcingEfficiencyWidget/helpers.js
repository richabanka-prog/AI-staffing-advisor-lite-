import React from 'react';
import { renderToStaticMarkup } from "react-dom/server";

import ChartTooltip from '../../../components/common/ChartTooltip';
import { formatNumberThousandSeparatedWithoutCurrency, formatNumberThousandSeparated } from '../../../utils/helpers';

export const getStats = (data, config) => {
  if (!data?.length || !config) return null
  return {
    oversourcedApplications: data.reduce((acc, item) => acc + (item?.[config.oversourcedApplicationsTargetKey]?.[config.oversourcedApplicationsValueKey] || 0), 0),
    overspend: formatNumberThousandSeparated(data.reduce((acc, item) => acc + (item?.[config.overspendTargetKey]?.[config.overspendValueKey] || 0), 0), "usd")
  }
}

export const getLegends = (config) => {
  if (!config) return []

  return ["Required", "Oversourced"].map((item, index) => ({
    name: item,
    color: config?.colors[index]
  }))
}

const getChartLabels = (data, config) => {
  if (!data?.length || !config) return null
  const label = "Applications through programmatic";
  const value = data.reduce((acc, item) => acc + (item?.[config.programmaticApplicationsTargetKey]?.[config.programmaticApplicationsValueKey] || 0), 0);
  return { label, value }
}

export const constructChart = (data, config) => {
  if (!data?.length || !config) return null

  const chartLabels = getChartLabels(data, config);

  return {
    chart: {
      plotBackgroundColor: null,
      plotBorderWidth: 0,
      plotShadow: false,
      type: "pie",
      height: 220
    },
    credits: {
      enabled: false,
    },
    title: {
      text: `${chartLabels.value}<br>${chartLabels.label}`,
      align: 'center',
      verticalAlign: 'middle',
      y: 60,
      style: {
        fontSize: '12px'
      }
    },
    tooltip: {
      pointFormat: "{series.name}: <b>{point.percentage:.1f}%</b>",
    },
    plotOptions: {
      pie: {
        cursor: "pointer",
        dataLabels: {
          enabled: false,
          format: "<b>{point.name}</b>: {point.percentage:.1f} %",
        },
        startAngle: -90,
        endAngle: 90,
        center: ['50%', '90%'],
        size: "100%",
      },
    },
    series: [
      {
        name: "Account Balances as at January 30, 2020",
        borderWidth: 9,
        borderColor: null,
        innerSize: "98%",
        data: [
          {
            name: "Mortgage",
            y: 42000.0,
            color: config?.colors[0]
          },
          {
            name: "Checking",
            y: 23750.15,
            color: config?.colors[1]
          },
        ],
      },
    ],
  }
}