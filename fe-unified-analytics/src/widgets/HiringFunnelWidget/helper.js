import React from "react";
import { renderToStaticMarkup } from "react-dom/server";

import ChartTooltip from "../../components/common/ChartTooltip";
import { formatNumberThousandSeparatedWithoutCurrency } from "../../utils/helpers";

const PARTIAL_DATA_COLORS = ["#525DC2", "#649EF5", "#59CEE0", "#85CB8B"];
const COMPLETE_DATA_COLORS = [
  "#525DC2",
  "#7681E8",
  "#649EF5",
  "#82B2F9",
  "#59CEE0",
  "#7CE0F0",
  "#85CB8B",
  "#C5E08C",
];

export const parseFunneData = (data) => {
  const parsedData = [];
  for (const [key, value] of Object.entries(data)) {
    const displayKey = key.split(".")[1];
    parsedData.push({
      title: displayKey,
      value: value.value,
    });
  }
  return parsedData;
};

export const getDrop = (value) => {
  if (!value || value === "null") {
    return "";
  }

  return `${value} Drop`;
};

export const parseFunnelData = (data, config, filters) => {
  return {
    stats: data
      .filter((item) =>
        !!filters
          ? filters.find(
              (i) =>
                item[config.titleTargetKey][
                  config.titleValueKey
                ].toLocaleLowerCase() === i.displayValue.toLocaleLowerCase()
            )
          : true
      )
      .map((item) => ({
        title: item[config.titleTargetKey][config.titleValueKey],
        value: item[config.statTargetKey][config.statValueKey],
        drop: item[config.dropTargetKey][config.dropValueKey],
      })),
    parsedData: data
      .filter((item) =>
        !!filters
          ? filters.find(
              (i) =>
                item[config.titleTargetKey][
                  config.titleValueKey
                ].toLocaleLowerCase() === i.displayValue.toLocaleLowerCase()
            )
          : true
      )
      .map((item) => ({
        name: item[config.titleTargetKey][config.titleValueKey],
        value: item[config.statTargetKey][config.statValueKey],
      })),
  };
};

export const constructFunnelChart = (data) => {
  return {
    chart: {
      height: 320,
      margin: 0,
    },
    title: {
      text: "",
    },
    xAxis: {
      visible: false,
      legend: {
        enabled: false,
      },
    },
    yAxis: {
      visible: false,
      min: 0 - data[0].value,
      legend: {
        enabled: false,
      },
    },
    legend: {
      enabled: false,
    },
    tooltip: {
      useHTML: true,
      followPointer: true,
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
    credits: {
      enabled: false,
    },
    plotOptions: {
      areaspline: {
        marker: {
          enabled: false,
        },
      },
    },
    series: [
      {
        type: "areaspline",
        data: [
          ...data.map((item) => ({ y: item.value, name: item.name })),
          { y: data[data.length - 1].value, name: data[data.length - 1].name },
        ],
        zoneAxis: "x",
        zones: data.map((_, index) => ({
          value: index + 1,
          color:
            data.length <= 4
              ? PARTIAL_DATA_COLORS[index]
              : COMPLETE_DATA_COLORS[index],
        })),
        states: {
          inactive: {
            opacity: 1,
          },
        },
      },
      {
        type: "areaspline",
        data: [
          ...data.map((item) => ({
            y: Math.floor(-data[0].value / 10),
            name: item.name,
          })),
          {
            y: Math.floor(-data[0].value / 10),
            name: data[data.length - 1].name,
          },
        ],
        enableMouseTracking: false, // Disable hover for this series
        zoneAxis: "x",
        zones: data.map((_, index) => ({
          value: index + 1,
          color:
            data.length <= 4
              ? PARTIAL_DATA_COLORS[index]
              : COMPLETE_DATA_COLORS[index],
        })),
        states: {
          inactive: {
            opacity: 1,
          },
        },
      },
    ],
  };
};

export const isNullData = (data) => {
  if (!data || data.length === 0) {
    return true;
  }
  const event = data[0];
  const funnelValues = Object.values(event);

  const allValuesNull = funnelValues.every((funnelValue) => !funnelValue.value);
  return allValuesNull;
};
