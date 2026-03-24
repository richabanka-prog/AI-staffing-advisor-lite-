import React from "react";
import { renderToStaticMarkup } from "react-dom/server";

import ChartTooltip from "../../../components/common/ChartTooltip";

import {
  formatNumberThousandSeparatedWithoutCurrency,
  formatUAData,
  getCurrencyKey,
  getYAxisLabel,
} from "../../../utils/helpers";
import { formatDateWithTimeFilter, parseDateToCurrentTimezone } from "../../../utils/dateHelpers";
import { CHART_X_AXIS_LABEL_STYLES } from "../../../constants/AppConstants";

const COLORS = [
  "#7681E8",
  "#649EF5",
  "#82B2F9",
  "#59CEE0",
  "#7CE0F0",
  "#85CB8B",
  "#C5E08C",
  "#EAD485",
  "#FFC296",
  "#FFA996",
];
const COLUMN_COLOR = "#6E78D9";
const LINE_COLOR = "#30388D80";

export const TIME_OPTIONS = [
  { key: "Daily", display: "Daily" },
  { key: "Weekly", display: "Weekly" },
  { key: "Monthly", display: "Monthly" },
];

const isDataNull = (data, key) => {
  return data.every((item) => item[key] === null);
};

export const constructChart = ({ data, config, selectedOption, isRatio, filters, timeFilter }) => {
  let valueKey1, valueKey2, displayKey1, displayKey2;
  if (!filters || (!filters?.metrics?.length && selectedOption)) {
    valueKey1 = selectedOption.keys[0];
    valueKey2 = selectedOption.keys[1];
    displayKey1 = selectedOption.display.split(" vs ")[0];
    displayKey2 = selectedOption.display.split(" vs ")[1];
  }
  if (filters?.metrics?.length) {
    valueKey1 = filters?.metrics[0];
    valueKey2 = filters?.metrics[1];
    displayKey1 = filters?.metrics[0];
    displayKey2 = filters?.metrics[1];
  }

  if (
    (!!valueKey1 && isDataNull(data, valueKey1)) ||
    (!!valueKey2 && isDataNull(data, valueKey2))
  ) {
    return null;
  }

  const sortedData = data.sort((a, b) =>
    config?.xAxisKeyType === "date"
      ? new Date(a[config?.xAxisKey]) - new Date(b[config?.xAxisKey])
      : a[config?.xAxisKey] - b[config?.xAxisKey]
  );

  const weekStart = parseInt(filters?.weekStartDay || 1);

  let series = [];

  if (!isRatio) {
    if (!!displayKey1 && !!valueKey1) {
      series.push({
        name: displayKey1,
        type: "column",
        yAxis: 0,
        data: sortedData.map((item, index) => ({
          ...(config?.xAxisKeyType === "date" && {
            x: Date.parse(item[config?.xAxisKey]),
          }),
          y: item[valueKey1] || 0,
          color: config?.multiColor ? COLORS[index % COLORS.length] : COLUMN_COLOR,
          name: !!valueKey2 ? item[config?.xAxisKey] : item[filters?.dimensions?.[0]],
        })),
      });
    }
    if (!!displayKey2 && !!valueKey2) {
      series.push({
        name: displayKey2,
        type: "spline",
        color: LINE_COLOR,
        yAxis: 1,
        marker: {
          enabled: !!data && data.length === 1,
        },
        data: sortedData.map((item) => ({
          ...(config?.xAxisKeyType === "date" && {
            x: Date.parse(item[config?.xAxisKey]),
          }),
          y:
            (valueKey2.includes("CTA")
              ? typeof item?.[valueKey2] === "string" && item?.[valueKey2]?.includes("%")
                ? Number(item?.[valueKey2]?.split("%")?.[0])
                : item?.[valueKey2]
              : item[valueKey2]) || 0,
          name: item[config?.xAxisKey],
        })),
      });
    }
  } else {
    series = [
      {
        name: `${displayKey1}/${displayKey2} ratio`,
        type: "area",
        lineWidth: 3,
        marker: {
          enabled: !!data && data.length === 1,
        },
        fillColor: "rgba(198, 208, 255, 0.3)",
        data: sortedData.map((item) => ({
          x:
            config?.xAxisKeyType === "date"
              ? Date.parse(item[config?.xAxisKey])
              : item[config?.xAxisKey],
          y:
            item[valueKey1] && item[valueKey2]
              ? item[valueKey1] /
                (valueKey2.includes("CTA")
                  ? typeof item?.[valueKey2] === "string" && item?.[valueKey2]?.includes("%")
                    ? Number(item?.[valueKey2]?.split("%")?.[0])
                    : item?.[valueKey2]
                  : item[valueKey2])
              : 0,
        })),
      },
    ];
  }

  const currencyKey = getCurrencyKey(data);

  return {
    chart: {
      height: config?.chartHeight || 300,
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
        const formattedDate =
          config?.xAxisKeyType === "date"
            ? formatDateWithTimeFilter({ value: this.x, timeFilter, weekStartDay: weekStart })
            : this.key;
        const value1 = Number(this.y.toFixed(2));
        if (this.series.name.includes("ratio") || !(displayKey2 && valueKey2)) {
          return renderToStaticMarkup(
            <ChartTooltip
              title={formattedDate}
              label={this.series.name}
              value={value1.toString()}
            />
          );
        }
        const key = this.series.name === displayKey1 ? valueKey2 : valueKey1;
        const value2 =
          sortedData.find((item) =>
            config?.xAxisKeyType === "date"
              ? Date.parse(item[config?.xAxisKey]) === this.x
              : item[config?.xAxisKey] === this.key
          )[key] || 0;
        const seriesValue1 = key === valueKey2 ? value1 : value2;
        const seriesValue2 = key === valueKey1 ? value1 : value2;

        const multiSeriesList = [
          {
            label: displayKey1,
            value: formatUAData({
              column: displayKey1,
              value: seriesValue1,
              currency: currencyKey,
              type: "standard",
            }),
          },
          {
            label: displayKey2,
            value: formatUAData({
              column: displayKey2,
              value: seriesValue2,
              currency: currencyKey,
              type: "standard",
            }),
          },
        ];

        return renderToStaticMarkup(
          <ChartTooltip title={formattedDate} multiSeriesList={multiSeriesList} />
        );
      },
    },
    xAxis: [
      {
        type: config?.xAxisKeyType === "date" ? "datetime" : "category",
        ...(config?.xAxisKeyType !== "date" && {
          categories: sortedData.map((item) =>
            !!valueKey2 ? item[config?.xAxisKey] : item[filters?.dimensions?.[0]]
          ),
        }),
        tickLength: 0.8,
        labels: {
          style: CHART_X_AXIS_LABEL_STYLES,
          useHTML: timeFilter?.display === "Weekly",
          formatter: function () {
            if (config?.xAxisKeyType !== "date") return this.value;
            if (!timeFilter || timeFilter?.display === "Daily") {
              const d = parseDateToCurrentTimezone(this.value, "T");
              const day = d.getUTCDate();
              const month = d.toLocaleDateString("en-US", {
                month: "short",
                timeZone: "UTC",
              });
              return `${day} ${month}`;
            }
            return formatDateWithTimeFilter({
              value: this.value,
              timeFilter,
              returnType: "html",
              weekStartDay: weekStart,
            });
          },
        },
        lineColor: "rgba(0, 0, 0, 0.12)",
        lineWidth: 1,
      },
    ],
    yAxis: [
      {
        min: 0,
        title: {
          text: getYAxisLabel(displayKey1, currencyKey),
          enabled: !isRatio,
        },
        labels: {
          style: {
            color: "#777777",
          },
          formatter: function () {
            const val = this.value;
            return formatNumberThousandSeparatedWithoutCurrency(val, "compact", 0, 0);
          },
        },
      },
      ...(!!displayKey2
        ? [
            {
              min: 0,
              title: {
                text: getYAxisLabel(displayKey2, currencyKey),
                enabled: !isRatio,
              },
              labels: {
                style: {
                  color: "#777777",
                },
                formatter: function () {
                  const val = this.value;
                  return formatNumberThousandSeparatedWithoutCurrency(val, "compact", 0, 0);
                },
              },
              opposite: true,
            },
          ]
        : []),
    ],
    legend: {
      enabled: false,
    },
    series,
    plotOptions: {
      series: {
        lineWidth: 1,
        borderRadius: {
          radius: 5,
        },
        states: {
          inactive: {
            opacity: 1,
          },
        },
      },
      column: {
        pointWidth: 15,
      },
    },
  };
};
