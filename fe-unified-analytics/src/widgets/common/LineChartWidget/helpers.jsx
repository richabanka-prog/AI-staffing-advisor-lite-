import React from "react";
import { renderToStaticMarkup } from "react-dom/server";

import ChartTooltip from "../../../components/common/ChartTooltip";
import { formatDateForWidget } from "../../../utils/dateHelpers";
import { formatNumberThousandSeparatedWithoutCurrency, getChartHeight } from "../../../utils/helpers";

const gradient = {
  linearGradient: { x1: 0, x2: 0, y1: 0, y2: 1 },
  stops: [
    [0, "#89CB8C"],
    [1, "#F57850"],
  ],
};

export const getScore = (data, config) => {
  if (!data?.length || !config) return null;
  
  const average = data.reduce((sum, item) => sum + item[config.yAxisKey], 0) / data.length;
  return {
    value: `${Math.round(average)}${config.scoreUnit || ''}`,
    label: config?.scoreLabel,
  };
};

export const getTotalStat = (data, config) => {
  if (!data?.length || !config?.showTotalStat || !config?.totalStatConfig) return null;
  
  const lastDataPoint = data[data.length - 1];
  const totalConfig = config.totalStatConfig;
  
  const totalValue = lastDataPoint[totalConfig.key];
  const diffValue = lastDataPoint[totalConfig.diffKey];
  
  return {
    value: formatNumberThousandSeparatedWithoutCurrency(totalValue),
    label: totalConfig.label,
    diff: diffValue ? `+${diffValue}${totalConfig.diffSuffix || ''}` : null,
    diffValue: diffValue
  };
};

export const getBottomStats = (data, config) => {
  if (!data?.length || !config?.showBottomStats || !config?.bottomStatsConfig) return [];
  
  const lastDataPoint = data[data.length - 1];
  
  return config.bottomStatsConfig.map(statConfig => ({
    label: statConfig.label,
    value: `${lastDataPoint[statConfig.key]}${statConfig.unit || ''}`
  }));
};


export const constructChart = (data, config, selectedFilter, uiConfig) => {
  if (!data?.length || !config) return null;

  const yAxisKey = selectedFilter?.key || config?.yAxisKey;
  const yAxisLabel = selectedFilter?.label || config?.yAxisLabel;

  return {
    chart: {
      height: getChartHeight(uiConfig?.width, config, 220, 220, 220),
      spacing: [config?.spacingTop || 10, 0, 0, 0],
    },
    credits: {
      enabled: false,
    },
    title: {
      text: "",
    },
    yAxis: {
      title: {
        text: yAxisLabel || "",
      },
      min: 0,
    },
    xAxis: {
      type: "datetime",
      title: {
        text: config?.xAxisLabel || "",
      },
      lineColor: "rgba(0, 0, 0, 0.12)",
      lineWidth: 1,
      tickLength: 0,
      labels: {
        formatter: function () {
          const d = new Date(this.value);
          const month = d.toLocaleDateString("en-US", {
            month: "short",
            timeZone: "UTC",
          });
          return `${d.getUTCDate()} ${month}`;
        },
      },
    },
    tooltip: {
      useHTML: true,
      backgroundColor: "rgba(31, 31, 31, 0.9)",
      formatter: function () {
        const formattedDate = formatDateForWidget(this.x);

        return renderToStaticMarkup(
          <ChartTooltip
            title={formattedDate}
            label={this.y}
          />
        );
      },
    },
    legend: {
      enabled: false,
    },

    plotOptions: {
      line: {
        marker: {
          enabled: data?.length === 1,
        },
      },
      series: {
        label: {
          enabled: false,
        },
      },
    },

    series: [
      {
        name: config?.title,
        data: data.map((item) => ({
          x: Date.parse(item[config.xAxisKey]),
          y: item[yAxisKey],
        })),
        strokeWidth: config?.strokeWidth || 2,
        color: config?.color || gradient,
      },
    ],
  };
};
