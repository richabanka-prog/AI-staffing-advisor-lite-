import { renderToStaticMarkup } from "react-dom/server";

import ChartTooltip from "../../../components/common/ChartTooltip";

import {
  formatNumberThousandSeparated,
  formatNumberThousandSeparatedWithoutCurrency,
  formatUAData,
  getCurrencyKey,
  getDiffValue as getDiffValueHelper,
} from "../../../utils/helpers";
import { formatDateForWidget } from "../../../utils/dateHelpers";
import { formatDiff } from "../../../utils/formatters";

const gradient = {
  linearGradient: { x1: 0, x2: 0, y1: 0, y2: 1 },
  stops: [
    [0, "#F57850"],
    [1, "#89CB8C"],
  ],
};

const calculateAggregatedValue = (data, dataMap) => {
  const numKeySum = data.reduce((acc, item) => acc + item[dataMap?.numKey], 0)
  const denKeySum = data.reduce((acc, item) => acc + item[dataMap?.denKey], 0)
  return denKeySum > 0 ? numKeySum / denKeySum * dataMap?.multiplyValue : "N/A"
}

const calculateWeightedAverage = (data, metric) => {
  if (!data?.length) return 0
  const weightedSum = data.reduce((acc, item) => acc + (parseFloat(item[metric?.key]) * parseFloat(item[metric?.weightedKey])), 0)
  const totalWeight = data.reduce((acc, item) => acc + parseFloat(item[metric?.weightedKey]), 0)
  return totalWeight > 0 ? weightedSum / totalWeight : 0
}

const getDiffValue = (data, config, metric) => {
  const prev = data.filter(item => item[config?.prevCurrentKey] === "Previous")
  const current = data.filter(item => item[config?.prevCurrentKey] === "Current")
  if (!current?.length) return 0
  if (metric?.parseType === "calculate") {
    const prevValue = calculateAggregatedValue(prev, metric)
    const currentValue = calculateAggregatedValue(current, metric)
    const diff = parseFloat(currentValue) - parseFloat(prevValue)
    return isNaN(diff) ? "N/A" : diff
  }
  if (metric?.parseType === "weightedAverage") {
    const prevValue = calculateWeightedAverage(prev, metric)
    const currentValue = calculateWeightedAverage(current, metric)
    const diff = currentValue - prevValue
    return isNaN(diff) ? "N/A" : diff
  }
  const prevAvg = prev.reduce((a, b) => a + parseFloat(b[metric?.key]), 0) / prev.length
  const currentAvg = current.reduce((a, b) => a + parseFloat(b[metric?.key]), 0) / current.length
  const diff = parseFloat(currentAvg) - parseFloat(prevAvg)
  return isNaN(diff) ? "N/A" : diff
}

const getDiffPercentage = (data, config, metric) => {
  const prev = data.filter(item => item[config?.prevCurrentKey] === "Previous")
  const current = data.filter(item => item[config?.prevCurrentKey] === "Current")
  if (!current?.length) return "N/A"
  if (metric?.parseType === "calculate") {
    const prevValue = calculateAggregatedValue(prev, metric)
    const currentValue = calculateAggregatedValue(current, metric)
    const diff = parseFloat(currentValue) - parseFloat(prevValue)
    const diffPercentage = (diff / prevValue) * 100
    return `${formatNumberThousandSeparatedWithoutCurrency(diffPercentage)}%`
  }
  if (metric?.parseType === "weightedAverage") {
    const prevValue = calculateWeightedAverage(prev, metric)
    const currentValue = calculateWeightedAverage(current, metric)
    const diff = currentValue - prevValue
    const diffPercentage = prevValue !== 0 ? (diff / prevValue) * 100 : 0
    return `${formatNumberThousandSeparatedWithoutCurrency(diffPercentage)}%`
  }
  const prevAvg = prev.reduce((a, b) => a + parseFloat(b[metric?.key]), 0) / prev.length
  const currentAvg = current.reduce((a, b) => a + parseFloat(b[metric?.key]), 0) / current.length
  const diff = parseFloat(currentAvg) - parseFloat(prevAvg)
  const diffPercentage = (diff / prevAvg) * 100
  return `${formatNumberThousandSeparatedWithoutCurrency(diffPercentage)}%`
}

const getActualValueForCurrent = (data, config, dataMap, currency = "usd") => {
  if (!data?.length || !config) return "";
  const current = data.filter(item => item[config?.prevCurrentKey] === "Current")
  if (!current?.length) return "N/A";

  // parsetype: sum, average
  let parsed = null
  if (dataMap?.parseType === "sum") {
    parsed = current.reduce((acc, item) => acc + item[dataMap?.key], 0)
  }
  if (dataMap?.parseType === "average") {
    parsed = current.reduce((acc, item) => acc + item[dataMap?.key], 0) / current.length
  }
  if (dataMap?.parseType === "weightedAverage") {
    // Weighted average: sum(value * weight) / sum(weight)
    const weightedSum = current.reduce((acc, item) => acc + (parseFloat(item[dataMap?.key]) * parseFloat(item[dataMap?.weightedKey])), 0)
    const totalWeight = current.reduce((acc, item) => acc + parseFloat(item[dataMap?.weightedKey]), 0)
    parsed = totalWeight > 0 ? weightedSum / totalWeight : 0
  }
  if (dataMap?.parseType === "calculate") {
    parsed = calculateAggregatedValue(current, dataMap)
  }

  if (dataMap?.parseType === "averageTime") {
    const average = current.reduce((acc, item) => acc + item[dataMap?.key], 0) / current.length
    parsed = parseSecondsForLabel(average)
  }
  if (dataMap?.parseType === "averageDays") {
    const average = current.reduce((acc, item) => acc + item[dataMap?.key], 0) / current.length
    const days = parseInt(average / 24)
    const hours = parseInt(average % 24)
    parsed = `${days}d, ${hours}hrs`
  }
  if (dataMap?.parseType === "averagePercentage") {
    const average = current.reduce((acc, item) => acc + item[dataMap?.key], 0) / current.length
    parsed = `${formatNumberThousandSeparatedWithoutCurrency(average)}%`
  }
  // type: number, currency
  if (dataMap?.type === "number") {
    return formatNumberThousandSeparatedWithoutCurrency(parsed, "standard", 0, 2);
  }
  if (dataMap?.type === "time") {
    return parseSecondsForLabel(parsed)
  }
  if (dataMap?.type === "percentage") {
    return `${formatNumberThousandSeparatedWithoutCurrency(parsed * 100, "standard", 0, 2)}%`
  }
  if (dataMap?.type === "currency") {
    return formatNumberThousandSeparated(
      parsed,
      currency,
      "standard",
      0,
      2
    )
  }

  return parsed
}

const getSubMetricValue = (data, config, dataMap, currency = "usd") => {
  if (!data?.length || !config) return "";
  const current = data.filter(item => item[config?.prevCurrentKey] === "Current")
  if (!current?.length) return "";
  let parsed = null
  if (dataMap?.subMetricParseType === "sum") {
    parsed = current.reduce((acc, item) => acc + item[dataMap?.subMetricKey], 0)
  }
  if (dataMap?.subMetricParseType === "average") {
    parsed = current.reduce((acc, item) => acc + item[dataMap?.subMetricKey], 0) / current.length
  }
  if (dataMap?.subMetricParseType === "weightedAverage") {
    const weightedSum = current.reduce((acc, item) => acc + (parseFloat(item[dataMap?.subMetricKey]) * parseFloat(item[dataMap?.weightedKey])), 0)
    const totalWeight = current.reduce((acc, item) => acc + parseFloat(item[dataMap?.weightedKey]), 0)
    parsed = totalWeight > 0 ? weightedSum / totalWeight : 0
  }
  if (dataMap?.subMetricType === "percentage") {
    return `${formatNumberThousandSeparatedWithoutCurrency(parsed * 100, "standard", 0, 2)}%`
  }
  return parsed || "";
}

const getSubMetricValueForTooltip = (value, dataMap) => {
  if (!value || !dataMap) return "";
  if (dataMap?.subMetricType === "percentage") {
    return `${formatNumberThousandSeparatedWithoutCurrency(value * 100, "standard", 0, 2)}%`
  }
  return value || "";
}

const parseValueForCurrent = (data, config, dataMap, currency = "usd") => {
  if (!data?.length || !config) return "";
  const current = data.filter(item => item[config?.prevCurrentKey] === "Current")
  if (!current?.length) return "N/A";

  // parsetype: sum, average, weightedAverage, calculate
  let parsed = null
  if (dataMap?.parseType === "sum") {
    parsed = current.reduce((acc, item) => acc + item[dataMap?.key], 0)
  }
  if (dataMap?.parseType === "average") {
    parsed = current.reduce((acc, item) => acc + item[dataMap?.key], 0) / current.length
  }
  if (dataMap?.parseType === "weightedAverage") {
    const weightedSum = current.reduce((acc, item) => acc + (parseFloat(item[dataMap?.key]) * parseFloat(item[dataMap?.weightedKey])), 0)
    const totalWeight = current.reduce((acc, item) => acc + parseFloat(item[dataMap?.weightedKey]), 0)
    parsed = totalWeight > 0 ? weightedSum / totalWeight : 0
  }
  if (dataMap?.parseType === "calculate") {
    parsed = calculateAggregatedValue(current, dataMap)
  }

  if (dataMap?.parseType === "averageTime") {
    const average = current.reduce((acc, item) => acc + item[dataMap?.key], 0) / current.length
    parsed = parseSecondsForLabel(average)
  }
  if (dataMap?.parseType === "averageDays") {
    const average = current.reduce((acc, item) => acc + item[dataMap?.key], 0) / current.length
    const days = parseInt(average / 24)
    const hours = parseInt(average % 24)
    parsed = `${days}d, ${hours}hrs`
  }
  if (dataMap?.parseType === "averagePercentage") {
    const average = current.reduce((acc, item) => acc + item[dataMap?.key], 0) / current.length
    parsed = `${formatNumberThousandSeparatedWithoutCurrency(average)}%`
  }
  // type: number, currency
  if (dataMap?.type === "number") {
    return formatNumberThousandSeparatedWithoutCurrency(parsed)
  }
  if (dataMap?.type === "time") {
    return parseSecondsForLabel(parsed)
  }
  if (dataMap?.type === "percentage") {
    return `${formatNumberThousandSeparatedWithoutCurrency(parsed * 100, "standard", 0, 2)}%`
  }
  if (dataMap?.type === "currency") {
    return formatUAData({
      value: parsed,
      currency,
      column: dataMap?.key
    })
  }
  return parsed
}

export const parseData = (data, config) => {
  const currency = getCurrencyKey(data)
  if (!data?.length || !config) return null;

  const current = data.filter(item => item[config?.prevCurrentKey] === "Current")
  if (!current?.length) return null
  const parsedData = config?.dataMap.map((item) => {
    const diffPercentage = getDiffPercentage(data, config, item)
    const diffValue = getDiffValueHelper(diffPercentage)
    const fields = {
      title: item?.title || "",
      value: parseValueForCurrent(data, config, item, currency) || "N/A",
      actualValue: getActualValueForCurrent(data, config, item, currency) || "N/A",
      subMetricValue: getSubMetricValue(data, config, item, currency) || "",
      icon: item?.icon || "",
      diffPercentage,
    }
    const chart = constructChart(data, config, item)
    return {
      ...fields,
      diff: formatDiff({
        diff: diffValue,
        type: item?.diffType,
      }),
      chart
    }
  });
  return parsedData
};

const isDataNull = ({ data, config }) => {
  if (!data?.length || !config) return true
  if (data?.every(item => !item[config?.key])) return true

  return false
}

const formatValueForTooltip = ({ value, dataMap, currency }) => {
  if (dataMap?.type === "currency") {
    return formatUAData({
      value,
      currency,
      column: dataMap?.title,
      type: "compact"
    })
  }
  if (dataMap?.parseType === "averageTime") {
    return parseSecondsForLabel(value)
  }
  if (dataMap?.parseType === "averageDays") {
    const days = parseInt(value / 24)
    const hours = parseInt(value % 24)
    return `${days}d, ${hours}hrs`
  }
  if (dataMap?.parseType === "averagePercentage") {
    return `${formatNumberThousandSeparatedWithoutCurrency(value)}%`
  }
}

export const constructChart = (data, config, dataMap) => {
  const current = data.filter(item => item[config?.prevCurrentKey] === "Current")
  if (!current?.length) return null
  const isNull = isDataNull({ data, config: dataMap })
  if (isNull) return null;

  const currency = getCurrencyKey(data)

  return {
    "chart": {
      "type": "areaspline",
      "height": config?.chartHeight || 70,
      "width": 120,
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
        "lineColor": "rgba(0, 0, 0, 0.12)",
        "lineWidth": 1,
        labels: {
          enabled: false
        },
        "visible": false,
      }
    ],
    tooltip: {
      enabled: true,
      useHTML: true,
      backgroundColor: "rgba(31, 31, 31, 0.9)",
      outside: true,
      formatter: function () {
        const value = formatValueForTooltip({ value: this.y, dataMap, currency })
        return renderToStaticMarkup(
          <ChartTooltip
            title={formatDateForWidget(this.x)}
            label={dataMap.title}
            value={valueToRender}
          />
        );
      },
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
        "type": "areaspline",
        "data": current.map(item => ({
          x: Date.parse(item[config.xAxisKey]),
          y: parseFloat(item[dataMap.key]),
          subValue: parseFloat(item[dataMap.subMetricKey])
        })),
        "color": gradient,
        "fillOpacity": 0.3,
        "lineWidth": 2,
        "marker": {
          "enabled": current?.length === 1,
          "radius": 2,
          "symbol": 'circle',
        },
        fillColor: {
          linearGradient: { x1: 0, y1: 0, x2: 0, y2: 1 },
          stops: [
            [0, 'rgba(255, 0, 0, 0.3)'],
            [1, 'rgba(0, 255, 0, 0)']
          ]
        },
      }
    ]
  }
};