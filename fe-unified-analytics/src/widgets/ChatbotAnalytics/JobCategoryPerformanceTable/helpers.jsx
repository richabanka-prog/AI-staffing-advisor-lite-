import React from "react";
import { CategoryText, RightAlign } from "./styles";
import { formatNumberThousandSeparatedWithoutCurrency } from "../../../utils/helpers";
import { LOOKER_FILTER_KEYS } from "../../../constants/AppConstants";
import { parseSecondsForLabel } from "../../../utils/dateHelpers";

const ADDITIONAL_FILTERS = [
  { globalKey: "useOldNewTable", localKey: "useOldNewTable" }
];

const NUMBER_TYPES = ["number", "percentage", "currency"];

// Default columns configuration
const DEFAULT_COLUMNS = [
  { title: "Job Category", key: "Job Category", type: "text", size: 250 },
  { title: "Conversations", key: "Conversations", type: "number", size: 150 },
  // { title: "Questions Answered", key: "Questions Answered", type: "number", size: 150 },
  { title: "Apply Start", key: "Apply Start", type: "number", size: 150 },
  { title: "Apply Finish", key: "Apply Finish", type: "number", size: 150 },
  { title: "Interviews Scheduled", key: "Interviews Scheduled", type: "number", size: 150 },
  { title: "Time Saved", key: "Time saved (sec)",  type: "time", subMetricKey: "Time Saved Percent", subMetricType: "percentage", size: 120 },
];

export const getColumns = (config, data) => {
  if (!data?.length) return [];

  const columnsConfig = config?.columns || DEFAULT_COLUMNS;

  return columnsConfig.map((col) => ({
    header: () => {
      if (NUMBER_TYPES.includes(col.type)) {
        return <RightAlign>{col.title}</RightAlign>;
      }
      return col.title;
    },
    accessorFn: (row) => row[col.key],
    id: JSON.stringify(col),
    backgroundColor: "#F9FAFB",
    size: col.size || 150,
    cell: (cell) => {
      const value = cell.getValue();
      const subValue = cell.row.original[col.subMetricKey];
      // Handle Job Category column
      if (col.key === "Job Category") {
        return <CategoryText>{value || "N/A"}</CategoryText>;
      }

      // Handle empty values
      if (value === null || value === undefined || value === "") {
        if (NUMBER_TYPES.includes(col.type)) {
          return <RightAlign>-</RightAlign>;
        }
        return "-";
      }

      // Handle percentage type
      if (col.type === "percentage") {
        const numValue = parseFloat(value);
        if (isNaN(numValue)) return <RightAlign>-</RightAlign>;
        return <RightAlign>{`${(numValue * 100).toFixed(2)}%`}</RightAlign>;
      }

      // Handle number type
      if (col.type === "number") {
        const numValue = parseFloat(value);
        if (isNaN(numValue)) return <RightAlign>-</RightAlign>;
        return <RightAlign>{formatNumberThousandSeparatedWithoutCurrency(numValue)}</RightAlign>;
      }

      if (col.type === "time") {
        const numValue = parseFloat(value);
        if (isNaN(numValue)) return <RightAlign>-</RightAlign>;
        return <RightAlign>{parseSecondsForLabel(numValue)} {!!subValue ? `(${formatNumberThousandSeparatedWithoutCurrency(subValue*100, "standard", 0, 2)}%)` : ""}</RightAlign>;
      }

      return value || "-";
    },
    sortingFn: "alphanumeric",
  }));
};

export const buildPayload = ({
  filters,
  advancedFilterOptions = [],
  widgetId,
  searchText,
  enabled = true
}) => {
  const keys = [
    ...Object.values(LOOKER_FILTER_KEYS),
    ...(advancedFilterOptions?.map((item) => item.filter) || []),
    "date"
  ];

  const filterMap = keys.reduce((acc, key) => {
    if (filters?.[key]) {
      acc[key] = filters[key];
    }
    return acc;
  }, {});

  ADDITIONAL_FILTERS.forEach((item) => {
    if (filters?.[item.globalKey]) {
      filterMap[item.localKey] = filters[item.globalKey];
    }
  });

  const payload = {
    filters: { ...filterMap, searchFilter: searchText },
  };

  return {
    queryKey: [widgetId, filters, searchText],
    payload,
    apiIdentifier: widgetId,
    enabled: !!enabled && !!filters?.[LOOKER_FILTER_KEYS.ACCOUNT_ID]
  };
};
