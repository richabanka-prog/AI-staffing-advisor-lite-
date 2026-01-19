import { formatDiff } from "../../../utils/formatters";
import { formatUAData, getCurrencyKey, getDiffValue } from "../../../utils/helpers";

export const parseOverviewData = (data, config) => {
  if (!data) return []
  const currencyKey = getCurrencyKey([data]);
  return config?.metrics?.map(item => {
    const diffValue = getDiffValue(data[item?.diffKey]);
    const fields = {
      title: item?.title || "",
      value: formatUAData({
        column: item.key,
        value: data[item?.key],
        currency: currencyKey,
        minDecimalNo: item?.showDecimal ? 2 : 0,
      }),
      // subMetricValue: getSubMetricValue({
      //   column: item?.subMetricKey,
      //   value: data[item?.subMetricKey] * 100 || 0,
      //   suffix: item?.subMetricSuffix,
      //   type: item?.subMetricType,
      // }),
      // actualValue: getActualValue({
      //   column: item.metricKey,
      //   value: data[item?.metricKey],
      //   currency: currencyKey,
      //   minDecimalNo: item?.showDecimal ? 2 : 0,
      // }),
      icon: item?.icon || item.title.toLowerCase()
    }
    return {
      ...fields,
      diff: formatDiff({
        diff: diffValue,
        type: item?.diffType,
      })
    }
  }) || []
};

export const getStats = (data, config) => {
  if (!config?.parseDiffFromPrevious) {
    const currentData = data?.filter(item => item[config?.prevCurrentKey] === "Current")
    if (!currentData?.length) return null;
    return currentData?.[0];
  }
  if (data.length === 1) {
    return data[0];
  }
  return data[1];
};

export const getActualValue = ({
  column,
  value,
}) => {
  // edge case for time
  if (column.toLocaleLowerCase().includes("time") && !!value) {
    return parseSecondsForLabel(value)
  }
  return value;
}