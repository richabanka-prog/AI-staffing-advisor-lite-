import { getIconUrl } from "../../../constants/ApiRoutes";
import { convertNegativePercentageToPositive, formatUAData, getCurrencyKey, formatNumberThousandSeparatedWithoutCurrency } from "../../../utils/helpers";

const getDesciptionFields = (config , item) => {
  if(item.diffValue === null){
    return {
      description: "No data available"
    }
  }
  else if (item.diffValue === 0) {
    return {
      description: "No change from previous period",
    };
  } else if (!!item.diffValue) {
    const isNormalDiff = config?.diffType === "normal"
    const img = item.diffValue >= 0 ? getIconUrl(isNormalDiff ? "greenUp" : "redUp") : getIconUrl(isNormalDiff ? "redDown" : "greenDown");
    return {
      descriptionImgSrc: img,
      description: `${convertNegativePercentageToPositive(
        item.diffPercentage
      )} from previous period`
    }
  }
}

const getDiffValue = (data, config, metric) => {
  const prev = data.find(item => item[config?.prevCurrentTargetKey]?.[config?.prevCurrentValueKey] === "Previous")
  if (!prev) return 0
  const current = data.find(item => item[config?.prevCurrentTargetKey]?.[config?.prevCurrentValueKey] === "Current")
  const diff = parseInt(current[metric?.metricTargetKey]?.[metric?.metricValueKey]) - parseInt(prev[metric?.metricTargetKey]?.[metric?.metricValueKey])
  return diff
}

const getDiffPercentage = (data, config, metric) => {
  const prev = data.find(item => item[config?.prevCurrentTargetKey]?.[config?.prevCurrentValueKey] === "Previous")
  if (!prev) return "N/A"
  const current = data.find(item => item[config?.prevCurrentTargetKey]?.[config?.prevCurrentValueKey] === "Current")
  const diff = parseInt(current[metric?.metricTargetKey]?.[metric?.metricValueKey]) - parseInt(prev[metric?.metricTargetKey]?.[metric?.metricValueKey])
  const prevValue = parseInt(prev[metric?.metricTargetKey]?.[metric?.metricValueKey])
  const diffPercentage = (diff / prevValue) * 100
  return `${formatNumberThousandSeparatedWithoutCurrency(diffPercentage)}%`
}

const getCurrentMetricValue = (data, config, metric) => {
  const current = data.find(item => item[config?.prevCurrentTargetKey]?.[config?.prevCurrentValueKey] === "Current")
  return current?.[metric?.metricTargetKey]?.[metric?.metricValueKey] || 0
}

export const parseOverviewData = (data, config) => {
  if (!data || !config) return []
  if (!config?.parseDiffFromPrevious) {
    const currencyKey = getCurrencyKey([data]);
    return config?.metrics?.map(item => {
      const fields = {
        title: item?.title || "",
        diffValue: data[item?.diffTargetKey]?.[item?.diffValueKey],
        diffPercentage: `${formatNumberThousandSeparatedWithoutCurrency(
          data[item?.diffTargetKey]?.[item?.diffValueKey] * 100
        )}%`,
        diff:
          data[item?.diffTargetKey]?.[item?.diffValueKey] ||
          "No change from previous period",
        icon: item?.icon || item.title.toLowerCase(),
        value: formatUAData({
          column: item.title,
          value: item?.parseInt
            ? Math.round(data[item?.metricTargetKey]?.[item?.metricValueKey])
            : data[item?.metricTargetKey]?.[item?.metricValueKey] || 0,
          currency: currencyKey,
          minDecimalNo: item?.parseInt ? 0 : 2,
        }),
      };
      return {
        ...fields,
        ...getDesciptionFields(config, fields)
      }
    }) || []
  }
  const currencyKey = getCurrencyKey(data);
  return config?.metrics?.map(item => {
    const fields = {
      title: item?.title || "",
      diffValue: getDiffValue(data, config, item),
      diffPercentage: getDiffPercentage(data, config, item),
      diff: getDiffValue(data, config, item) || "No change from previous period",
      icon: item?.icon || item.title.toLowerCase(),
      value: formatUAData({
        column: item.title,
        value: getCurrentMetricValue(data, config, item),
        currency: currencyKey,
        minDecimalNo: item?.showDecimal ? 2 : 0,
      })
    }
    return {
      ...fields,
      ...getDesciptionFields(config, fields)
    }
  }) || []
};

export const getStats = (data, config) => {
  if (!data?.length || !config) return null
  if (config?.prevCurrentTargetKey) {
    const currentData = data.find(
      (item) =>
        item[config?.prevCurrentTargetKey][config?.prevCurrentValueKey] ===
        "Current"
    );
    if (!currentData) {
      return null;
    }
  }
  if (!config?.parseDiffFromPrevious) {
    if (data.length === 1) {
      return data[0];
    }
    return data[1];
  }
  return data
};
