import {
  FillProbability,
  JobTitle,
  JobTitleSubText,
  JobTitleText,
  Progress,
  ProgressBar,
  RightAlign,
  Tag,
  TextContainer
} from "./styles";

import Funnel from "./Funnel";

import {
  formatNumberThousandSeparated,
  formatNumberThousandSeparatedWithoutCurrency,
  getCurrencyKey
} from "../../../../utils/helpers";
import { RISK_LABEL_MAP } from "../../../../pages/PredictiveAnalytics/constants";
import { formatPredictiveMetrics } from "../../../../utils/predictiveAnalyticsFormatters";

const COLUMNS = [
  { display: "Order title", key: "Job Title", size: 250 },
  { display: "Risk level", key: "Risk Group Label" },
  { display: "Order status", key: "Job Status", size: 250 },
  { display: "Location", key: "Location", size: 250 },
  { display: "Days open", key: "Days Open", size: 150 },
  { display: "Time to fill", key: "Average Time to Fill(in days)", size: 150 },
  { display: "Fill probability (%)", key: "Fill Probability", size: 150 },
  { display: "Funnel", key: "Job Type", size: 250 },
  { display: "Withdrawals", key: "Withdrawns", size: 150 },
  { display: "Order type", key: "Job Type", size: 150 },
  { display: "Campaign", key: "Campaign Name" },
  { display: "Order group", key: "Job Group", size: 250 },
  { display: "Spend", key: "Total Spend" },
  { display: "Recruiter", key: "Recruiter", size: 150 },
]

export const getColumns = ({ data, config, source }) => {
  const currencyKey = getCurrencyKey(data);
  return COLUMNS.map((col, index) => ({
    header: col.display,
    accessorFn: (row) => row[col.key],
    id: `${JSON.stringify(col)}${index}`,
    backgroundColor: "#F9FAFB",
    cell: (cell) => {
      let formatted = cell.getValue();
      if (col.display === "Risk level") {
        return <Tag
          bgColor={RISK_LABEL_MAP[formatted]?.bgColor}
          color={RISK_LABEL_MAP[formatted]?.color}
        >{RISK_LABEL_MAP[formatted]?.label || formatted}</Tag>
      }
      if (col.display === "Job title") {
        const row = cell.row.original;
        return (
          <JobTitle>
            <JobTitleText>{`${row["Job Title"]},`}</JobTitleText>
            <JobTitleSubText>{row["Job Category"].toLocaleLowerCase().charAt(0).toUpperCase() + row["Job Category"].toLocaleLowerCase().slice(1)}</JobTitleSubText>
          </JobTitle>
        )
      }
      if (col.display === "Location") {
        return <JobTitleSubText>{formatted}</JobTitleSubText>
      }
      if (col.display === "Time to fill") {
        return formatPredictiveMetrics({ value: cell.getValue(), column: col.display })
      }
      if (col.display === "Fill probability (%)") {
        const row = cell.row.original;
        const fillProbability = parseInt(cell.getValue() * 100);
        const probablityLabel = row["Fill Probability Label"].toLocaleLowerCase()
        const color = (() => {
          if (probablityLabel === "extremely possible") return "#388E3C"
          if (probablityLabel === "highly possible") return "#85CB8B"
          if (probablityLabel === "slightly possible") return "#FFCC80"
          if (probablityLabel === "possible") return "#e97a11"
          if (probablityLabel === "doubtful") return "#D32F2F"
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
        return formatNumberThousandSeparated(parseFloat(cell.getValue() || 0), currencyKey , "standard", 0, 2)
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
    size: col.size || 80,
  }));
};