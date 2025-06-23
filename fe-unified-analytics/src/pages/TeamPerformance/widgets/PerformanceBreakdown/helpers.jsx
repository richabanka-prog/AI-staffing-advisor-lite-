import React from "react";
import { formatNumberThousandSeparatedWithoutCurrency } from "../../../../utils/helpers";
import { RightAlign } from "./styles";
import { SIMPLE_TABLE_WIDGET_COLUMN_SIZE } from "../../../../constants/AppConstants";

export const getColumns = (data) => {
  if (!data || !data?.columns) return [];
  return data.columns.map((col, index) => ({
    header: col === "Department" ? col : <RightAlign>{col}</RightAlign>,
    accessorFn: (row) => row[index],
    id: `${JSON.stringify(col)}`,
    backgroundColor: "#F9FAFB",
    cell: (cell) => {
      let formatted = cell.getValue();
      if (typeof formatted === "number" || [1, 9, 10].includes(index)) {
        if (cell.row.index === data?.current_position - 1 && index === 1) {
          return <b>{formatted}</b>;
        }
        if (typeof formatted === "number") {
          formatted = `${formatNumberThousandSeparatedWithoutCurrency(
            cell.getValue()
          )}`
          return <RightAlign>{formatted}</RightAlign>;
        } else if ([9, 10].includes(index)) {
          return <RightAlign>{formatted}</RightAlign>;
        }
        return formatted
      } else {
        return formatted;
      }
    },
    sortingFn: "alphanumeric",
    size: col.type === "number" ? col.size || SIMPLE_TABLE_WIDGET_COLUMN_SIZE.NUMBER : "auto",
  }));
};
