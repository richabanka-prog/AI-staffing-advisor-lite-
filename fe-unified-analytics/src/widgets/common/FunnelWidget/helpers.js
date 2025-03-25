import React from "react";
import { renderToStaticMarkup } from "react-dom/server";

import ChartTooltip from "../../../components/common/ChartTooltip";
import { formatNumberThousandSeparatedWithoutCurrency, getChartHeight } from "../../../utils/helpers";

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

export const parseOptions = (optionsStr, config) => {
  const DEFAULT_OPTION = {
    display: config.defaultOptionDisplay,
    key: config.defaultOptionKey
  }
  try {
    const optionsArr = JSON.parse(optionsStr)
    if (!optionsArr || !optionsArr?.length === 0) return [DEFAULT_OPTION]
    return [
      DEFAULT_OPTION,
      ...optionsArr
        .filter(item => !!Object.values(item)[0])
        .map(item => ({
          display: Object.values(item)[0],
          key: Object.values(item)[0]
        }))
    ]
  } catch (e) {
    return [DEFAULT_OPTION]
  }
}

export const getDrop = (value) => {
  if (!value || value === "null") {
    return "";
  }

  if (value === "NA") {
    return value;
  }

  return `${value} Drop`;
};

export const parseFunnelData = (data, config) => {
  if (!data?.length || !config) return null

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

const getSeriesData = (data, config) => {
  if (!data) {
    return null;
  }

  const seriesData = [
    {
      type: "areaspline",
      zoneAxis: "x",
      data: [
        ...data.map((item) => ({
          y:
            item.value === 0
              ? config?.showLogScale
                ? 0.02
                : item.value
              : item.value,
          name: item.name,
        })),
        {
          y:
            data[data.length - 1].value === 0
              ? config?.showLogScale
                ? 0.02
                : data[data.length - 1].value
              : data[data.length - 1].value,
          name: data[data.length - 1].name,
        },
      ],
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

export const constructFunnelChart = (data, uiConfig, config) => {
  if (!data?.length) return null;

  const seriesMaxValue = Math.max(...data.map((dataObj) => dataObj.value));

  return {
    chart: {
      height: getChartHeight(uiConfig?.width, config, 220, 230, 230),
      margin: 0,
      width: window.innerWidth,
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
      min: !!config?.showLogScale ? 0.01 : 0 - seriesMaxValue / 20,
      legend: {
        enabled: false,
      },
      type: !!config?.showLogScale ? "logarithmic" : "linear",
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
            label={formatNumberThousandSeparatedWithoutCurrency(config?.showLogScale ? this.y === 0.02 ? 0 : this.y : this.y)}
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
    series: getSeriesData(data, config),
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
