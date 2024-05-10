import React from 'react';
import { renderToStaticMarkup } from "react-dom/server";

import ChartTooltip from "../../../components/common/ChartTooltip";
import { formatNumberThousandSeparatedWithoutCurrency } from "../../../utils/helpers";

export const constructChart = (data, config) => {
  if (!data?.length || !config) return null

  return {
    chart: {
      height: 200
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
      // visible: false,
      labels: {
        // enabled: false
      },
    },
    xAxis: {
      // visible: false,
      labels: {
        // enabled: false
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
          // enabled: false
        }
      },
      series: {
        label: {
          // enabled: false
        }
      }
    },

    series: [{
      name: config?.title,
      data: data.map(item => item[config.plotTargetKey][config.plotValueKey]),
      color: "#5C6BC0"
    }],
  }
}