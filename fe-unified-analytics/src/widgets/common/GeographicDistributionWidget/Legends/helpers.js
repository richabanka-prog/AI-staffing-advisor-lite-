import { CURRENCY_KEYS } from "../../../../constants/AppConstants";
import { formatDiff } from "../../../../utils/formatters";
import {
  formatNumberThousandSeparated,
  formatNumberThousandSeparatedWithoutCurrency,
  formatUAData,
  getCurrencyKey,
  getDiffValue,
} from "../../../../utils/helpers";

export const getTitle = (column, metricFilter) => {
  if (column.filterType === "metricFilter" && column.display === "dynamicTitle") {
    return metricFilter.display;
  }
  return column.display;
};

const getPercentageValue = (str) => {
  if (!str) return null;
  if (typeof str === "number") return str * 100;
  const cleaned = str.replace("%", "");
  const value = parseInt(cleaned, 10);
  return isNaN(value) ? null : value;
};

const getDesciptionFields = (value, column, metricFilter) => {
  if (value === 0) {
    return {
      description: "No change",
    };
  } else if (value === "N/A") {
    return {
      description: "No data available",
    };
  } else if (!!value) {
    const percentageValue = column?.diffType === "percentage" ? getPercentageValue(value) : value;
    const img = (() => {
      if (
        metricFilter?.type === "currency" &&
        !metricFilter?.display?.toLowerCase().includes("spend")
      ) {
        return percentageValue >= 0 ? "redUp" : "greenDown";
      }
      if (metricFilter?.type === "currency") {
        return percentageValue >= 0 ? "greenUp" : "redDown";
      }
      return percentageValue >= 0 ? "greenUp" : "redDown";
    })();

    percentageValue >= 0
      ? metricFilter?.type === "currency"
        ? "redUp"
        : "greenUp"
      : metricFilter?.type === "currency"
        ? "greenDown"
        : "redDown";
    return {
      diffIcon: img,
      description:
        column?.diffType === "percentage"
          ? `${formatNumberThousandSeparatedWithoutCurrency(
              Math.abs(percentageValue),
              "standard",
              1,
              2
            )}%`
          : `${formatNumberThousandSeparatedWithoutCurrency(
              Math.abs(percentageValue),
              "standard",
              0,
              0
            )}`,
    };
  }
  return {
    description: "N/A",
  };
};

export const getDataValue = (dataItem, column, metricFilter, isPercentage = false) => {
  if (column.filterType === "metricFilter") {
    const metricKey = column.key;
    const isPercentageKey = metricFilter?.type === "percentage";
    if (isPercentageKey) {
      return !isPercentage
        ? dataItem[`${metricFilter[metricKey]}_converted`]
        : dataItem[metricFilter[metricKey]];
    }
    return dataItem[metricFilter.key];
  }
  return dataItem[column.key] || 0;
};

const getDescription = (value, column, metricFilter, currencyKey, data) => {
  if (column.type === "string") {
    return {
      description: value,
    };
  }
  if (column.type === "number") {
    if (typeof value !== "number" && !!value) return { description: value };
    const formatted = formatNumberThousandSeparatedWithoutCurrency(value, "standard", 0, 0);
    return {
      description: `${formatted}${metricFilter?.type === "percentage" ? "%" : ""}`,
    };
  }
  if (column.type === "dynamic") {
    if (typeof value !== "number" && !!value) {
      return { description: value };
    }

    const currentMetricType = metricFilter?.type;
    if (currentMetricType === "number") {
      const formatted = formatNumberThousandSeparatedWithoutCurrency(value, "standard", 0, 0);
      return {
        description: `${formatted}${metricFilter?.type === "percentage" ? "%" : ""}`,
      };
    }
    if (currentMetricType === "currency") {
      const formatted = formatNumberThousandSeparated(value, currencyKey, "standard", 0, 0);
      return {
        description: formatted,
      };
    }
  }
  if (column.type === "diff") {
    const diffValue = getDiffValue(data?.[metricFilter?.diffKey]);
    if (!diffValue)
      return {
        description: diffValue === null ? "N/A" : "No change",
      };
    const diffDescription = formatDiff({
      diff: diffValue,
      type: metricFilter?.diffType,
    });
    return {
      diffIcon: diffDescription?.icon,
      description: !!diffValue ? `${Math.abs(diffValue)}%` : "",
    };
  }
};

export const filterData = (data, config, metricFilter, countryFilter) => {
  if (!data?.length || !config || !metricFilter || !countryFilter) return [];
  const countryData = data.filter((item) => item[config.countryKey] === countryFilter.display);
  const sorted = countryData.sort((a, b) => b[metricFilter.key] - a[metricFilter.key]);
  const currentSorted = config?.parseFromPrevious
    ? sorted.filter((item) => item[config?.prevCurrentKey] === "Current")
    : sorted;
  const filteredData = currentSorted.filter((item) => !!item[config.stateKey]);
  return filteredData;
};

const getTotalProgressValue = (data, config, metricFilter, countryFilter) => {
  const filteredData = filterData(data, config, metricFilter, countryFilter);
  const progressValueColumn = config?.legendsTableColumns?.find((column) => column.isProgressValue);

  const progressValue = filteredData.reduce((acc, item) => {
    return acc + getDataValue(item, progressValueColumn, metricFilter);
  }, 0);
  return progressValue;
};

export const getTotalData = (data, config, metricFilter, countryFilter) => {
  const filteredData = filterData(data, config, metricFilter, countryFilter);
  const totalProgressValue = getTotalProgressValue(
    filteredData,
    config,
    metricFilter,
    countryFilter
  );
  const currencyKey = getCurrencyKey(data);
  const dataWithStateAndHc = data.filter(
    (item) => !!item?.[config.stateKey] && !!item?.[config.hcKey]
  );

  const totalData = config?.legendsTableColumns.map((column) => {
    if (column.type === "string") {
      // For string columns
      return {
        description: "Total",
        width: column.columnWidth,
        textAlign: column.textAlign,
      };
    }
    if (column.type === "diff") {
      const countryData = dataWithStateAndHc.filter(
        (item) => item?.[config.countryKey] === countryFilter.display
      );
      const currentData = countryData.filter((item) => item?.[config.prevCurrentKey] === "Current");
      const previousData = countryData.filter(
        (item) => item?.[config.prevCurrentKey] === "Previous"
      );
      const progressValueColumn = config?.legendsTableColumns.find(
        (column) => column.isProgressValue
      );
      const current = currentData.reduce((acc, item) => {
        return acc + getDataValue(item, progressValueColumn, metricFilter) || 0;
      }, 0);
      const previous = previousData.reduce((acc, item) => {
        return acc + getDataValue(item, progressValueColumn, metricFilter) || 0;
      }, 0);
      const diffValue =
        previous !== 0 ? Number((((current - previous) / previous) * 100).toFixed(2)) : null;
      const descriptionFields = (() => {
        if (!diffValue)
          return {
            description: diffValue === null ? "N/A" : "No change",
          };
        const diffDescription = formatDiff({
          diff: diffValue,
          type: metricFilter?.diffType,
        });
        return {
          diffIcon: diffDescription?.icon,
          description: !!diffValue ? `${Math.abs(diffValue)}%` : "",
        };
      })();
      return {
        width: column.columnWidth,
        textAlign: column.textAlign,
        ...descriptionFields,
      };
    } else {
      // For number columns
      const totalValue = filteredData.reduce((acc, item) => {
        return acc + (getDataValue(item, column, metricFilter) || 0);
      }, 0);
      return {
        width: column.columnWidth,
        textAlign: column.textAlign,
        ...getDescription(totalValue, column, metricFilter, currencyKey),
      };
    }
  });
  return [
    {
      rowData: totalData,
      progressValue: 100,
    },
  ];
};

export const parseLegendData = ({ data, config, metricFilter, countryFilter }) => {
  const filteredData = filterData(data, config, metricFilter, countryFilter);
  const totalProgressValue = getTotalProgressValue(
    filteredData,
    config,
    metricFilter,
    countryFilter
  );
  const currencyKey = getCurrencyKey(data);

  const legendData = filteredData.map((item) => {
    const rowData = config?.legendsTableColumns.map((column) => {
      const value = getDataValue(item, column, metricFilter, true);
      return {
        width: column.columnWidth,
        textAlign: column.textAlign,
        ...getDescription(value, column, metricFilter, currencyKey, item),
      };
    });
    const progressValueColumn = config?.legendsTableColumns.find(
      (column) => column.isProgressValue
    );
    const progressValue =
      (getDataValue(item, progressValueColumn, metricFilter) / totalProgressValue) * 100;
    return {
      rowData,
      progressValue,
    };
  });
  return legendData;
};
