import React from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { getWeek } from "date-fns";

import ChartTooltip from "../../../components/common/ChartTooltip";
import { formatUAData, getCurrencyKey } from "../../../utils/helpers";
import {
  CURRENCY_KEY_TO_SIGN_MAP,
  DEVICE_SIZES_PX,
} from "../../../constants/AppConstants";
import { UNITS_CONFIG } from "../../../constants/Units";
import { parseDateToCurrentTimezone } from "../../../utils/dateHelpers";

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
const LINE_COLOR = "#B2B9CF";

export const TIME_OPTIONS = [
  { key: "Daily", display: "Daily" },
  { key: "Weekly", display: "Weekly" },
  { key: "Monthly", display: "Monthly" }
]

const formatDate = (timestamp, filter) => {
  let formatted = ""

  const date = new Date(timestamp);
  const day = date.getUTCDate();
  const month = date.toLocaleString("default", {
    month: "short",
    timeZone: "UTC",
  });
  const year = date.getUTCFullYear();
  formatted = `${day} ${month}, ${year}`;
  if (!filter) {
    return formatted
  }
  switch (filter.display) {
    case "Daily":
      return formatted
    case "Weekly":
      return `Week ${getWeek(new Date(timestamp))}`
    case "Monthly":
      return new Date(timestamp).toLocaleString("default", {
        month: "short",
        timeZone: "UTC",
      })
  }
};

const isDataNull = (data, key) => {
  return data.every((item) => item[key]?.value === null);
};

const getYAxisLabel = (displayKey, currency) => {
  const type = UNITS_CONFIG.find(
    (item) => item.name === displayKey.toLowerCase()
  )?.type;
  if (type === "currency") {
    return `${displayKey} (${CURRENCY_KEY_TO_SIGN_MAP[currency]})`;
  }
  if (type === "percentage") {
    return `${displayKey} (%)`;
  }
  return displayKey;
};

export const constructChart = ({
  data,
  displayKey1,
  displayKey2,
  valueKey1,
  valueKey2,
  isRatio,
  xAxisKey,
  xAxisKeyType,
  multiColor,
  config,
  uiConfig,
  timeFilter
}) => {
  if (
    (!!valueKey1 && isDataNull(data, valueKey1)) ||
    (!!valueKey2 && isDataNull(data, valueKey2))
  ) {
    return null;
  }

  const sortedData = data.sort((a, b) =>
    xAxisKeyType === "date"
      ? new Date(a[xAxisKey].value) - new Date(b[xAxisKey].value)
      : a[xAxisKey].value - b[xAxisKey].value
  );

  let series = [];

  if (!isRatio) {
    if (!!displayKey1 && !!valueKey1) {
      series.push({
        name: displayKey1,
        type: "column",
        yAxis: 0,
        data: sortedData.map((item, index) => ({
          ...(xAxisKeyType === "date" && {
            x: Date.parse(item[xAxisKey].value),
          }),
          y: item[valueKey1].value || 0,
          color: multiColor ? COLORS[index % COLORS.length] : COLUMN_COLOR,
          name: item[xAxisKey].value,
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
          ...(xAxisKeyType === "date" && {
            x: Date.parse(item[xAxisKey].value),
          }),
          y:
            (valueKey2.includes("CTA")
              ? Number(item?.[valueKey2]?.rendered?.split("%")?.[0])
              : item[valueKey2].value) || 0,
          name: item[xAxisKey].value,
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
            xAxisKeyType === "date"
              ? Date.parse(item[xAxisKey].value)
              : item[xAxisKey].value,
          y:
            item[valueKey1].value && item[valueKey2].value
              ? item[valueKey1].value /
              (valueKey2.includes("CTA")
                ? Number(item[valueKey2].rendered.split("%")[0])
                : item[valueKey2].value)
              : 0,
        })),
      },
    ];
  }

  const currencyKey = getCurrencyKey(data);

  return {
    chart: {
      height: !config?.viewMore
        ? 250
        : !!uiConfig &&
          !!uiConfig.width &&
          uiConfig.width < DEVICE_SIZES_PX.MOBILE
          ? 180
          : !!uiConfig &&
            !!uiConfig.width &&
            uiConfig.width < DEVICE_SIZES_PX.TABLET
            ? 210
            : 250,
      panning: true,
      panKey: "shift",
      zoomType: "x",
      // marginBottom: !!config?.["xAxisKey"]?.startsWith("source_wise") ? 50 : undefined,
      spacingBottom: !!config?.["xAxisKey"]?.startsWith("source_wise")
        ? 10
        : 15,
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
          xAxisKeyType === "date" ? formatDate(this.x, timeFilter) : this.key;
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
            xAxisKeyType === "date"
              ? Date.parse(item[xAxisKey].value) === this.x
              : item[xAxisKey].value === this.key
          )[key][
          key.includes("CTA") || key.includes("ATH") ? "rendered" : "value"
          ] || 0;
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
          <ChartTooltip
            title={formattedDate}
            multiSeriesList={multiSeriesList}
          />
        );
      },
    },
    xAxis: [
      {
        type: xAxisKeyType === "date" ? "datetime" : "category",
        ...(xAxisKeyType !== "date" && {
          categories: sortedData.map((item) => item[xAxisKey].value),
        }),
        tickLength: 0.8,
        labels: {
          formatter: function () {
            if (xAxisKeyType !== "date") return this.value;
            if (!timeFilter || timeFilter?.display === "Daily") {
              const d = parseDateToCurrentTimezone(this.value, "T");
              const day = d.getUTCDate();
              const month = d.toLocaleDateString("en-US", {
                month: "short",
                timeZone: "UTC",
              });
              return `${day} ${month}`;
            }
            return formatDate(this.value, timeFilter);
          },
        },
        lineColor: '#929AAF',
        lineWidth: 2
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
        borderRadiusTopLeft: "3px",
        borderRadiusTopRight: "3px",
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
