import React from "react";

import {
  convertNegativePercentageToPositive,
  formatNumberThousandSeparated,
  formatNumberThousandSeparatedWithoutCurrency,
  formatUAData,
  getChartHeight,
  getDateStringFromMonthAndYear,
} from "../../../utils/helpers";

const parseSeconds = (secondsValue) => {
  const date = new Date(secondsValue * 1000);
  const [hours, mins, seconds] = date.toISOString().slice(11, 19).split(":");
  return `${hours !== "00" ? hours + "h " : ""}${mins}m  ${seconds}s`
}

const parseSecondsForLabel = (secondsValue) => {
  if (secondsValue <= 60) return `${parseInt(secondsValue)}s`
  return parseSeconds(secondsValue)
}

const gradient = {
  linearGradient: { x1: 0, x2: 0, y1: 0, y2: 1 },
  stops: [
    [0, "#F57850"],
    [1, "#89CB8C"],
  ],
};

const getDiffIcon = (value) => {
  const numValue = parseFloat(value.replace("%", ""))
  if (numValue > 0) {
    return "greenUp";
  }
  if (numValue < 0) {
    return "redDown";
  }
  return null;
};

const getDescription = (data, config) => {
  if (!!config.descriptionKey) {
    if (!!data?.[config.descriptionKey]) {
      return `${convertNegativePercentageToPositive(
        data?.[config.descriptionKey]
      ) || ""
        }${config?.descriptionSuffix || ""}`
    }
    return ``
  }
  return ""
}

const getDesciptionFields = (item, config) => {
  if (item.diffValue === 0) {
    return {
      description: "No change from previous period"
    }
  } else if (item.diffValue === "N/A") {
    return {
      description: ""
    }
  } else if (!!item.diffValue) {
    const isNormalDiff = config?.diffType === "normal"
    const img = item.diffValue >= 0 ? isNormalDiff ? "greenUp" : "redUp" : isNormalDiff ? "redDown" : "greenDown"
    return {
      diffIcon: img,
      description: `${convertNegativePercentageToPositive(
        item.diffPercentage
      )} from previous period`
    }
  }
}

const getDiffValue = (data, config, metric) => {
  const prev = data.filter(item => item[config?.prevCurrentKey] === "Previous")
  const current = data.filter(item => item[config?.prevCurrentKey] === "Current")
  if (!current?.length) return 0
  const prevAvg = prev.reduce((a, b) => a + parseFloat(b[metric?.metricKey]), 0) / prev.length
  const currentAvg = current.reduce((a, b) => a + parseFloat(b[metric?.metricKey]), 0) / current.length
  const diff = parseFloat(currentAvg) - parseFloat(prevAvg)
  return isNaN(diff) ? "N/A" : diff
}

const getDiffPercentage = (data, config, metric) => {
  const prev = data.filter(item => item[config?.prevCurrentKey] === "Previous")
  const current = data.filter(item => item[config?.prevCurrentKey] === "Current")
  if (!current?.length) return "N/A"
  const prevAvg = prev.reduce((a, b) => a + parseFloat(b[metric?.metricKey]), 0) / prev.length
  const currentAvg = current.reduce((a, b) => a + parseFloat(b[metric?.metricKey]), 0) / current.length
  const diff = parseFloat(currentAvg) - parseFloat(prevAvg)
  const diffPercentage = (diff / prevAvg) * 100
  return `${formatNumberThousandSeparatedWithoutCurrency(diffPercentage)}%`
}

const parseValueType = (data, config) => {
  if (config?.type === "number") {
    return formatNumberThousandSeparatedWithoutCurrency(
      data[config?.metricKey]
    )
  }
  if (config?.type === "time") {
    const secondsValue = data[config?.metricKey]
    const date = new Date(secondsValue * 1000);
    const [hours, mins, seconds] = date.toISOString().slice(11, 19).split(":");
    return `${hours !== "00" ? hours + "h :" : ""}${mins}m : ${seconds}s`
  }
  return data[config?.metricKey]
}

const parseValueForCurrent = (data, config, dataMap) => {
  if (!data?.length || !config) return "";
  const current = data.filter(item => item[config?.prevCurrentKey] === "Current")
  if (!current?.length) return "N/A";
  if (dataMap?.type === "averageTime") {
    const average = current.reduce((acc, item) => acc + item[dataMap?.metricKey], 0) / current.length
    return parseSecondsForLabel(average)
  }
  if (dataMap?.type === "averageDays") {
    const average = current.reduce((acc, item) => acc + item[dataMap?.metricKey], 0) / current.length
    const days = parseInt(average / 24)
    const hours = parseInt(average % 24)
    return `${days}d, ${hours}hrs`
  }
  if (dataMap?.type === "averagePercentage") {
    const average = current.reduce((acc, item) => acc + item[dataMap?.metricKey], 0) / current.length
    return `${formatNumberThousandSeparatedWithoutCurrency(average)}%`
  }
  if (dataMap?.type === "number") {
    return formatNumberThousandSeparatedWithoutCurrency(data[0]?.[dataMap?.metricKey])
  }
  if (dataMap?.type === "currency") {
    return formatUAData({
      value: data[0]?.[dataMap?.metricKey],
      currency: "usd",
      column: dataMap?.metricKey
    })
  }
}

export const parseData = (data, config, uiConfig) => {
  if (!data?.length || !config) return null;
  if (!config?.parseDiffFromPrevious) {
    let dataObj = null;
    if (!!config?.singleRecord) {
      dataObj = config.recordPosition === "first" ? data?.[0] : data?.at(-1);
    }
    else {
      dataObj = data?.at(-1);
    }
    if (!dataObj) {
      return null;
    }
    const parsedData = config?.dataConfig.map((item) => ({
      title: item?.title || "",
      value: parseValueType(dataObj, item) || "N/A",
      description: getDescription(dataObj, {
        ...item,
        descriptionDefaultText: config.descriptionDefaultText,
        descriptionSuffix: config.descriptionSuffix,
      }),
      icon: item?.icon || "",
      diffIcon:
        !!config.isDiffIconRequired &&
        getDiffIcon(
          dataObj?.[item.descriptionKey]
        ),
    }));
    return parsedData;
  }
  const current = data.filter(item => item[config?.prevCurrentKey] === "Current")
  if (!current?.length) return null
  const parsedData = config?.dataConfig.map((item) => {
    const fields = {
      title: item?.title || "",
      value: parseValueForCurrent(data, config, item) || "N/A",
      icon: item?.icon || "",
      diff: getDiffValue(data, config, item),
      diffValue: getDiffValue(data, config, item),
      diffPercentage: getDiffPercentage(data, config, item),
    }
    const chart = constructChart(data, config, item, uiConfig)
    return {
      ...fields,
      ...getDesciptionFields(fields, item),
      chart
    }
  });
  return parsedData
};

const isDataNull = ({ data, config }) => {
  if (!data?.length || !config) return true
  if (data?.every(item => !item[config?.metricKey])) return true

  return false
}

export const constructChart = (data, config, dataMap, uiConfig) => {
  const current = data.filter(item => item[config?.prevCurrentKey] === "Current")
  const previous = data.filter(item => item[config?.prevCurrentKey] === "Previous")
  if (!current?.length || !previous?.length) return null
  const isNull = isDataNull({ data, config: dataMap })
  if (isNull) return null;

  return {
    "chart": {
      "type": "spline",
      "height": getChartHeight(uiConfig?.width, config, 70, 70, 70),
      width: 100
    },
    "credits": {
      "enabled": false
    },
    "title": {
      "text": ""
    },
    "yAxis": {
      min: 0,
      "title": {
        "enabled": false
      },
      "visible": false,
      "labels": {
        "enabled": false
      }
    },
    "xAxis": [
      {
        "type": "datetime",
        "tickLength": 0.8,
        labels: {
          enabled: false
        }
      }
    ],
    "tooltip": {
      enabled: false
    },
    "legend": {
      "enabled": false
    },
    "plotOptions": {
      "spline": {
        "marker": {
          "enabled": false
        }
      },
      "series": {
        "label": {
          "enabled": false
        }
      }
    },
    "series": [
      {
        "name": "Conversion percentage",
        "data": current.map(item => ({
          x: Date.parse(item[config.xAxisKey]),
          y: parseFloat(item[dataMap.metricKey])
        })),
        "color": gradient
      }
    ]
  }
};