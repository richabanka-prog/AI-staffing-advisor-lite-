import {
  convertNegativePercentageToPositive,
  formatUAData,
  formatNumberThousandSeparatedWithoutCurrency,
} from "../../../../../utils/helpers";
import { parseDaysForLabel } from "../../../../../utils/dateHelpers";

const getTrendType = ({ diffValue, isReverse, isTime }) => {
  if (diffValue === 0) return "neutral";
  const isPositive = diffValue > 0;
  if (isReverse) {
    if (isTime) {
      return isPositive ? "positiveTime" : "negativeTime";
    }
    return isPositive ? "negative" : "positive";
  }
  return isPositive ? "positive" : "negative";
};

const getDescriptionFields = ({ diff, diffValue, isReverse, isTime }) => {
  if (diffValue === 0) {
    return {
      change: "No change from last month",
      trendType: "neutral",
    };
  }

  if (diffValue !== null && diffValue !== undefined) {
    const trendType = getTrendType({ diffValue, isReverse, isTime });

    return {
      change: `${convertNegativePercentageToPositive(diff)} from last month`,
      trendType,
    };
  }

  return { change: "", trendType: "neutral" };
};

const getFormattedValue = ({ value, metricKey, suffix, type }) => {
  if (value === null || value === undefined) return "N/A";

  if (type === "days") {
    return parseDaysForLabel(value);
  }

  if (suffix) {
    const formattedNum = formatNumberThousandSeparatedWithoutCurrency(value);
    return `${formattedNum} ${suffix}`;
  }
  return formatUAData({
    column: metricKey,
    value,
  });
};

export const parseData = ({ data, config }) => {
  if (!data?.length || !config?.metrics) return [];

  const currentData = data.find((item) => item["Prev Current"] === "Current");
  if (!currentData) return [];

  return config.metrics.map((metric) => {
    const value = currentData[metric.metricKey];
    const diff = currentData[metric.diffKey];
    const diffValue = diff ? parseFloat(diff.toString().replace("%", "")) : 0;

    const formattedValue = getFormattedValue({
      value,
      metricKey: metric.metricKey,
      suffix: metric.suffix,
      type: metric.type,
    });

    const descriptionFields = getDescriptionFields({
      diff,
      diffValue,
      isReverse: metric.diffType === "reverse",
      isTime: metric.type === "days",
    });

    return {
      title: metric.title,
      value: formattedValue,
      showTrend: metric.showTrend,
      showIcon: metric.showIcon,
      ...descriptionFields,
    };
  });
};

export const getTrendIcon = (trendType) => {
  switch (trendType) {
    case "positive":
      return "greenUp";
    case "negative":
      return "redDown";
    case "positiveTime":
      return "redUp";
    case "negativeTime":
      return "greenDown";
    default:
      return null;
  }
};
