import {
  formatNumberThousandSeparatedWithoutCurrency,
  formatUAData,
  getCurrencyKey,
} from "../../../../utils/helpers";

export const getTitle = (column, metricFilter) => {
  if(column.filterType === "metricFilter" && column.display === "dynamicTitle") {
      return metricFilter.display;
  }
  return column.display;
}

const getDesciptionFields = (value, column) => {
  if (value === 0) {
    return {
      description: "No change",
    };
  } else if (value === "N/A") {
    return {
      description: "No data available",
    };
  } else if (!!value) {
    const img = value >= 0 ? "greenUp" : "redDown";
    return {
      diffIcon: img,
      description:
        column?.diffType === "percentage"
          ? `${formatNumberThousandSeparatedWithoutCurrency(
              value * 100,
              "standard",
              1,
              2
            )}%`
          : `${formatNumberThousandSeparatedWithoutCurrency(
              value,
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

export const getDataValue = (dataItem, column, metricFilter) => {
  if (column.filterType === "metricFilter") {
    const targetKey = column.targetKey;
    const valueKey = column.valueKey;
    return dataItem[metricFilter[targetKey]][metricFilter[valueKey]];
  }
  return dataItem[column.targetKey][column.valueKey] || 0;
};

const getDescription = (value, column) => {
  if (column.type === "string") {
    return {
      description: value,
    };
  }
  if (column.type === "number") {
    return {
      description: formatNumberThousandSeparatedWithoutCurrency(
        value,
        "standard",
        0,
        0
      ),
    };
  }
  if (column.type === "diff") {
    return getDesciptionFields(value, column);
  }
};

export const filterData = (data , config , metricFilter, countryFilter) => {
  if (!data?.length || !config || !metricFilter || !countryFilter) return [];
  const countryData = data.filter(
    (item) => item[config.countryTargetKey].value === countryFilter.display
  );
  const sorted = countryData.sort(
    (a, b) =>
      b[metricFilter.targetKey][metricFilter.valueKey] -
      a[metricFilter.targetKey][metricFilter.valueKey]
  );
  const currentSorted = config?.isPrevCurrent
    ? sorted.filter(
        (item) =>
          item[config?.prevCurrentTargetKey][config?.prevCurrentValueKey] ===
          "Current"
      )
    : sorted;
  return currentSorted;
}

const getTotalProgressValue = (data , config , metricFilter, countryFilter) => {
  const filteredData = filterData(data , config , metricFilter, countryFilter);
  const progressValueColumn = config?.legendsTableColumns.find(column => column.isProgressValue);
  const progressValue = filteredData.reduce((acc, item) => {
    return acc + getDataValue(item, progressValueColumn, metricFilter);
  }, 0);
  return progressValue;
}

export const getTotalData = (data , config , metricFilter, countryFilter) => {
  const filteredData = filterData(data , config , metricFilter, countryFilter);
  const totalProgressValue = getTotalProgressValue(filteredData , config , metricFilter, countryFilter);
  const totalData = config?.legendsTableColumns.map((column) => {
    if (column.type === "string") {
      // For string columns
      return {
        description: "Total",
        width: column.columnWidth,
        textAlign: column.textAlign,
      };
    } 
    if(column.type === "diff"){
      const countryData = data.filter(item => item?.[config.countryTargetKey][config.countryValueKey] === countryFilter.display);
      const currentData = countryData.filter(item => item?.[config.prevCurrentTargetKey][config.prevCurrentValueKey] === "Current");
      const previousData = countryData.filter(item => item?.[config.prevCurrentTargetKey][config.prevCurrentValueKey] === "Previous");
      const progressValueColumn = config?.legendsTableColumns.find(column => column.isProgressValue);
      const current = currentData.reduce((acc, item) => {
        return acc + getDataValue(item, progressValueColumn, metricFilter) || 0;
      }, 0);
      const previous = previousData.reduce((acc, item) => {
        return acc + getDataValue(item, progressValueColumn, metricFilter) || 0;
      }, 0);
      const diffValue = previous !== 0 ? (current - previous) / previous : null;
      return {
        width: column.columnWidth,
        textAlign: column.textAlign,
        ...getDescription(diffValue, column),
      };
    }
    else {
      // For number columns
      const totalValue = filteredData.reduce((acc, item) => {
        return acc + getDataValue(item, column, metricFilter);
      }, 0);
      return {
        width: column.columnWidth,
        textAlign: column.textAlign,
        ...getDescription(totalValue, column),
      };
    }
  });
  return [
    {
      rowData: totalData,
      progressValue: 100,
    },
  ];
}

export const parseLegendData = ({
  data,
  config,
  metricFilter,
  countryFilter,
}) => {
  const filteredData = filterData(data , config , metricFilter, countryFilter);
  const totalProgressValue = getTotalProgressValue(filteredData , config , metricFilter, countryFilter);
  const legendData = filteredData.map((item) => {
    const rowData = config?.legendsTableColumns.map((column) => {
      const value = getDataValue(item, column, metricFilter);
      return {
        width: column.columnWidth,
        textAlign: column.textAlign,
        ...getDescription(value, column),
      };
    });
    const progressValueColumn = config?.legendsTableColumns.find(column => column.isProgressValue);
    const progressValue = getDataValue(item , progressValueColumn, metricFilter) / totalProgressValue * 100;
    return {
      rowData,
      progressValue,
    };
  });
  return legendData;
};