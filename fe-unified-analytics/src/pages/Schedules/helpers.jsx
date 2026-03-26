import React from "react";

import { ReportName, ReportType, TableText } from "./styles";

import Badge from "./Badge";
import Action from "./Action";
import Loader from "../../components/common/Loader";
import Selection from "./Selection";

import { getReadableCronDescription } from "../../utils/helpers";
import { getStateFromCronExpression } from "../../components/common/SaveSchedule/ScheduleReportForm/helpers";
import {
  CHATBOT_ANALYTICS_IDENTIFIERS,
  COMPETITOR_INSIGHTS_IDENTIFIERS,
  MARKET_INSIGHTS_IDENTIFIERS,
  PREDICTIVE_ANALYTICS_IDENTIFIERS,
  SOCIAL_ANALYTICS_IDENTIFIERS,
} from "../../constants/AppConstants";

export const TITLE_TEXT = "Scheduled Reports";
export const SUBTITLE_TEXT =
  "This view will be saved with all the filters applied throughout the main dashboard";

export const ALL_PRODUCTS = {
  key: "",
  display: "All",
};

export const EXCLUDED_PRODUCTS = [
  SOCIAL_ANALYTICS_IDENTIFIERS.productKey,
  PREDICTIVE_ANALYTICS_IDENTIFIERS.productKey,
  MARKET_INSIGHTS_IDENTIFIERS.productKey,
  COMPETITOR_INSIGHTS_IDENTIFIERS.productKey,
  CHATBOT_ANALYTICS_IDENTIFIERS.productKey,
];

export const getColumns = ({
  hierarchyData,
  currentProduct,
  handleOptionSelect,
  isDeleting,
  scheduleToDelete,
  products,
}) => {
  return [
    {
      name: "Status",
      accessorFn: (row) => row["status"],
      cellProcessor: (cell) => <Badge type={cell.getValue()} />,
    },
    {
      name: "Report name",
      accessorFn: (row) => ({ name: row["name"], type: row["product"] }),
      cellProcessor: (cell) => (
        <div style={{ display: "flex", flexDirection: "column", gap: "0.2rem" }}>
          <ReportName>{cell.getValue().name}</ReportName>
          <ReportType>{cell.getValue()?.type === "REPORT" ? "Reports" : "Analytics"}</ReportType>
        </div>
      ),
    },
    {
      name: "Selection",
      accessorFn: (row) => row,
      cellProcessor: (cell) => {
        return (
          <Selection
            schedule={cell.getValue()}
            hierarchyData={hierarchyData}
            product={currentProduct}
            products={products}
          />
        );
      },
    },
    {
      name: "Scheduled",
      accessorFn: (row) => row["crontab"],
      cellProcessor: (cell) => (
        <TableText>{`${getStateFromCronExpression(cell.getValue())?.recurrence?.name || "N/A"}. ${getReadableCronDescription(cell.getValue())}`}</TableText>
      ),
    },
    {
      name: "Action",
      accessorFn: () => "",
      cellProcessor: (cell) => {
        const row = cell.row.original;
        if (isDeleting && scheduleToDelete.id === row.id)
          return <Loader size="small" height="32" width="32" />;
        return <Action onSelect={(opt) => handleOptionSelect(opt, row)} />;
      },
    },
  ];
};
