import React from "react";
import { formatNumberThousandSeparatedWithoutCurrency } from "../../../../utils/helpers";
import { RightAlign } from "./styles";
import { SIMPLE_TABLE_WIDGET_COLUMN_SIZE } from "../../../../constants/AppConstants";

const NUMBER_TYPES = ["number", "percentage"];

const parseSeconds = (secondsValue, config) => {
  const date = new Date(secondsValue * 1000);
  const [hours, mins, seconds] = date.toISOString().slice(11, 19).split(":");
  return `${hours !== "00" ? hours + "h :" : ""}${mins}m : ${seconds}s`
}

export const getColumns = (config) => {
  if (!config || !config?.columns) return [];
  return config.columns.map((col) => ({
    header: (NUMBER_TYPES.includes(col.type) || col.alignRight) ? (
      <RightAlign>{col.title}</RightAlign>
    ) : (
      col.title
    ),
    accessorFn: (row) => row[col.dataTargetKey][col.dataValueKey],
    id: `${JSON.stringify(col)}`,
    backgroundColor: "#F9FAFB",
    cell: (cell) => {
      if (!cell.getValue() && cell.getValue() !== 0) {
        if (NUMBER_TYPES.includes(col?.type) || col.alignRight) {
          return <RightAlign>-</RightAlign>;
        }
        return "-";
      }
      if (col.type === "time") {
        const parsedValue = parseSeconds(cell.getValue(), col);
        return col.alignRight ? <RightAlign>{parsedValue}</RightAlign> : parsedValue;
      }
      if (!NUMBER_TYPES.includes(col?.type)) {
        return col.alignRight ? <RightAlign>{cell.getValue()}</RightAlign> : cell.getValue();
      }
      let formatted = `${formatNumberThousandSeparatedWithoutCurrency(
        cell.getValue()
      )}`;
      if (col.type === "percentage") {
        formatted += "%";
      }
      return <RightAlign>{formatted}</RightAlign>;
    },
    sortingFn: "alphanumeric",
    size: col.type === "number" ? col.size || SIMPLE_TABLE_WIDGET_COLUMN_SIZE.NUMBER : "auto",
  }));
};
