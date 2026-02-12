import React from 'react';
import { renderToStaticMarkup } from "react-dom/server";

import { LabelText } from './styles';

import ChartTooltip from '../../../components/common/ChartTooltip';

import { formatNumberThousandSeparatedWithoutCurrency, getChartHeight } from '../../../utils/helpers';

const getCategories = (data, config) => {
  return data?.map((item) => item[config?.xAxisKey])
}

export const constructChartOptions = ({ data, config, uiConfig }) => {
  if (!config || !data?.length) return null

  const { xAxisKey, yAxisKey, yAxisPercentageKey } = config
  const categories = getCategories(data, config)

  return {
    chart: {
      type: "bar",
      height: getChartHeight(uiConfig?.width, config, 200, 220, 260),
      spacing: [0, 30, 0, 0],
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
        style: {
          color: '#718096',
          fontSize: '12px',
        },
      },
      lineWidth: 0,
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
      labels: {
        style: {
          color: '#718096',
          fontSize: '12px',
        },
      },
    },
    tooltip: {
      useHTML: true,
      backgroundColor: "rgba(31, 31, 31, 0.9)",
      formatter: function () {
        const value = formatNumberThousandSeparatedWithoutCurrency(this.y);

        return renderToStaticMarkup(
          <ChartTooltip
            title={config?.title}
            label={this.x}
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
            const percentageValue = data?.[this.point.index]?.[yAxisPercentageKey];
            return renderToStaticMarkup(
              <LabelText>
                {percentageValue ? `${percentageValue.toFixed(0)}%` : null}
              </LabelText>
            );
          },
          align: 'left',
          verticalAlign: 'middle',
          inside: false,
          overflow: 'allow',
          crop: false,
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
        data: data?.map((item) => item[config?.yAxisKey]),
        color: config?.colors?.[0] || gradient,
      }
    ],
  };
}