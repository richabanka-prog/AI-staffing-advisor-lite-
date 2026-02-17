import React from "react";
import { renderToStaticMarkup } from "react-dom/server";

import ChartTooltip from "../../../components/common/ChartTooltip";

import { convertNegativePercentageToPositive, formatNumberThousandSeparatedWithoutCurrency, getChartHeight } from "../../../utils/helpers";

export const VIEW_MORE_DISABLED_TEXT =
  "Kindly choose a specific client to access detailed analytics. The Hiring Funnel details cannot be merged across multiple Mojo clients or instances.";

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

const getDiffIcon = (value) => {
  if (!value) return "";
  if (value > 0) {
    return "greenUp";
  }
  if (value < 0) {
    return "redDown";
  }
  return null;
};

export const getTitleStyles = (count) => {
  if (count <= 4) return {}
  return {
    overflow: "hidden",
    wordBreak: "break-all",
    minWidth: "110px",
    textOverflow: "ellipsis",
    whiteSpace: "nowrap",
  };
}

export const parseFunnelData = (data, config, sortOrder) => {
  if (sortOrder) {
    const customSortOrder = sortOrder.split(",");


    data.sort((a, b) => {
      const titleA = a[config.titleKey];
      const titleB = b[config.titleKey];
      const indexA = customSortOrder.indexOf(titleA);
      const indexB = customSortOrder.indexOf(titleB);
      return indexA - indexB;
    });
  }
  return {
    stats: data.map((item) => {
      const diffValue = (() => {
        if (item?.[config?.diffKey] === null) return "No data"
        if (!item?.[config?.diffKey]) return `No change ${config?.diffSuffix}`
        return `${convertNegativePercentageToPositive((item?.[config?.diffKey] * 100).toFixed(2))}% ${config?.diffSuffix}`
      })()
      return {
        title: item[config.titleKey],
        value: item[config.statKey],
        infoText: item[config.infoTextKey],
        drop: config?.showDiff
          ? item?.[config?.dropKey]
          : typeof item?.[config.dropKey] === "string"
            ? item?.[config.dropKey]?.includes("%")
              ? `${item[config.dropKey]} drop`
              : item[config.dropKey]
            : item?.[config.dropKey],
        conversion: config?.conversionKey && item?.[config.conversionKey] ? `${item?.[config.conversionKey]} conversion` : null,
        diffIcon: getDiffIcon(item?.[config?.diffKey]),
        diffValue,
      }
    }),
    parsedData: data.map((item) => ({
      name: item[config.titleKey],
      value: item[config.statKey],
    })),
  };
};

const getSeriesData = (data, config) => {
  if (!data) {
    return null;
  }

  const entries = [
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
  ]

  const seriesData = [
    {
      type: "areaspline",
      data: entries,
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

export const constructFunnelChart = (data, config, uiConfig) => {
  const seriesMaxValue = Math.max(...data.map((dataObj) => dataObj.value));

  return {
    chart: {
      height: getChartHeight(uiConfig?.width, config, 180, 200, 220),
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
      item[config?.["dataConfig"]?.statKey]
  );

  const allValuesNull = funnelValues.every(
    (value) => value === 0 || value === null || value === undefined
  );
  return allValuesNull;
};
