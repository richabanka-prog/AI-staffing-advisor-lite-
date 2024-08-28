import React from "react";

import { formatNumberThousandSeparatedWithoutCurrency } from "../../../utils/helpers";
import { RightAlign } from "./styles";

const NUMBER_TYPES = ["number", "percentage"];

const parseSeconds = (secondsValue) => {
  const minsTotal = Math.floor(secondsValue / 60);
  const hours = Math.floor(minsTotal / 60);
  const mins = Math.floor(minsTotal % 60);
  const seconds = Math.floor(secondsValue % 60);
  return `${hours !== 0 ? hours + "h :" : ""}${mins}m : ${seconds}s`
}

export const getStats = (data, config) => {
  if (!data?.length || !config) return null;
  const stats = data.reduce((acc, item) => {
    const openReq = parseInt(acc.openReq + item[config.openReqTargetKey][config.openReqValueKey])
    const activeCandidates = acc.activeCandidates + item[config.activeCandidatesTargetKey][config.activeCandidatesValueKey]
    const estimatedHire = acc.estimatedHire + (item?.[config.estimatedHireTargetKey]?.[config.estimatedHireValueKey] || 0)
    return {
      openReq,
      activeCandidates,
      estimatedHire
    }
  }, {
    openReq: 0,
    activeCandidates: 0,
    estimatedHire: 0
  })
  return {
    openReq: formatNumberThousandSeparatedWithoutCurrency(stats.openReq, "standard", 0, 0),
    activeCandidates: formatNumberThousandSeparatedWithoutCurrency(stats.activeCandidates, "standard", 0, 0),
    estimatedHire: formatNumberThousandSeparatedWithoutCurrency(stats.estimatedHire, "standard", 0, 0)
  }
}

export const parseTableData = (data, config) => {
  const rows = config.columns.map(column => {
    return [
      column.title,
      ...data.map(row => {
        const value = row[column.dataTargetKey][column.dataValueKey]
        if (column.type === "time") {
          return parseSeconds(value);
        }
        return value
      })
    ]
  })
  return rows
}

export const getColumns = (data, config) => {
  if (!config || !config?.columns || !data?.length) return [];

  const columns = data[0]

  return columns.map((col, index) => ({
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
        if (NUMBER_TYPES.includes(col?.type)) {
          return <RightAlign>-</RightAlign>;
        }
        return "-";
      }
      if (col.type === "time") {
        return parseSeconds(cell.getValue(), col);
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
