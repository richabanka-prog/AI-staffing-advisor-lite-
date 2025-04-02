import React from 'react';
import { format } from 'date-fns';

import { RightAlign } from "./styles";

import DiffCell from "./DiffCell";
import InfoDropdown from "./InfoDropdown";
import InfoHeader from "./InfoHeader";

import { formatNumberThousandSeparated, formatNumberThousandSeparatedWithoutCurrency, getCurrencyKey } from "../../../utils/helpers";
import { parseDateToCurrentTimezone } from '../../../utils/dateHelpers';

export const NOTE = "Values in red/green indicate percentage change from last month"

export const getDescription = (data, config, col) => {
  if (!col.infoText || !data?.length || !config) return ""
  if (!col.infoText.includes("$$1")) return col.infoText
  const latestMonth = data
    .filter(item => !!item?.[config.dateTargetKey]?.[config.dateValueKey])
    .map(item => parseDateToCurrentTimezone(item?.[config.dateTargetKey]?.[config.dateValueKey]))
    .sort((a, b) => b - a)[0]

  if (!latestMonth) return ""
  const month = format(latestMonth, "MMMM yyyy")
  return col.infoText.replace("$$1", month)
}

const COLUMNS_CONFIG = [
  {
    "title": "Company",
    "dataTargetKey": "top_competitors.client_name",
    "dataValueKey": "value"
  },
  {
    "title": "# of job postings",
    "dataTargetKey": "top_competitors.job_posting_count",
    "dataValueKey": "value",
    "type": "number",
    "shouldShowDiff": true,
    "diffTargetKey": "top_competitors.job_posting_count_diff",
    "diffValueKey": "rendered"
  },
  {
    "title": "Market share",
    "dataTargetKey": "top_competitors.market_share",
    "dataValueKey": "rendered",
    // "type": "percentage",
    "infoText": "Market share data reflects up to $$1"
  },
  {
    "title": "Salary",
    "dataTargetKey": "top_competitors.salary",
    "dataValueKey": "value",
    "type": "currency",
    "shouldShowDiff": true,
    "diffTargetKey": "top_competitors.salary_diff",
    "diffValueKey": "rendered"

  },
  {
    "title": "Recruitment spend",
    "dataTargetKey": "top_competitors.recruitment_spent",
    "dataValueKey": "value",
    "type": "currency",
    "shouldShowDiff": true,
    "diffTargetKey": "top_competitors.recruitment_spent_diff",
    "diffValueKey": "rendered",
    "infoText": "This is an estimated recruitment spend calculated using number of Job Postings, estimated number of Clicks and Estimated Avg CPC."
  },
  {
    "title": "Locations",
    "dataTargetKey": "top_competitors.locations",
    "dataValueKey": "value",
    "withInfoDropdown": true,
    "descriptionText": "Recruiting in $$$ location(s)",
    "descriptionDefaultText": "No new location",
    "descriptionTargetKey": "top_competitors.locations",
    "descriptionValueKey": "value",
    "dropdownContent": {
      "titleTargetKey": "top_competitors.client_name",
      "titleValueKey": "value",
      "itemsTargetKey": "top_competitors.states",
      "itemsValueKey": "value",
      "itemsBadgeTargetKey": "top_competitors.locations_diff",
      "itemsBadgeValueKey": "value"
    }
  },
]

const NUMBER_TYPES = ["number", "percentage", "currency"];

const parseSeconds = (secondsValue) => {
  const date = new Date(secondsValue * 1000);
  const [hours, mins, seconds] = date.toISOString().slice(11, 19).split(":");
  return `${hours !== "00" ? hours + "h :" : ""}${mins}m : ${seconds}s`
}

export const getColumns = (config, data) => {
  if (!config) return [];

  const currency = getCurrencyKey(data)

  return COLUMNS_CONFIG.map((col) => ({
    header: () => {
      if (NUMBER_TYPES.includes(col.type) && !col?.shouldShowDiff) {
        return <RightAlign>{col.title}</RightAlign>
      }
      if (!!col.infoText) return <InfoHeader title={col.title} infoText={getDescription(data, config, col)} />
      return col.title
    },
    accessorFn: (row) => row[col.dataTargetKey][col.dataValueKey],
    id: `${JSON.stringify(col)}`,
    backgroundColor: "#F9FAFB",
    cell: (cell) => {
      if (!cell.getValue() && cell.getValue() !== 0) {
        if (NUMBER_TYPES.includes(col?.type) && !col?.shouldShowDiff) {
          return <RightAlign>-</RightAlign>;
        }
        return "-";
      }
      if (col.shouldShowDiff) {
        return <DiffCell data={cell.row.original} config={col} />
      }
      if (col.withInfoDropdown) {
        return <InfoDropdown data={cell.row.original} config={col} total={(data?.length || 0) % 10} index={cell.row.index} />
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
