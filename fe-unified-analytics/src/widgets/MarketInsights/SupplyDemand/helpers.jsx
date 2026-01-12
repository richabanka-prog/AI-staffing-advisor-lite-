import React from "react";
import { renderToStaticMarkup } from "react-dom/server";
import Highcharts from "highcharts";
import { compareAsc } from "date-fns";

import ChartTooltip from "../../../components/common/ChartTooltip";
import {
  formatNumberThousandSeparatedWithoutCurrency,
  getDateStringFromMonthAndYear,
} from "../../../utils/helpers";
import { CHART_X_AXIS_LABEL_STYLES } from "../../../constants/AppConstants";

export const SUPPLY_COLOR = "#485ABB";
export const DEMAND_COLOR = "#64B5F6";

export const constructChartOptions = (data, config, isRatio = false) => {
  if (!data?.length || !config) return null;

  const {
    monthKey,
    yearKey,
    demandKey,
    supplyKey,
  } = config;

  let series;

  if (!isRatio) {
    series = [
      {
        name: "Demand",
        data: data.map((item) => ({
          x: Date.parse(
            getDateStringFromMonthAndYear(
              item[monthKey],
              item[yearKey]
            )
          ),
          y: item[demandKey] || 0,
          color: DEMAND_COLOR,
          name: "Demand",
        })),
      },
      {
        name: "Supply",
        data: data.map((item) => ({
          x: Date.parse(
            getDateStringFromMonthAndYear(
              item[monthKey],
              item[yearKey]
            )
          ),
          y: item[supplyKey] || 0,
          color: SUPPLY_COLOR,
          name: "Supply",
        })),
      },
    ];
  } else {
    const seriesData = data.map((item) => ({
      x: Date.parse(
        getDateStringFromMonthAndYear(
          item[monthKey],
          item[yearKey]
        )
      ),
      y:
        item[supplyKey] &&
          item[demandKey]
          ? item[supplyKey] /
          item[demandKey]
          : 0,
    }))
    seriesData.sort((a, b) => compareAsc(new Date(a.x), new Date(b.x)));
    series = [
      {
        name: "Supply demand ratio",
        type: "area",
        lineWidth: 3,
        marker: {
          enabled: !!data && data.length === 1,
        },
        fillColor: "rgba(198, 208, 255, 0.3)",
        data: seriesData,
      },
    ];
  }

  return {
    chart: {
      height: config?.chartHeight || 200,
      type: "column",
      panning: true,
      panKey: "shift",
      zoomType: "x",
    },
    credits: {
      enabled: false,
    },
    title: {
      text: "",
    },
    tooltip: {
      useHTML: true,
      backgroundColor: "rgba(31, 31, 31, 0.9)",
      formatter: function () {
        const formattedDate = Highcharts.dateFormat("%b %Y", this.x);
        const entryFromData = data.find(
          (item) =>
            Date.parse(
              getDateStringFromMonthAndYear(
                item[monthKey],
                item[yearKey]
              )
            ) === this.x
        );
        const demandValue = entryFromData[demandKey];
        const supplyValue = entryFromData[supplyKey];

        if (!isRatio) {
          const multiSeriesList = [
            {
              label: "Demand",
              value: formatNumberThousandSeparatedWithoutCurrency(
                demandValue,
                "standard",
                0,
                0
              ),
            },
            {
              label: "Supply",
              value: formatNumberThousandSeparatedWithoutCurrency(
                supplyValue,
                "standard",
                0,
                0
              ),
            },
          ];

          return renderToStaticMarkup(
            <ChartTooltip
              title={formattedDate}
              multiSeriesList={multiSeriesList}
            />
          );
        }

        const multiSeriesList = [
          {
            label: "Supply/demand ratio",
            value: (supplyValue / demandValue).toFixed(2),
          },
        ];

        return renderToStaticMarkup(
          <ChartTooltip
            title={formattedDate}
            multiSeriesList={multiSeriesList}
          />
        );
      },
    },
    xAxis: [
      {
        type: "datetime",
        tickLength: 0.8,
        lineColor: "rgba(0, 0, 0, 0.12)",
        lineWidth: 1,
        labels: {
          style: CHART_X_AXIS_LABEL_STYLES,
          formatter: function () {
            return Highcharts.dateFormat("%b %Y", this.value);
          },
        },
      },
    ],
    yAxis: [
      {
        min: 0,
        title: {
          enabled: false,
        },
      },
    ],
    legend: {
      enabled: false,
    },
    series,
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
        maxPointWidth: 9,
        pointPadding: 0,
        groupPadding: 0.35,
      },
    },
  };
};
