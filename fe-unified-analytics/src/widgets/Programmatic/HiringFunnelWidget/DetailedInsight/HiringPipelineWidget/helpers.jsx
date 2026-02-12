import React from 'react';
import { RightAlign } from "./styles";
import { formatNumberThousandSeparatedWithoutCurrency } from "../../../../../utils/helpers";
import { parseSecondsForLabel } from '../../../../../utils/dateHelpers';

export const isNullOrUndefined = (value) => {
  return value === null || value === undefined;
};

export const parseTableData = (data, config, sortOrder = []) => {
  if (!data?.length || !config?.table?.columns) return [];
  
  const stageColumn = config.table.columns[0];
  const stageKey = stageColumn?.key;
  
  // Sort data based on sortOrder if provided
  let sortedData = [...data];
  if (sortOrder.length > 0) {
    sortedData = sortedData.sort((a, b) => {
      const aIndex = sortOrder.indexOf(a[stageKey]);
      const bIndex = sortOrder.indexOf(b[stageKey]);
      // Items not in sortOrder go to the end
      if (aIndex === -1 && bIndex === -1) return 0;
      if (aIndex === -1) return 1;
      if (bIndex === -1) return -1;
      return aIndex - bIndex;
    });
  }
  
  const stageNames = sortedData.map(row => row[stageKey]);
  const metricColumns = config.table.columns.slice(1);
  const totalCandidates = sortedData.reduce((sum, row) => sum + (parseFloat(row["Candidates"]) || 0), 0);
  
  const rows = metricColumns.map(column => {
    const row = { metric: column.title };
    
    sortedData.forEach((dataRow, index) => {
      const stageName = stageNames[index];
      const value = dataRow[column.key];
      
      if (column.type === "time") {
        row[stageName] = isNullOrUndefined(value) ? "-" : parseSecondsForLabel(value);
      } else if (column.type === "number") {
        row[stageName] = isNullOrUndefined(value) ? "-" : formatNumberThousandSeparatedWithoutCurrency(value, "standard", 0, 0);
      } else if (column.type === "percentage") {
        row[stageName] = isNullOrUndefined(value) ? "-" : `${formatNumberThousandSeparatedWithoutCurrency(value, "standard", 0, 2)}%`;
      } else {
        row[stageName] = value;
      }
    });
    
    return row;
  });
  
  rows._stageNames = stageNames;
  return rows;
};

export const getColumns = ({ data, config, sortOrder = [] }) => {
  if (!data?.length || !config?.table?.columns) return [];
  
  // stageNames are already sorted in parseTableData based on sortOrder
  const stageNames = data._stageNames || [];
  
  const columns = [
    {
      header: config.table.columns[0]?.title || "Stage",
      accessorFn: (row) => row.metric,
      id: "metric",
      backgroundColor: "#F9FAFB",
      cell: (cell) => cell.getValue() || "-",
      sortingFn: "alphanumeric",
    }
  ];
  
  stageNames.forEach((stageName, index) => {
    columns.push({
      header: <RightAlign>{stageName}</RightAlign>,
      accessorFn: (row) => row[stageName],
      id: `stage_${index}`,
      backgroundColor: "#F9FAFB",
      cell: (cell) => {
        const value = cell.getValue();
        if (!value && value !== 0) return <RightAlign>-</RightAlign>;
        return <RightAlign>{value}</RightAlign>;
      },
      sortingFn: "alphanumeric",
    });
  });
  
  return columns;
};

export const parseStatsData = ({ data, config }) => {
  if (!data?.length || !config?.stats?.items) return [];
  return config.stats.items.map(item => {
    if (item?.sum) {
      return {
        title: item.title,
        value: formatNumberThousandSeparatedWithoutCurrency(data.reduce((acc, row) => acc + parseFloat(row?.[item.key] || 0), 0))
      };
    }

    return {
      title: item.title,
      value: formatNumberThousandSeparatedWithoutCurrency(data?.[0]?.[item.key] || 0)
    };
  });
};

export const getRowColorClass = (metric) => {
  switch (metric) {
    case 'Candidates':
      return 'candidates-row';
    case 'Percentage of active candidates':
      return 'percentage-row';
    case 'Average time in stage':
      return 'time-row';
    default:
      return '';
  }
};