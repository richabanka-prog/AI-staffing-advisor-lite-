import React from 'react';

import { RightAlign } from "./styles";

import DiffCell from "./DiffCell";

import {
  formatNumberThousandSeparated, formatNumberThousandSeparatedWithoutCurrency, getCurrencyKey
} from "../../../utils/helpers";
import CampaignCell from './CampaignCell';

const NUMBER_TYPES = ["number", "percentage", "currency"];

export const getColumns = (config, data, selectedFilter) => {
  if (!config?.columns?.length || !data?.length) return [];

  const currency = getCurrencyKey(data)

  return config?.columns?.map((col) => ({
    header: () => {
      if (col.title.includes("$$")) {
        return selectedFilter?.entity?.value
      }
      if (NUMBER_TYPES.includes(col.type)) {
        return <RightAlign>{col.title}</RightAlign>
      }
      return col.title
    },
    accessorFn: (row) => {
      if (col.key.includes("$$")) {
        return row[selectedFilter?.entity?.value];
      }
      return row[col.key];
    },
    id: col.key.includes("$$") ? selectedFilter?.entity?.value || `${JSON.stringify(col)}` : `${JSON.stringify(col)}`,
    backgroundColor: "#F9FAFB",
    cell: (cell) => {
      if (col.key.includes("$$")) {
        if(selectedFilter?.value === "Campaign") {
          return <CampaignCell value={cell.row.original[selectedFilter?.entity?.value]}/>
        }
        return cell.row.original[selectedFilter?.entity?.value]
      }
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
        formatted = (() => {
          if (typeof cell.getValue() === "number") {
            formatted = `${formatted}%`
          }
          const value = +cell.getValue()?.split("%")?.[0] || 0
          formatted = `${formatNumberThousandSeparatedWithoutCurrency(value)}%`
          return formatted
        })()
      }
      return <RightAlign>{formatted}</RightAlign>;
    },
    sortingFn: "alphanumeric",
  }));
};
