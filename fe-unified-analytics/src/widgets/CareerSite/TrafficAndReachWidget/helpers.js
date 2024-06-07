import React from 'react';
import { renderToStaticMarkup } from "react-dom/server";

import ChartTooltip from "../../../components/common/ChartTooltip";

import { formatNumberThousandSeparatedWithoutCurrency } from "../../../utils/helpers";
import { DEVICE_SIZES_PX } from '../../../constants/AppConstants';

const TICK_INTERVAL_PER_DAY = 24 * 3600 * 1000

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
  const diffValue = data?.[config?.diffTargetKey]?.[config?.diffValueKey]
  if (diffValue === 0) {
    return {
      text: "No change from previous period"
    }
  } else if (!!diffValue) {
    const img = diffValue >= 0 ? "greenUp" : "redDown"
    return {
      icon: img,
      text: `${Math.abs(diffValue)}% from previous period`
    }
  }
}

export const getStats = (data, config, selection) => {
  if (!data?.length || !config || !selection) return null

  const title = selection.display.toLocaleLowerCase().includes("total") ? selection.display : `Total ${selection.display}`

  return {
    title,
    value: formatNumberThousandSeparatedWithoutCurrency(data[0]?.[config.statTargetKey]?.[config.statValueKey] || 0),
    description: getDesciptionFields(data[0], config)
  }
}

export const constructChart = (data, config, filter, uiConfig) => {
  if (!data?.length || !config || !filter) return null

  const height = (() => {
    if (!!uiConfig?.width) {
      if (uiConfig?.width < DEVICE_SIZES_PX.MOBILE) return 160
      if (uiConfig?.width < DEVICE_SIZES_PX.TABLET) return 180
      return 200
    }
    return 200
  })()

  return {
    chart: {
      height
    },
    credits: {
      enabled: false
    },
    title: {
      text: '',
    },
    yAxis: {
      title: {
        enabled: false
      },
      // visible: false,
      labels: {
        // enabled: false
      },
    },
    xAxis: [
      {
        type: "datetime",
        tickLength: 0.8,
        tickInterval: TICK_INTERVAL_PER_DAY,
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
    tooltip: {
      useHTML: true,
      backgroundColor: "rgba(31, 31, 31, 0.9)",
      formatter: function () {
        return renderToStaticMarkup(
          <ChartTooltip
            title={formatDate(this.x)}
            label={filter.display}
            value={formatNumberThousandSeparatedWithoutCurrency(this.y)}
          />
        );
      },
    },
    legend: {
      enabled: false
    },

    plotOptions: {
      line: {
        marker: {
          // enabled: false
        }
      },
      series: {
        label: {
          // enabled: false
        }
      }
    },

    series: [{
      name: config?.title,
      data: data.map(item => ({
        y: item[config.plotTargetKey][config.plotValueKey],
        x: Date.parse(item[config.xAxisTargetKey][config.xAxisValueKey]),
      })),
      color: config?.lineChartColor
    }],
  }
}