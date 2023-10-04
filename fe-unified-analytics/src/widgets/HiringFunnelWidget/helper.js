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

  if (value === "NA") {
    return value;
  }

  return `${value} Drop`;
};

export const parseFunnelData = (data, config, sortOrder) => {
  if (sortOrder) {
    const customSortOrder = sortOrder.split(",");

    data.sort((a, b) => {
      const titleA = a[config.titleTargetKey][config.titleValueKey];
      const titleB = b[config.titleTargetKey][config.titleValueKey];
      const indexA = customSortOrder.indexOf(titleA);
      const indexB = customSortOrder.indexOf(titleB);
      return indexA - indexB;
    });
  }

  return {
    stats: data.map((item) => ({
      title: item[config.titleTargetKey][config.titleValueKey],
      value: item[config.statTargetKey][config.statValueKey],
      drop: item[config.dropTargetKey][config.dropValueKey],
    })),
    parsedData: data.map((item) => ({
      name: item[config.titleTargetKey][config.titleValueKey],
      value: item[config.statTargetKey][config.statValueKey],
    })),
  };
};

const getSeriesData = (data) => {
  if (!data) {
    return null;
  }

  const seriesData = [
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
  ];

  const seriesMinValue = Math.min(...data.map((dataObj) => dataObj.value));

  const seriesMaxValue = Math.max(...data.map((dataObj) => dataObj.value));

  if (seriesMinValue <= 0) {
    seriesData.push({
      type: "areaspline",
      data: [
        ...data.map((item) => ({
          y: -seriesMaxValue / 20,
          name: item.name,
        })),
        {
          y: -seriesMaxValue / 20,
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
    });
  }

  return seriesData;
};

export const constructFunnelChart = (data) => {
  const seriesMaxValue = Math.max(...data.map((dataObj) => dataObj.value));

  return {
    chart: {
      height: 230,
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
      min: 0 - seriesMaxValue / 20,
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
    series: getSeriesData(data),
  };
};

export const isNullData = (data, config) => {
  if (!data || data.length === 0 || !config) {
    return true;
  }

  const funnelValues = data.map(
    (item) =>
      item[config?.["dataConfig"]?.statTargetKey][
        config?.["dataConfig"]?.statValueKey
      ]
  );

  const allValuesNull = funnelValues.every(
    (value) => value === 0 || value === null || value === undefined
  );
  return allValuesNull;
};
