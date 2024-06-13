import React from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import ChartTooltip from "../../../components/common/ChartTooltip";

import { formatNumberThousandSeparatedWithoutCurrency } from '../../../utils/helpers';
import { DEVICE_SIZES_PX } from '../../../constants/AppConstants';

const formatDate = (timestamp) => {
  const date = new Date(timestamp);
  const day = date.getUTCDate();
  const month = date.toLocaleString("default", {
    month: "short",
    timeZone: "UTC",
  });
  const year = date.getUTCFullYear();
  return `${day} ${month}, ${year}`;
};

const getDesciptionFields = (data, config) => {
  const diffValue = parseFloat(data?.[config?.diffTargetKey]?.[config?.diffValueKey])
  if (diffValue === Infinity) {
    return {
      text: "No data available"
    }
  }
  if (diffValue === 0) {
    return {
      text: "No change from previous period"
    }
  } else if (!!diffValue) {
    const img = diffValue >= 0 ? "greenUp" : "redDown"
    return {
      icon: img,
      text: `${Math.abs(diffValue.toFixed(2))}% from previous period`
    }
  }
}

export const getStats = (data, config) => {
  if (!data?.length || !config) return null

  return {
    title: config?.label || "",
    value: formatNumberThousandSeparatedWithoutCurrency(data[0]?.[config.statTargetKey]?.[config.statValueKey] || 0),
    description: getDesciptionFields(data[0], config)
  }
}

export const constructChart = (data, config, uiConfig) => {
  if (!data?.length) return null

  const {
    xAxisTargetKey,
    xAxisValueKey,
    yAxisTargetKey,
    yAxisValueKey,
  } = config

  return {
    chart: {
      height: !!uiConfig &&
        !!uiConfig.width &&
        uiConfig.width < DEVICE_SIZES_PX.MOBILE
        ? 140 : 150,
      type: "column",
      panning: true,
      panKey: "shift",
      zoomType: "x"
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
        return renderToStaticMarkup(
          <ChartTooltip
            title={formatDate(this.x)}
            value={formatNumberThousandSeparatedWithoutCurrency(this.y)}
            label={config?.chartLabel || ""}
          />
        );
      },
    },
    xAxis: [
      {
        type: "datetime",
        tickLength: 0.8,
        minPadding: 0.05,
        maxPadding: 0.05,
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
    ],
    yAxis: {
      min: 0,
      visible: false,
      title: {
        enabled: false,
      },
    },
    legend: {
      enabled: false,
    },
    series: [
      {
        name: 'Demand',
        data: data.map(item => ({
          x: Date.parse(item[xAxisTargetKey][xAxisValueKey]),
          y: item[yAxisTargetKey][yAxisValueKey] || 0,
          color: "#6E78D9",
          name: "Session",
        })),
      }
    ],
    plotOptions: {
      series: {
        lineWidth: 1,
        borderRadiusTopLeft: "5px",
        borderRadiusTopRight: "5px",
        states: {
          inactive: {
            opacity: 1,
          },
        },
      },
      column: {
        maxPointWidth: 20,
      },
    },
  }
}
