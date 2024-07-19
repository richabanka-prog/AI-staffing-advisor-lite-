import React from 'react';
import { renderToStaticMarkup } from "react-dom/server";

import ChartTooltip from "../../../components/common/ChartTooltip";

import { formatNumberThousandSeparatedWithoutCurrency } from "../../../utils/helpers";
import { DEVICE_SIZES_PX } from '../../../constants/AppConstants';
import { parseDateToCurrentTimezone } from '../../../utils/dateHelpers';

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

const getCurrentData = (data, config) => {
  if (!data?.length || !config) return []
  return data?.filter(item => item?.[config.prevCurrentTargetKey]?.[config.prevCurrentValueKey] === "Current")
}

const getPreviousData = (data, config) => {
  if (!data?.length || !config) return []
  return data?.filter(item => item?.[config.prevCurrentTargetKey]?.[config.prevCurrentValueKey] === "Previous")
}

const getDesciptionFields = (current, previous) => {
  const diffPercent = ((current - previous) / previous) * 100
  if (previous === 0) {
    return {
      text: "No data available"
    }
  }
  if (diffPercent === 0) {
    return {
      text: "No change from previous period"
    }
  } else if (!!diffPercent) {
    const img = diffPercent >= 0 ? "greenUp" : "redDown"
    return {
      icon: img,
      text: `${Math.abs(diffPercent).toFixed(2)}% from previous period`
    }
  }
}

export const getStats = (data, config, selection) => {
  if (!data?.length || !config || !selection) return null

  const title = selection.display.toLocaleLowerCase().includes("total") ? selection.display : `Total ${selection.display}`

  const totalCurrentStat = getCurrentData(data, config)
    .reduce((acc, item) => {
      return acc += parseInt(item?.[config.plotTargetKey]?.[config.plotValueKey] || 0)
    }, 0)

  const totalPreviousStat = getPreviousData(data, config)
    .reduce((acc, item) => {
      return acc += parseInt(item?.[config.plotTargetKey]?.[config.plotValueKey] || 0)
    }, 0)

  return {
    title,
    value: formatNumberThousandSeparatedWithoutCurrency(totalCurrentStat),
    description: getDesciptionFields(totalCurrentStat, totalPreviousStat)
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
            const d = parseDateToCurrentTimezone(this.value, "T");
            const day = d.getUTCDate();
            const month = d.toLocaleDateString("en-US", {
              month: "short",
              timeZone: "UTC",
            });
            return `${day} ${month}`;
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
      data: getCurrentData(data, config).map(item => ({
        y: item[config.plotTargetKey][config.plotValueKey],
        x: Date.parse(item[config.xAxisTargetKey][config.xAxisValueKey]),
      })),
      color: config?.lineChartColor
    }],
  }
}