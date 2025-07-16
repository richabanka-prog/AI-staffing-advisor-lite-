import React from "react";
import { formatNumberThousandSeparatedWithoutCurrency } from "../../../../utils/helpers";
import { RightAlign, CardTag } from "./styles";
import { SIMPLE_TABLE_WIDGET_COLUMN_SIZE } from "../../../../constants/AppConstants";

export const getColumns = (data) => {
  if (!data || !data?.columns) return [];
  return data.columns.map((col, index) => ({
    header: col,
    accessorFn: (row) => row[col],
    id: `${JSON.stringify(col)}`,
    backgroundColor: "#F9FAFB",
    cell: (cell) => {
      if (col === "Risk Score") return <CardTag color="red">{cell.getValue()}</CardTag>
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