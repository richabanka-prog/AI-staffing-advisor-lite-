import React from "react";
import { RightAlign } from "./styles";
import { formatNumberThousandSeparatedWithoutCurrency } from "../../../../../utils/helpers";
import { parseSecondsForLabel } from "../../../../../utils/dateHelpers";

export const isNullOrUndefined = (value) => {
  return value === null || value === undefined;
};

export const parseTableData = (data, config, sortOrder = []) => {
  if (!data?.length || !config?.table?.columns) return [];

  const stageColumn = config.table.columns[0];
  const stageKey = stageColumn?.key;

  // Sort data based on sortOrder if provided
  let sortedData = [...data];
  if (sortOrder.length > 0) {
    sortedData = sortedData.sort((a, b) => {
      const aIndex = sortOrder.indexOf(a[stageKey]);
      const bIndex = sortOrder.indexOf(b[stageKey]);
      // Items not in sortOrder go to the end
      if (aIndex === -1 && bIndex === -1) return 0;
      if (aIndex === -1) return 1;
      if (bIndex === -1) return -1;
      return aIndex - bIndex;
    });
  }

  const stageNames = sortedData.map((row) => row[stageKey]);
  const metricColumns = config.table.columns.slice(1);
  const totalCandidates = sortedData.reduce(
    (sum, row) => sum + (parseFloat(row["Candidates"]) || 0),
    0
  );

  const rows = metricColumns.map((column) => {
    const row = { metric: column.title };

    sortedData.forEach((dataRow, index) => {
      const stageName = stageNames[index];
      const value = dataRow[column.key];

      if (column.type === "time") {
        row[stageName] = isNullOrUndefined(value) ? "-" : parseSecondsForLabel(value);
      } else if (column.type === "number") {
        row[stageName] = isNullOrUndefined(value)
          ? "-"
          : formatNumberThousandSeparatedWithoutCurrency(value, "standard", 0, 0);
      } else if (column.type === "percentage") {
        row[stageName] = isNullOrUndefined(value)
          ? "-"
          : `${formatNumberThousandSeparatedWithoutCurrency(value, "standard", 0, 2)}%`;
      } else {
        row[stageName] = value;
      }
    });

    return row;
  });

  rows._stageNames = stageNames;
  return rows;
};

export const getColumns = ({ data, config, sortOrder = [] }) => {
  if (!data?.length || !config?.table?.columns) return [];

  // stageNames are already sorted in parseTableData based on sortOrder
  const stageNames = data._stageNames || [];

  const columns = [
    {
      header: config.table.columns[0]?.title || "Stage",
      accessorFn: (row) => row.metric,
      id: "metric",
      backgroundColor: "#F9FAFB",
      cell: (cell) => cell.getValue() || "-",
      sortingFn: "alphanumeric",
    },
  ];

  stageNames.forEach((stageName, index) => {
    columns.push({
      header: <RightAlign>{stageName}</RightAlign>,
      accessorFn: (row) => row[stageName],
      id: `stage_${index}`,
      backgroundColor: "#F9FAFB",
      cell: (cell) => {
        // If the stage name is "Candidates", calculate stage-over-stage conversion %
        if (cell.row.original.metric === "Candidates" && data && data.length > 0) {
          // Each row (cell.row.original) represents a metric, not a stage; this cell is for "Candidates" metric.

          // Compute "Candidates" values for each stage from the column headers (stageNames)
          // Find the "Candidates" row by checking if row.metric === "Candidates"
          const candidatesRow = data.find((row) => row.metric === "Candidates");
          if (candidatesRow) {
            // Compose array of values for each stage in given header order
            const candidateVals = stageNames.map((sname) => {
              const v = candidatesRow[sname];
              // Parse value - might have thousands separator, or be "-" for missing
              if (typeof v === "string") {
                const num = Number(v.replace(/,/g, ""));
                return isNaN(num) ? null : num;
              }
              // Already number
              return v;
            });

            // Compute conversion %: curr / prev * 100, for stages 1..n
            let conversions = [];
            for (let i = 1; i < candidateVals.length; i++) {
              const curr = candidateVals[i];
              const prev = candidateVals[i - 1];
              if (curr == null || prev == null || prev === 0) {
                conversions.push(null);
              } else {
                conversions.push(Number((((prev - curr) / prev) * 100).toFixed(1)));
              }
            }

            // Find the max absolute difference between conversions for highlighting
            let maxDropIdx = -1,
              maxAbsDrop = -Infinity;
            for (let i = 0; i < conversions.length; i++) {
              if (conversions[i] != null && (i === 0 || conversions[i - 1] != null)) {
                // abs(diff) from previous conversion (or from 100 for the first)
                const diff = Math.abs(conversions[i] - conversions[i - 1]);
                if (diff > maxAbsDrop) {
                  maxAbsDrop = diff;
                  maxDropIdx = i;
                }
              }
            }

            // Show the conversion value for this stage (skip first since there's no prior stage)
            const idx = index; // which stage (0 is first)
            if (idx > 0) {
              const val = conversions[idx - 1];
              if (val == null) return <RightAlign>-</RightAlign>;
              const highlight = idx === maxDropIdx;
              return (
                <RightAlign>
                  <span style={highlight ? { color: "red", fontWeight: 600 } : {}}>
                    {cell.getValue()}
                  </span>
                </RightAlign>
              );
            } else {
              return <RightAlign>{cell.getValue()}</RightAlign>;
            }
          }
        }
        if (cell.row.original.metric === "Average time in stage" && data && data.length > 0) {
          // Find the median across stages for "Average time in stage"
          const averageTimeInStageRow = data.find((row) => row.metric === "Average time in stage");
          // const values = averageTimeInStageRow.map(row => row[cell.column.id]);
          const values = stageNames.reduce((acc, sname) => {
            const v = averageTimeInStageRow[sname];
            // Parse value - might have thousands separator, or be "-" for missing
            if (typeof v === "string") {
              // Convert time string like "12h 1m 40s" to seconds
              if (/^\d+h \d+m \d+s$/.test(v.trim()) || /\d+[hms]/.test(v.trim())) {
                let total = 0;
                const hourMatch = v.match(/(\d+)\s*h/);
                if (hourMatch) total += parseInt(hourMatch[1]) * 3600;
                const minMatch = v.match(/(\d+)\s*m/);
                if (minMatch) total += parseInt(minMatch[1]) * 60;
                const secMatch = v.match(/(\d+)\s*s/);
                if (secMatch) total += parseInt(secMatch[1]);
                return { ...acc, [v]: total };
              }
            }
            // Already number
            return { ...acc, [v]: v };
          }, {});
          let median = 0;
          const vals = Object.values(values);
          if (vals.length > 0) {
            const mid = Math.floor(vals.length / 2);
            if (vals.length % 2 === 0) {
              median = (vals[mid - 1] + vals[mid]) / 2;
            } else {
              median = vals[mid];
            }
          }
          const value = cell.getValue();
          if (!value && value !== 0) return <RightAlign>-</RightAlign>;
          const highlight = values[value] >= 2 * median;
          return (
            <RightAlign>
              <span style={highlight ? { color: "red", fontWeight: 600 } : {}}>{value}</span>
            </RightAlign>
          );
        }
        const value = cell.getValue();
        if (!value && value !== 0) return <RightAlign>-</RightAlign>;
        return <RightAlign>{value}</RightAlign>;
      },
      sortingFn: "alphanumeric",
    });
  });

  return columns;
};

export const parseStatsData = ({ data, config }) => {
  if (!data?.length || !config?.stats?.items) return [];
  return config.stats.items.map((item) => {
    if (item?.sum) {
      return {
        title: item.title,
        value: formatNumberThousandSeparatedWithoutCurrency(
          data.reduce((acc, row) => acc + parseFloat(row?.[item.key] || 0), 0)
        ),
      };
    }

    return {
      title: item.title,
      value: formatNumberThousandSeparatedWithoutCurrency(data?.[0]?.[item.key] || 0),
    };
  });
};

export const getRowColorClass = (metric) => {
  switch (metric) {
    case "Candidates":
      return "candidates-row";
    case "Percentage of active candidates":
      return "percentage-row";
    case "Average time in stage":
      return "time-row";
    default:
      return "";
  }
};
