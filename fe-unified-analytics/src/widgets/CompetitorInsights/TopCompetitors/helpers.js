import React from "react";
import { formatNumberThousandSeparated, formatNumberThousandSeparatedWithoutCurrency, getCurrencyKey } from "../../../utils/helpers";
import { RightAlign } from "./styles";
import DiffCell from "./DiffCell";
import InfoDropdown from "./InfoDropdown";

const COLUMNS_CONFIG = [
  {
    "title": "Company",
    "dataTargetKey": "top_competitor_month_by_month_changes.client_name",
    "dataValueKey": "value"
  },
  {
    "title": "# of job postings",
    "dataTargetKey": "top_competitor_month_by_month_changes.job_posting_count",
    "dataValueKey": "value",
    "type": "number",
    "shouldShowDiff": true,
    "diffTargetKey": "top_competitor_month_by_month_changes.job_posting_count_diff",
    "diffValueKey": "rendered"
  },
  {
    "title": "Market share",
    "dataTargetKey": "top_competitor_month_by_month_changes.market_share",
    "dataValueKey": "value",
    "type": "percentage",
  },
  {
    "title": "Salary",
    "dataTargetKey": "top_competitor_month_by_month_changes.salary",
    "dataValueKey": "value",
    "type": "currency",
    "shouldShowDiff": true,
    "diffTargetKey": "top_competitor_month_by_month_changes.salary_diff",
    "diffValueKey": "rendered"

  },
  {
    "title": "Recruitement spent",
    "dataTargetKey": "top_competitor_month_by_month_changes.recruitment_spent",
    "dataValueKey": "value",
    "type": "currency",
    "shouldShowDiff": true,
    "diffTargetKey": "top_competitor_month_by_month_changes.recruitment_spent_diff",
    "diffValueKey": "rendered"

  },
  {
    "title": "Location",
    "dataTargetKey": "top_competitor_month_by_month_changes.locations",
    "dataValueKey": "value",
    "withInfoDropdown": true,
    "descriptionText": "Recruiting in $$$ new locations",
    "descriptionDefaultText": "No new location",
    "descriptionTargetKey": "top_competitor_month_by_month_changes.locations",
    "descriptionValueKey": "value",
    "dropdownContent": {
      "titleTargetKey": "top_competitor_month_by_month_changes.client_name",
      "titleValueKey": "value",
      "itemsTargetKey": "top_competitor_month_by_month_changes.states",
      "itemsValueKey": "value",
      "itemsBadgeTargetKey": "top_competitor_month_by_month_changes.locations_diff",
      "itemsBadgeValueKey": "value"
    }
  },
  // {
  //   "title": "Benefits",
  //   "dataTargetKey": "career_site_events.page_name",
  //   "dataValueKey": "value"
  // },
]

const NUMBER_TYPES = ["number", "percentage", "currency"];

const parseSeconds = (secondsValue) => {
  const date = new Date(secondsValue * 1000);
  const [hours, mins, seconds] = date.toISOString().slice(11, 19).split(":");
  return `${hours !== "00" ? hours + "h :" : ""}${mins}m : ${seconds}s`
}

export const getColumns = (config, data) => {
  if (!config || !data?.length) return [];

  const currency = getCurrencyKey(data)

  return COLUMNS_CONFIG.map((col) => ({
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
      if (col.shouldShowDiff) {
        return <DiffCell data={cell.row.original} config={col} />
      }
      if (col.withInfoDropdown) {
        return <InfoDropdown data={cell.row.original} config={col} />
      }
      if (col.type === "time") {
        return parseSeconds(cell.getValue(), col);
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
