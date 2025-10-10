import React from 'react';
import { RightAlign } from "./styles";
import {
  formatNumberThousandSeparated, 
  formatNumberThousandSeparatedWithoutCurrency,
  getCurrencyKey
} from "../../../../../utils/helpers";

const NUMBER_TYPES = ["number", "percentage", "currency"];

export const parseHiringPipelineData = ({ data, config }) => {
  if (!data?.length || !config?.table?.columns) return { tableData: [], columns: [] };
  
  // Process table data - it's already in the right format
  const tableData = data;
  
  // Process columns from config using exact reference structure
  const columns = config.table.columns.map((col) => ({
    header: () => {
      if (NUMBER_TYPES.includes(col.type)) {
        return <RightAlign>{col.title}</RightAlign>;
      }
      return col.title;
    },
    accessorFn: (row) => {
      return row[col.key];
    },
    id: `${JSON.stringify(col)}`,
    backgroundColor: "#F9FAFB",
    cell: (cell) => {
      const value = cell.getValue();
      
      // Handle empty values
      if (!value && value !== 0) {
        if (NUMBER_TYPES.includes(col?.type)) {
          return <RightAlign>-</RightAlign>;
        }
        return "-";
      }
      
      // Handle different column types
      if (!NUMBER_TYPES.includes(col?.type)) {
        return value;
      }
      
      // Format numbers
      let formatted = value;
      
      if (col.type === "number") {
        formatted = formatNumberThousandSeparatedWithoutCurrency(value);
      } else if (col.type === "currency") {
        const currency = getCurrencyKey(data) || "$";
        formatted = formatNumberThousandSeparated(value, currency, "standard", 2, 2, "-");
      } else if (col.type === "percentage") {
        if (typeof value === "string" && value.includes("%")) {
          formatted = value;
        } else {
          formatted = `${formatNumberThousandSeparatedWithoutCurrency(value)}%`;
        }
      } else if (col.type === "time") {
        formatted = value; // Time values like "4 Days", "23h" are already formatted
      }
      
      return <RightAlign>{formatted}</RightAlign>;
    },
    sortingFn: "alphanumeric",
  }));
  
  return {
    tableData,
    columns
  };
};

export const parseStatsData = ({ statsData, config }) => {
  console.log({statsData, config});
  if (!statsData || !config?.stats?.items) return [];  
  return config.stats.items.map(item => {
    const value = statsData[item.key];
    let formattedValue = value;
    
    // Format based on type
    if (item.type === 'number' && typeof value === 'number') {
      formattedValue = value.toLocaleString();
    }
    
    return {
      title: item.title,
      value: formattedValue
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