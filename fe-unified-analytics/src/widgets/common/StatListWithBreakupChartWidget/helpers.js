import { formatNumberThousandSeparatedWithoutCurrency } from "../../../utils/helpers";

export const parseData = (data, config) => {
  if (!data?.length || !config) return null;

  if (config?.dataType === "flat") {
    const stats = config.dataMap.map((item) => {
      const label = item.label;
      const value = data[0]?.[item.key];
      const sum = item.breakup.reduce((acc, brItem) => {
        return acc + parseFloat(data[0]?.[brItem.key] || 0);
      }, 0);
      const breakup = item.breakup.map((brItem) => {
        return {
          label: brItem.label,
          labelValue: formatNumberThousandSeparatedWithoutCurrency(
            data[0]?.[brItem.key],
            "standard",
            0,
            0
          ),
          value: formatNumberThousandSeparatedWithoutCurrency(
            ((data[0]?.[brItem.key] || 0) / sum) * 100,
            "standard",
            0,
            0
          ),
          removePercentage: true,
        };
      });
      return {
        label,
        value: formatNumberThousandSeparatedWithoutCurrency(value),
        breakup,
      };
    });
    return stats;
  }

  const stats = data.map((item) => {
    const label = item?.[config.labelKey];
    const sum = config.dataMap?.reduce((acc, brItem) => {
      return acc + parseFloat(item?.[brItem.key] || 0);
    }, 0);
    const breakup = config.dataMap.map(({ label, key }) => {
      return {
        label,
        labelValue: formatNumberThousandSeparatedWithoutCurrency(item?.[key], "standard", 0, 0),
        value: formatNumberThousandSeparatedWithoutCurrency(
          ((item?.[key] || 0) / sum) * 100,
          "standard",
          0,
          0
        ),
        removePercentage: true,
      };
    });
    return {
      label,
      value: formatNumberThousandSeparatedWithoutCurrency(sum),
      breakup,
    };
  });

  return stats;
};
