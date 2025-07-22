import React from "react";
import { formatNumberThousandSeparatedWithoutCurrency } from "../../../../../utils/helpers";
import { RightAlign, CardTag } from "./styles";
import { SIMPLE_TABLE_WIDGET_COLUMN_SIZE } from "../../../../../constants/AppConstants";

const COLUMNS = [
  { display: "Job Title", key: "ORDER_TITLE" },
  { display: "Risk score", key: "DIFFICULTY_SCORE" },
  { display: "Job type", key: "ORDER_TYPE" },
  { display: "Location", key: "ORDER_CITY" },
  { display: "Days open", key: "TIME_ELAPSED" },
  { display: "Time to fill", key: "NEXT_HIRE_TIME_TO_FILL_PREDICTED" },
  { display: "Fill probability (%)", key: "NEXT_HIRE_FILLED_IN_30_DAYS_PREDICTED" },
  { display: "Recruiter", key: "RECRUITER_OWNER_EMAIL" },
  // { display: "Source", key: "REGION" },
  // { display: "Stage", key: "ORDER_STATUS" },
  // { display: "Best recruiter match", key: "RECRUITER_OWNER_EMAIL" },
]

export const getColumns = (data) => {
  if (!data) return [];
  return COLUMNS.map((col, index) => ({
    header: col.display,
    accessorFn: (row) => row[col.key],
    id: `${JSON.stringify(col.key)}`,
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