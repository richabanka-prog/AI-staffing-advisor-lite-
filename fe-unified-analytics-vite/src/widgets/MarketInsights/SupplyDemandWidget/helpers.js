import React from "react";
import { renderToStaticMarkup } from "react-dom/server";
import Highcharts from "highcharts";
import { compareAsc } from "date-fns";

import ChartTooltip from "../../../components/common/ChartTooltip";
import {
  formatNumberThousandSeparatedWithoutCurrency,
  getChartHeight,
  getDateStringFromMonthAndYear,
} from "../../../utils/helpers";

export const SUPPLY_COLOR = "#485ABB";
export const DEMAND_COLOR = "#64B5F6";

export const constructChartOptions = (data, config, isRatio = false, uiConfig) => {
  if (!data?.length || !config) return null;

  const {
    dateMonthTargetKey,
    dateMonthValueKey,
    dateYearTargetKey,
    dateYearValueKey,
    demandTargetKey,
    demandValueKey,
    supplyTargetKey,
    supplyValueKey,
  } = config;

  let series;

  if (!isRatio) {
    series = [
      {
        name: "Demand",
        data: data.map((item) => ({
          x: Date.parse(
            getDateStringFromMonthAndYear(
              item[dateMonthTargetKey]?.[dateMonthValueKey],
              item[dateYearTargetKey]?.[dateYearValueKey]
            )
          ),
          y: item[demandTargetKey]?.[demandValueKey] || 0,
          color: DEMAND_COLOR,
          name: "Demand",
        })),
      },
      {
        name: "Supply",
        data: data.map((item) => ({
          x: Date.parse(
            getDateStringFromMonthAndYear(
              item[dateMonthTargetKey]?.[dateMonthValueKey],
              item[dateYearTargetKey]?.[dateYearValueKey]
            )
          ),
          y: item[supplyTargetKey]?.[supplyValueKey] || 0,
          color: SUPPLY_COLOR,
          name: "Supply",
        })),
      },
    ];
  } else {
    const seriesData = data.map((item) => ({
      x: Date.parse(
        getDateStringFromMonthAndYear(
          item[dateMonthTargetKey]?.[dateMonthValueKey],
          item[dateYearTargetKey]?.[dateYearValueKey]
        )
      ),
      y:
        item[supplyTargetKey]?.[supplyValueKey] &&
          item[demandTargetKey]?.[demandValueKey]
          ? item[supplyTargetKey][supplyValueKey] /
          item[demandTargetKey][demandValueKey]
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
      height: getChartHeight(uiConfig?.width, config, 160, 180, 200),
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
                item[dateMonthTargetKey]?.[dateMonthValueKey],
                item[dateYearTargetKey]?.[dateYearValueKey]
              )
            ) === this.x
        );
        const demandValue = entryFromData[demandTargetKey]?.[demandValueKey];
        const supplyValue = entryFromData[supplyTargetKey]?.[supplyValueKey];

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
        labels: {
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
