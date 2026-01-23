import { formatNumberThousandSeparatedWithoutCurrency } from "../../../utils/helpers";

const parseFlatData = (data, config) => {
  if (!data?.length || !config?.stats) return null;
  
  const item = data[0];
  
  const stats = config.stats.map(statConfig => {
    const sum = statConfig.breakup.reduce((acc, brItem) => {
      return acc + parseFloat(item[brItem.key] || 0);
    }, 0);
    
    const breakup = statConfig.breakup.map(({ label, key }) => {
      const value = parseFloat(item[key] || 0);
      return {
        label,
        labelValue: formatNumberThousandSeparatedWithoutCurrency(value, "standard", 0, 0),
        value: formatNumberThousandSeparatedWithoutCurrency((value / sum) * 100, "standard", 0, 0),
        removePercentage: true,
      };
    });
    
    return {
      label: statConfig.label,
      value: formatNumberThousandSeparatedWithoutCurrency(item[statConfig.totalKey] || sum),
      breakup
    };
  });
  
  return stats;
};

const parseNestedData = (data, config) => {
  if (!data?.length || !config) return null;

  const stats = data.map(item => {
    const label = item[config.labelTargetKey][config.labelValueKey];
    const sum = config.breakupDataMap.reduce((acc, brItem) => {
      return acc + parseFloat(item[brItem.dataTargetKey][brItem.dataValueKey]);
    }, 0);
    const breakup = config.breakupDataMap.map(({ label, dataTargetKey, dataValueKey }) => {
      return {
        label,
        labelValue: formatNumberThousandSeparatedWithoutCurrency(item[dataTargetKey][dataValueKey], "standard", 0, 0),
        value: formatNumberThousandSeparatedWithoutCurrency((item[dataTargetKey][dataValueKey] / sum) * 100, "standard", 0, 0),
        removePercentage: true,
      };
    });
    return {
      label,
      value: formatNumberThousandSeparatedWithoutCurrency(sum),
      breakup
    };
  });

  return stats;
};

export const parseData = (data, config) => {
  if (!data?.length || !config) return null;

  if (config.dataType === "flat") {
    return parseFlatData(data, config);
  }
  
  return parseNestedData(data, config);
};
