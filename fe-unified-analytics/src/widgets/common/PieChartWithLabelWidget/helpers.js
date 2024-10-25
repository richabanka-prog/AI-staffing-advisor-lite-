import React from 'react';
import { renderToStaticMarkup } from "react-dom/server";

import ChartTooltip from '../../../components/common/ChartTooltip';
import { formatNumberThousandSeparatedWithoutCurrency, getChartHeight } from '../../../utils/helpers';

export const parseData = (data, config) => {
  if (!data?.length || !config) return null

  const colors = config.colors
  return data.map((item, index) => ({
    name: item[config.labelTargetKey][config.labelValueKey],
    value: item[config.valueTargetKey][config.valueValueKey],
    color: colors[index]
  }))
}

export const constructChartData = (data, config , uiConfig) => {
  if (!data?.length) return null

  return {
    chart: {
      type: "pie",
      height: getChartHeight(uiConfig?.width, config, 220, 250, 300),
      width: 400,
    },
    title: {
      text: "",
    },
    credits: {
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
      pie: {
        shadow: false,
        borderWidth: 0,
        showInLegend: false,
        data: data.map((item) => ({
          name: item.name,
          y: item.value,
          color: item.color,
        })),
      },
    },
    series: [
      {
        type: "pie",
        name: "Browser share",
        dataLabels: {
          connectorColor: "grey",
          color: "black",
          softConnector: false,
          connectorWidth: 1,
          verticalAlign: "top",
          distance: 20,
          formatter: function () {
            if (this.percentage !== 0) return this.point.name;
          },
        },
      },
    ],
  };


  // return {
  //   chart: {
  //     type: "pie",
  //     height: 300,
  //   },
  //   title: {
  //     text: ""
  //   },
  //   credits: {
  //     enabled: false
  //   },
  //   tooltip: {
  //     useHTML: true,
  //     backgroundColor: "rgba(31, 31, 31, 0.9)",
  //     formatter: function () {
  //       return renderToStaticMarkup(
  //         <ChartTooltip
  //           title={this.key}
  //           label={formatNumberThousandSeparatedWithoutCurrency(this.y)}
  //         />
  //       );
  //     },
  //   },
  //   plotOptions: {
  //     series: {
  //       dataLabels: [{
  //         enabled: true,
  //         distance: 10
  //       }]
  //     }
  //   },
  //   plotOptions: {
  //     series: {
  //       // allowPointSelect: true,
  //       cursor: 'pointer',
  //       dataLabels: [{
  //         enabled: true,
  //         distance: 40
  //       }]
  //     }
  //   },
  //   series: [
  //     {
  //       name: 'Percentage',
  //       colorByPoint: true,
  //       data: data.map(item => ({
  //         name: item.name,
  //         y: item.value,
  //         color: item.color
  //       }))
  //     }
  //   ]
  // }
}
