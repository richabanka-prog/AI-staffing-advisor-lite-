import { compareAsc, parse } from "date-fns";
import { DATE_SORT_TYPES } from "../constants/ReportsConstants";

export function dateSortingFn(rowA, rowB, columnId) {
  try {
    const { key, sortType } = JSON.parse(columnId);
    if (!sortType) return 0;
    switch (sortType) {
      case DATE_SORT_TYPES.DAY: {
        const valueA = parse(rowA.original[key], "MM/dd/yyyy", new Date());
        const valueB = parse(rowB.original[key], "MM/dd/yyyy", new Date());
        return compareAsc(valueA, valueB);
      }
      case DATE_SORT_TYPES.WEEK: {
        const valueA = parse(rowA.original[key].split(" - ")[0], "MM/dd/yyyy", new Date());
        const valueB = parse(rowB.original[key].split(" - ")[0], "MM/dd/yyyy", new Date());
        return compareAsc(valueA, valueB);
      }
      case DATE_SORT_TYPES.MONTH: {
        const valueA = parse(rowA.original[key], "MMM", new Date());
        const valueB = parse(rowB.original[key], "MMM", new Date());
        return compareAsc(valueA, valueB);
      }
      default:
        return 0;
    }
  } catch (error) {
    console.error("Error parsing date in dateSortingFn:", error);
    return 0;
  }
}


export function withdrawnSortingFn(rowA, rowB) {
  const rowAStages = JSON.parse(rowA.original["Funnel Stages"] || "{}");
  const rowBStages = JSON.parse(rowB.original["Funnel Stages"] || "{}");
  const exp1 = rowAStages?.["Original Withdrawn"] ?? 0;
  const exp2 = rowBStages?.["Original Withdrawn"] ?? 0;
  return exp1 - exp2;
}

function parseNumericSortValue(value) {
  if (value == null || value === "") return NaN;
  if (typeof value === "number") return Number.isFinite(value) ? value : NaN;
  const str = String(value)
    .replace(/,/g, "")
    .replace(/\$/g, "")
    .replace(/%/g, "")
    .trim();
  const num = parseFloat(str);
  return Number.isFinite(num) ? num : NaN;
}

export function numericSortingFn(rowA, rowB, columnId) {
  const a = parseNumericSortValue(rowA.getValue(columnId));
  const b = parseNumericSortValue(rowB.getValue(columnId));
  if (Number.isFinite(a) && Number.isFinite(b)) return a - b;
  if (Number.isFinite(a)) return 1;
  if (Number.isFinite(b)) return -1;
  return String(rowA.getValue(columnId) ?? "").localeCompare(
    String(rowB.getValue(columnId) ?? "")
  );
}

function getPacingRank(pacingNum) {
  if (pacingNum < 70 || pacingNum > 105) return 2;
  if (pacingNum > 85 && pacingNum <= 100) return 1;
  return 0; 
}

export function projectedSpendByPacingSortingFn(rowA, rowB) {
  const pacingNumA = Number(rowA.original.pacing?.split("%")[0]) || 0;
  const pacingNumB = Number(rowB.original.pacing?.split("%")[0]) || 0;
  const rankA = getPacingRank(pacingNumA);
  const rankB = getPacingRank(pacingNumB);
  if (rankA !== rankB) return rankA - rankB;
  return pacingNumA - pacingNumB;
}

export const DATA_TABLE_SORTING_FNS = {
  dateSortingFn,
  withdrawnSortingFn,
  numericSortingFn,
  projectedSpendByPacingSortingFn,
};
