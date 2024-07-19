import React from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import ChartTooltip from "../../../components/common/ChartTooltip";

import { formatNumberThousandSeparatedWithoutCurrency } from '../../../utils/helpers';
import { DEVICE_SIZES_PX } from '../../../constants/AppConstants';
import { parseDateToCurrentTimezone } from '../../../utils/dateHelpers';

export const parseOptions = (optionsStr, config) => {
  const defaultOpt = config.defaultOption
  try {
    const optArr = JSON.parse(optionsStr)
    if (!optArr || !optArr?.length === 0) return [defaultOpt]
    return [
      defaultOpt,
      ...optArr
        .filter(item => !!Object.values(item)[0])
        .map(item => ({
          display: Object.values(item)[0],
          key: Object.values(item)[0]
        }))
    ]
  } catch (e) {
    return [defaultOpt]
  }
}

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

const getDesciptionFields = (diff, config) => {
  if (diff === Infinity) {
    return {
      text: "No data available"
    }
  }
  if (diff === 0) {
    return {
      text: "No change from previous period"
    }
  } else if (!!diff) {
    const img = diff >= 0 ? "greenUp" : "redDown"
    return {
      icon: img,
      text: `${Math.abs(diff.toFixed(2))}% from previous period`
    }
  }
}

const getCurrentData = (data, config) => {
  if (!data?.length || !config) return []
  return data?.filter(item => item?.[config.prevCurrentTargetKey]?.[config.prevCurrentValueKey] === "Current")
}

const getPreviousData = (data, config) => {
  if (!data?.length || !config) return []
  return data?.filter(item => item?.[config.prevCurrentTargetKey]?.[config.prevCurrentValueKey] === "Previous")
}

export const getStats = (data, config, filter) => {
  if (!data?.length || !config) return null

  if (!config?.parsePeriods) {
    const diff = parseFloat(data?.[config?.diffTargetKey]?.[config?.diffValueKey])
    return {
      title: config?.label || "",
      value: formatNumberThousandSeparatedWithoutCurrency(data[0]?.[config.statTargetKey]?.[config.statValueKey] || 0),
      description: getDesciptionFields(diff, config)
    }
  }

  const currentData = getCurrentData(data, config)
  const previousData = getPreviousData(data, config)

  const totalVisitorsCurrent = currentData.reduce((acc, item) => acc += parseInt(item?.[config.plotTargetKey]?.[config.plotValueKey] || 0), 0)
  const totalVisitorsPrevious = previousData.reduce((acc, item) => acc += parseInt(item?.[config.plotTargetKey]?.[config.plotValueKey] || 0), 0)

  const diffPercent = ((totalVisitorsCurrent - totalVisitorsPrevious) / totalVisitorsPrevious) * 100

  const title = (() => {
    if (!config.statPrefix) return filter?.display || ""
    if (filter?.display?.toLocaleLowerCase()?.includes(config.statPrefix.toLocaleLowerCase())) return filter.display
    return `${config.statPrefix} ${filter?.display || ""}`
  })()

  const stats = {
    title,
    value: formatNumberThousandSeparatedWithoutCurrency(totalVisitorsCurrent),
    description: getDesciptionFields(diffPercent, config)
  }

  return stats
}

const parseChartData = (data, config) => {
  if (!data?.length || !config) return []

  const {
    xAxisTargetKey,
    xAxisValueKey,
    plotTargetKey,
    plotValueKey,
  } = config

  let chartData = data
  if (!!config?.parsePeriods) {
    chartData = getCurrentData(data, config)
  }
  return chartData.map(item => ({
    x: Date.parse(item[xAxisTargetKey][xAxisValueKey]),
    y: item[plotTargetKey][plotValueKey] || 0,
    color: config?.chartColor || "#6E78D9",
  }))
}

export const constructChart = (data, config, filter, uiConfig) => {
  if (!data?.length || !config) return null


  const chartData = parseChartData(data, config)

  return {
    chart: {
      height: !!uiConfig &&
        !!uiConfig.width &&
        uiConfig.width < DEVICE_SIZES_PX.MOBILE
        ? 140 : 160,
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
            label={filter?.display || ""}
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
        data: chartData,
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
