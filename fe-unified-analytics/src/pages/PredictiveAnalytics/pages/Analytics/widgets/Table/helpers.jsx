import React from "react";
import { formatNumberThousandSeparated, formatNumberThousandSeparatedWithoutCurrency } from "../../../../../../utils/helpers";
import { FillProbability, JobTitle, JobTitleSubText, JobTitleText, Progress, ProgressBar, RightAlign, Tag, TextContainer } from "./styles";
import { SIMPLE_TABLE_WIDGET_COLUMN_SIZE } from "../../../../../../constants/AppConstants";
import Funnel from "./Funnel";

const COLUMNS = [
  { display: "Risk level", key: "RISK_GROUP_LABEL" },
  { display: "Job title", key: "ORDER_TITLE", size: 250 },
  { display: "Location", key: "ORDER_CITY", size: 250 },
  { display: "Days open", key: "TIME_ELAPSED" },
  { display: "Time to fill", key: "NEXT_HIRE_TIME_TO_FILL_PREDICTED", size: 150 },
  { display: "Fill probability (%)", key: "NEXT_HIRE_FILLED_IN_30_DAYS_PREDICTED" },
  { display: "Funnel", key: "SOURCE_NAME", size: 500 },
  { display: "Job type", key: "ORDER_TYPE" },
  { display: "Campaign", key: "CAMPAIGN_NAME", size: 250 },
  { display: "Job group", key: "JOB_GROUP_NAME", size: 250 },
  { display: "Spend", key: "JOVEO_SPEND" },
  { display: "Recruiter", key: "RECRUITER_OWNER_EMAIL" },
]

export const getColumns = (data, source) => {
  if (!data) return [];
  return COLUMNS.map((col, index) => ({
    header: col.display,
    accessorFn: (row) => row[col.key],
    id: `${JSON.stringify(col.key)}`,
    backgroundColor: "#F9FAFB",
    cell: (cell) => {
      let formatted = cell.getValue();
      if (col.display === "Risk level") {
        return <Tag color={formatted.toLowerCase().split("_risk")[0]}>{formatted}</Tag>
      }
      if (col.display === "Job title") {
        const row = cell.row.original;
        return <JobTitle>
          <JobTitleText>{row.ORDER_TITLE}</JobTitleText>
          <JobTitleSubText>{row.ORDER_COMPANY}</JobTitleSubText>
        </JobTitle>
      }
      if (col.display === "Location") {
        const row = cell.row.original;
        return <JobTitleSubText>{row.ORDER_CITY}, {row.ORDER_STATE}</JobTitleSubText>
      }
      if (col.display === "Time to fill") {
        return `${Math.ceil(parseFloat(cell.getValue()))} days`
      }
      if (col.display === "Fill probability (%)") {
        const row = cell.row.original;
        const fillProbability = parseInt(cell.getValue() * 100);
        const probablityLabel = row.NEXT_HIRE_FILLED_IN_30_DAYS_LABEL
        const color = (() => {
          if (fillProbability < 20) return "#D32F2F"
          if (fillProbability < 50) return "#FFCC80"
          if (fillProbability < 85) return "#85CB8B"
          return "#388E3C"
        })()
        return <FillProbability>
          <TextContainer>
            <JobTitleText>{fillProbability}%</JobTitleText> | <JobTitleSubText style={{ whiteSpace: "nowrap" }}>{probablityLabel}</JobTitleSubText>
          </TextContainer>
          <ProgressBar>
            <Progress width={fillProbability} color={color} />
          </ProgressBar>
        </FillProbability>
      }
      if (col.display === "Funnel") {
        const row = cell.row.original;
        return <Funnel data={row} source={source} />
      }
      if (col.display === "Spend") {
        return formatNumberThousandSeparated(parseFloat(cell.getValue() || 0), "usd", "standard", 0, 2)
      }
      if (typeof formatted === "number") {
        formatted = `${formatNumberThousandSeparatedWithoutCurrency(
          cell.getValue()
        )}`
        return <RightAlign>{formatted}</RightAlign>;
      }
      if (!formatted) return "N/A"
      return formatted;
    },
    sortingFn: "alphanumeric",
    size: col.size || "auto",
  }));
};