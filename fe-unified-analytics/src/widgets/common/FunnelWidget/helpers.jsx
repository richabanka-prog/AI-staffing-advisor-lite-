import React from "react";
import { renderToStaticMarkup } from "react-dom/server";

import ChartTooltip from "../../../components/common/ChartTooltip";

import { formatNumberThousandSeparatedWithoutCurrency, getDiffValue } from "../../../utils/helpers";
import { formatDiff } from "../../../utils/formatters";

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

export const getTitleStyles = (count, size) => {
  if (count <= 4) return {}
  return {
    overflow: "hidden",
    wordBreak: "break-all",
    width: `calc(${size}px - 2rem)`,
    textOverflow: "ellipsis",
    whiteSpace: "nowrap",
  };
}

export const getOptionsFromFilters = ({ filters, filter }) => {
  const optionsString = filters?.[filter?.optionsKey] || "";
  if (!optionsString) return [];
  const parsed = JSON.parse(optionsString);
  if (!parsed || !parsed?.length) return [filter?.defaultOption];
  const options = [
    ...(filter?.defaultOption ? [filter?.defaultOption] : []),
    ...parsed.map(item => ({
      key: item,
      display: item,
    })),
  ]
  return options;
};

export const parseFunnelData = ({ data, config, sortOrder }) => {
  if (!data?.length || !config) return { stats: [], parsedData: [] };
  const dataConfig = config?.dataConfig;
  if (sortOrder) {
    const customSortOrder = sortOrder.split(",");


    data.sort((a, b) => {
      const titleA = a[dataConfig.titleKey];
      const titleB = b[dataConfig.titleKey];
      const indexA = customSortOrder.indexOf(titleA);
      const indexB = customSortOrder.indexOf(titleB);
      return indexA - indexB;
    });
  }
  const dataToParse = !!config?.parseDiffFromPrevious ? data.filter(item => item[config.prevCurrentKey] === "Current") : data;
  const dropSuffix = dataConfig.dropSuffix || "drop";
  const diffSuffix = dataConfig.diffSuffix || "from previous period";
  return {
    stats: dataToParse.map((item) => {
      const value = formatNumberThousandSeparatedWithoutCurrency(item[dataConfig.statKey], "standard")
      const drop = (() => {
        if (!item[dataConfig.dropKey]) return null
        if (item[dataConfig.dropKey].toLocaleLowerCase().includes("no drop")) return item[dataConfig.dropKey]
        return `${item[dataConfig.dropKey]} ${dropSuffix}`
      })()
      return {
        title: item[dataConfig.titleKey],
        value,
        drop,
        diff: !!config?.parseDiffFromPrevious ? formatDiff({
          diff: getDiffValue(item[dataConfig.diffKey]),
          suffix: diffSuffix,
        }) : null,
      }
    }),
    parsedData: dataToParse.map((item) => ({
      name: item[dataConfig.titleKey],
      value: item[dataConfig.statKey],
    })),
  };
};

const getSeriesData = (data, config) => {
  if (!data) {
    return null;
  }

  const seriesMinValue = Math.min(...data.map((dataObj) => dataObj.value));

  const seriesMaxValue = Math.max(...data.map((dataObj) => dataObj.value));

  const entries = [
    ...data.map((item) => ({
      y: !config?.showLogScale ? Math.max(seriesMaxValue / 20, item.value) : Math.max(0.02, item.value),
      name: item.name,
    })),
    {
      y: !config?.showLogScale ? Math.max(seriesMaxValue / 20, data[data.length - 1].value) : Math.max(0.02, data[data.length - 1].value),
      name: data[data.length - 1].name,
    },
  ]

  let seriesData = [
    {
      type: "areaspline",
      data: entries,
      zoneAxis: "x",
      zones: data.map((_, index) => ({
        value: index + 1,
        className: 'zone-shadow',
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

  // seriesData = [
  //   {
  //     type: "areaspline",
  //     data: [
  //       ...data.map((item) => ({
  //         y: Math.min(seriesMaxValue / 10, item.value),
  //         name: item.name,
  //       })),
  //     ],
  //     fillColor: '#4F5BC0',
  //     fillOpacity: 0.3,
  //     opacity: 0.3,
  //     lineWidth: 0,
  //     marker: {
  //       enabled: false,
  //     },
  //     enableMouseTracking: false,
  //     states: {
  //       inactive: {
  //         opacity: 1,
  //       },
  //     },

  //   },
  //   ...seriesData,
  // ]

  // if (seriesMinValue <= 0) {
  //   seriesData.push({
  //     type: "areaspline",
  //     data: [
  //       ...data.map((item) => ({
  //         y: -seriesMaxValue / 20,
  //         name: item.name,
  //       })),
  //       {
  //         y: -seriesMaxValue / 20,
  //         name: data[data.length - 1].name,
  //       },
  //     ],
  //     enableMouseTracking: false,
  //     zoneAxis: "x",
  //     zones: data.map((_, index) => ({
  //       value: index + 1,
  //       color:
  //         data.length <= 4
  //           ? PARTIAL_DATA_COLORS[index]
  //           : COMPLETE_DATA_COLORS[index],
  //     })),
  //     states: {
  //       inactive: {
  //         opacity: 1,
  //       },
  //     },
  //     shadow: {
  //       color: '#4F5BC0',
  //       width: 10,
  //       offsetY: -5,
  //       opacity: 1,
  //     },
  //   });
  // }

  console.log({ seriesData })
  return seriesData;
};

export const constructChart = ({ data, config, onLoad }) => {
  if (!data?.length || !config) return null;
  const seriesMaxValue = Math.max(...data.map((dataObj) => dataObj.value));

  return {
    chart: {
      height: config?.chartHeight || 220,
      spacing: [0, 0, 0, 0],
      margin: [0, 0, 0, 0],
      plotBorderWidth: 0,
      events: {
        render() {
          onLoad(this.plotSizeX)
        },
      }
    },
    title: {
      text: "",
    },
    xAxis: {
      plotLines: data.map((item, index) => ({
        value: index + 1,
        color: "#CBD5E0",
        width: 1,
      })),
      lineWidth: 0,
      tickLength: 0,
      minPadding: 0,
      maxPadding: 0,
      gridLineWidth: 0,
      legend: {
        enabled: false,
      },
    },
    yAxis: {
      visible: false,
      min: !!config?.showLogScale ? 0.02 : 0,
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
      series: {
        shadow: true,
        stacking: 'normal',
      },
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
