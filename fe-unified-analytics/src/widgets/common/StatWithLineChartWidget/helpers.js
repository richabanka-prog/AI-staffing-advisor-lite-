import React from "react";
import { renderToStaticMarkup } from "react-dom/server";
import Highcharts from "highcharts";

import ChartTooltip from "../../../components/common/ChartTooltip";
import {
  formatNumberThousandSeparated,
  formatNumberThousandSeparatedWithoutCurrency,
  getChartHeight,
  getDateStringFromMonthAndYear,
} from "../../../utils/helpers";
import { CURRENCY_SIGN_TO_KEY_MAP } from "../../../constants/AppConstants";

const gradient = {
  linearGradient: { x1: 0, x2: 0, y1: 0, y2: 1 },
  stops: [
    [0, "#F57850"],
    [1, "#89CB8C"],
  ],
};

export const constructChart = (data, config, currencySign) => {
  if (!data?.length || !config) return null;

  return {
    chart: {
      height: 180,
    },
    credits: {
      enabled: false,
    },
    title: {
      text: "",
    },
    yAxis: {
      title: {
        enabled: false,
      },
      visible: false,
      labels: {
        enabled: false,
      },
    },
    xAxis: {
      type: "datetime",
      labels: {
        format: "{value:%b}", // Short month name (e.g., Jan, Feb)
      },
    },
    tooltip: {
      useHTML: true,
      backgroundColor: "rgba(31, 31, 31, 0.9)",
      formatter: function () {
        const formattedDate = Highcharts.dateFormat("%b %Y", this.x);

        return renderToStaticMarkup(
          <ChartTooltip
            title={formattedDate}
            label={formatNumberThousandSeparated(
              this.y,
              CURRENCY_SIGN_TO_KEY_MAP[currencySign]
            )}
          />
        );
      },
    },
    legend: {
      enabled: false,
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

    series: [
      {
        name: config?.title,
        data: data.map((item) => ({
          x: Date.parse(
            getDateStringFromMonthAndYear(
              item[config.dateMonthTargetKey][config.dateMonthValueKey],
              item[config.dateYearTargetKey][config.dateYearValueKey]
            )
          ),

          y: item[config.statTargetKey][config.statValueKey],
        })),
        color: gradient,
      },
    ],
  };
};
