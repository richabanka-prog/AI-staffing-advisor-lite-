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
import { Legend, LegendLabel } from "./styles";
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
  { key: "day", display: "Daily" },
  { key: "week", display: "Weekly" },
  { key: "month", display: "Monthly" },
];

export const ALL_CAMPAIGNS_OPTION = {
  display: "All Campaigns",
  value: "",
};

export const ALL_PLATFORMS_OPTION = {
  display: "All Platforms",
  value: "",
};

export const getLegendOption = (selectedOptions) => {
  if (!selectedOptions || !Array.isArray(selectedOptions) || selectedOptions.length < 2) {
    return "Please select 2 options";
  }

  const [option1, option2] = selectedOptions;
  const legend1 = option1.display;
  const legend2 = option2.display;

  return (
    <Legend>
      <div>
        <span className="l1" />
        <span className="legend-text">{legend1}</span>
      </div>
      <span>vs</span>
      <div>
        <span className="l2" />
        <span className="legend-text">{legend2}</span>
      </div>
    </Legend>
  );
};

export const getLegend = (key1, key2) => {
  return (
    <Legend space="wide">
      <div>
        <span className="l1" />
        <LegendLabel>{key1}</LegendLabel>
      </div>
      <div>
        <span className="l2" />
        <LegendLabel>{key2}</LegendLabel>
      </div>
    </Legend>
  );
};

export const TAB_OPTIONS = [
  {
    key: "campaign",
    display: "Campaign",
  },
  {
    key: "platform",
    display: "Platform",
  },
];

export const normaliseData = ({ data, filters }) => {
  if (!filters?.length) return data;
  if (!filters.find((f) => f?.type === "percentage")) return data;
  const percentageFilters = filters.filter((f) => f?.type === "percentage");
  return data.map((item) => {
    percentageFilters.forEach((filter) => {
      item[`${filter?.metricKey}_converted`] = +item[filter?.metricKey]?.split("%")?.[0] || 0;
    });
    return item;
  });
};

export const getFilteredData = ({ data, selectedTab, campaignOptionSelected }) => {
  if (!campaignOptionSelected || !selectedTab) return data;
  if (!!campaignOptionSelected?.value) {
    return data.filter((item) => item?.[selectedTab?.display] === campaignOptionSelected?.value);
  }
  return data.filter((item) => !item?.[selectedTab?.display]);
};

const isDataNull = (data, key) => {
  return data.every((item) => item[key] === null);
};

export const constructChart = ({ data, config, selectedOption, filters, timeFilter }) => {
  const [valueKey1, valueKey2] = selectedOption.map((option) => option.metricKey);
  const [displayKey1, displayKey2] = selectedOption.map((option) => option.display);
  const [type1, type2] = selectedOption.map((option) => option?.type);

  if (
    (!!valueKey1 && isDataNull(data, valueKey1)) ||
    (!!valueKey2 && isDataNull(data, valueKey2))
  ) {
    return null;
  }

  const dateKey = timeFilter?.display || "Daily";

  const sortedData = data.sort((a, b) =>
    config?.xAxisKeyType === "date"
      ? new Date(a[dateKey]) - new Date(b[dateKey])
      : a[dateKey] - b[dateKey]
  );

  const weekStart = parseInt(filters?.weekStartDay || 1);

  let series = [];

  if (!!displayKey1 && !!valueKey1) {
    series.push({
      name: displayKey1,
      type: "column",
      yAxis: 0,
      data: sortedData.map((item, index) => ({
        ...(config?.xAxisKeyType === "date" && {
          x: Date.parse(item[dateKey]),
        }),
        y: type1 === "percentage" ? item[`${valueKey1}_converted`] || 0 : item[valueKey1] || 0,
        color: config?.multiColor ? COLORS[index % COLORS.length] : COLUMN_COLOR,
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
          x: Date.parse(item[dateKey]),
        }),
        y: type2 === "percentage" ? item[`${valueKey2}_converted`] || 0 : item[valueKey2] || 0,
      })),
    });
  }

  const currencyKey = getCurrencyKey(data);

  return {
    chart: {
      height: config?.chartHeight || 280,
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
      shared: true,
      formatter: function () {
        const formattedDate =
          config?.xAxisKeyType === "date"
            ? formatDateWithTimeFilter({ value: this.x, timeFilter, weekStartDay: weekStart })
            : this.key;
        const value1 = Number(this.y.toFixed(2));
        const key = this.series.name === displayKey1 ? valueKey2 : valueKey1;
        const value2 =
          sortedData.find((item) =>
            config?.xAxisKeyType === "date"
              ? Date.parse(item[dateKey]) === this.x
              : item[dateKey] === this.key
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
          categories: sortedData.map((item) => item[dateKey]),
        }),
        tickLength: 0.8,
        lineColor: "rgba(0, 0, 0, 0.12)",
        lineWidth: 1,
        labels: {
          style: CHART_X_AXIS_LABEL_STYLES,
          useHTML: dateKey?.display === "Weekly",
          formatter: function () {
            if (config?.xAxisKeyType !== "date") return this.value;
            if (!dateKey || timeFilter?.display === "Daily") {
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
      },
    ],
    yAxis: [
      {
        min: 0,
        title: {
          text: getYAxisLabel(displayKey1, currencyKey),
        },
        labels: {
          style: {
            color: "#777777",
          },
          formatter: function () {
            const val = this.value;
            return formatNumberThousandSeparatedWithoutCurrency(val, "compact");
          },
        },
      },
      ...(!!displayKey2
        ? [
            {
              min: 0,
              title: {
                text: getYAxisLabel(displayKey2, currencyKey),
              },
              labels: {
                style: {
                  color: "#777777",
                },
                formatter: function () {
                  const val = this.value;
                  return formatNumberThousandSeparatedWithoutCurrency(val, "compact");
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
