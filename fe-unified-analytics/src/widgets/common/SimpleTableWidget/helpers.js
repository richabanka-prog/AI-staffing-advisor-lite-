import React from "react";
import { formatNumberThousandSeparatedWithoutCurrency } from "../../../utils/helpers";
import { RightAlign } from "./styles";

const NUMBER_TYPES = ["number", "percentage"];

export const getColumns = (data, config) => {
  if (!data?.length || !config || !config?.columns) return [];

  return config.columns.map((col) => ({
    header: NUMBER_TYPES.includes(col.type) ? (
      <RightAlign>{col.title}</RightAlign>
    ) : (
      col.title
    ),
    accessorFn: (row) => row[col.dataTargetKey][col.dataValueKey],
    id: `${JSON.stringify(col)}`,
    backgroundColor: "#F9FAFB",
    cell: (cell) => {
      if (!cell.getValue() && cell.getValue() !== 0) {
        if (NUMBER_TYPES.includes(col?.type)) {
          return <RightAlign>-</RightAlign>;
        }
        return "-";
      }
      if (!NUMBER_TYPES.includes(col?.type)) return cell.getValue();
      let formatted = `${formatNumberThousandSeparatedWithoutCurrency(
        cell.getValue()
      )}`;
      if (col.type === "percentage") {
        formatted += "%";
      }
      return <RightAlign>{formatted}</RightAlign>;
    },
    sortingFn: "alphanumeric",
  }));
};
