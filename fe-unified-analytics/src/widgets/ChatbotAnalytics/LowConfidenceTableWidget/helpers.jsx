import React from 'react';
import { RightAlign } from "./styles";
import { formatNumberThousandSeparatedWithoutCurrency } from "../../../utils/helpers";

export const getColumns = (config, data) => {
  if (!config?.columns?.length || !data?.length) return [];

  return config.columns.map((col) => ({
    id: JSON.stringify(col),
    header: () => col.type === "number" 
      ? <RightAlign>{col.title}</RightAlign> 
      : col.title,
    accessorFn: (row) => row[col.key],
    size: col.size || 150,
    backgroundColor: "#F9FAFB",
    sortingFn: "alphanumeric",
    cell: (cell) => {
      const value = cell.getValue();
      
      if (value === null || value === undefined) {
        return col.type === "number" ? <RightAlign>-</RightAlign> : "-";
      }

      if (col.type === "number") {
        return <RightAlign>{formatNumberThousandSeparatedWithoutCurrency(value)}</RightAlign>;
      }

      return value;
    },
  }));
};
