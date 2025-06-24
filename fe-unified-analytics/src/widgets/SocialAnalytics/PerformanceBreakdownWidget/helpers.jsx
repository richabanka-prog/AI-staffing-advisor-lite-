import React from 'react';

import { RightAlign } from "./styles";

import DiffCell from "./DiffCell";

import {
  formatNumberThousandSeparated, formatNumberThousandSeparatedWithoutCurrency, getCurrencyKey
} from "../../../utils/helpers";

const NUMBER_TYPES = ["number", "percentage", "currency"];

export const getColumns = (config, data) => {
  if (!config?.columns?.length || !data?.length) return [];

  const currency = getCurrencyKey(data)

  return config?.columns?.map((col) => ({
    header: () => {
      if (NUMBER_TYPES.includes(col.type)) {
        return <RightAlign>{col.title}</RightAlign>
      }
      return col.title
    },
    accessorFn: (row) => row[col.key],
    id: `${JSON.stringify(col)}`,
    backgroundColor: "#F9FAFB",
    cell: (cell) => {
      if (!cell.getValue() && cell.getValue() !== 0) {
        if (NUMBER_TYPES.includes(col?.type)) {
          return <RightAlign>-</RightAlign>;
        }
        return "-";
      }
      if (col.shouldShowDiff) {
        return <DiffCell data={cell.row.original} config={col} />
      }
      if (!NUMBER_TYPES.includes(col?.type)) return cell.getValue();
      let formatted = `${formatNumberThousandSeparatedWithoutCurrency(
        cell.getValue()
      )}`;
      if (col.type === "currency") {
        formatted = formatNumberThousandSeparated(cell.getValue(), currency, "standard", 2, 2, "-");
      }
      if (col.type === "percentage") {
        formatted += "%";
      }
      return <RightAlign>{formatted}</RightAlign>;
    },
    sortingFn: "alphanumeric",
  }));
};
