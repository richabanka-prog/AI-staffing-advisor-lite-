import React from "react";
import { formatNumberThousandSeparatedWithoutCurrency } from "../../../../utils/helpers";
import { RightAlign } from "./styles";
import { SIMPLE_TABLE_WIDGET_COLUMN_SIZE } from "../../../../constants/AppConstants";

export const getColumns = (data) => {
  if (!data || !data?.columns) return [];
  return data.columns.map((col, index) => ({
    header: ["Sourcer", "Department"].includes(col) ? col : <RightAlign>{col}</RightAlign>,
    accessorFn: (row) => row[index],
    id: `${JSON.stringify(col)}`,
    backgroundColor: "#F9FAFB",
    cell: (cell) => {
      let formatted = cell.getValue();
      if (index === 0) return formatted
      if ([5, 8, 9].includes(index)) return <RightAlign>{formatted}</RightAlign>
      if (typeof formatted === "number") {
        formatted = `${formatNumberThousandSeparatedWithoutCurrency(
          cell.getValue()
        )}`
        return <RightAlign>{formatted}</RightAlign>;
      }
      return formatted;
    },
    sortingFn: "alphanumeric",
    size: col.type === "number" ? col.size || SIMPLE_TABLE_WIDGET_COLUMN_SIZE.NUMBER : "auto",
  }));
};
