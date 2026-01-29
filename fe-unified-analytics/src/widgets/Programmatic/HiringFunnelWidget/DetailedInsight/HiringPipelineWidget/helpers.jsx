import React from 'react';
import { RightAlign } from "./styles";
import {
  formatNumberThousandSeparated,
  formatNumberThousandSeparatedWithoutCurrency,
  getCurrencyKey
} from "../../../../../utils/helpers";

const NUMBER_TYPES = ["number", "percentage", "currency", "time"];

export const parseTableData = (data, config) => {
  if (!data?.length || !config?.table?.columns) return [];
  const rows = config?.table?.columns?.map(column => {
    return [
      column.title,
      ...data.map(row => {
        const value = row[column.key]
        if (column.type === "time") {
          return value;
        }
        if (column.type === "number") {
          return formatNumberThousandSeparatedWithoutCurrency(value, "standard", 0, 0);
        }
        return value
      })
    ]
  })
  return rows
}

export const getColumns = ({ data, config }) => {
  if (!data?.length || !config?.table?.columns) return []
  const columns = data[0]
  
  const columnsConfig = columns.map((col, index) => ({
    header: NUMBER_TYPES.includes(col.type) ? (
      <RightAlign>{col}</RightAlign>
    ) : (
      col
    ),
    accessorFn: (row) => row[index],
    id: `${JSON.stringify(col)}`,
    backgroundColor: "#F9FAFB",
    cell: (cell) => {
      if (!cell.getValue() && cell.getValue() !== 0) {
        return <RightAlign>-</RightAlign>;
      }
      return cell.getValue()
    },
    sortingFn: "alphanumeric",
  }));
  return columnsConfig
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