import React from "react";
import { getValueFromCurrencyValue } from "../../../utils/helpers";
import ProgressBar from "../../../components/common/ProgressBar";
import Dimension from "./Dimension";
import {
   ProjectedSpend,
   Pacing,
   BudgetUtilization,
   SpendValue,
   TableHeaderTitle,
   TableHeaderTitleText,
   TableHeaderSubText,
} from "./styles";
import Icon from "../../../components/common/Icon";
import { DATE_OPTIONS } from "../../../constants/AppConstants";
import { calculateColumnSize } from "../../../helpers/commonHelper";

const BUDGET_PROGRESS_FILL_COLOR = "#303F9F";
const BUDGET_PROGRESS_OVERFILL_COLOR = "#D32F2F";
const BUDGET_PROGRESS_BG_COLOR = "#E8EAF6";

export const PERF_METRICS_COLUMNS = [
   { key: "status", size: 80 },
   { key: "name", size: 300 },
   { key: "spend", size: 180 },
   { key: "budget", size: 100 },
   { key: "mediaSpend", size: 100 },
   { key: "projectedSpend", size: 180 },
   { key: "clicks", size: 90 },
   { key: "cpc", size: 90 },
   { key: "applies", size: 90 },
   { key: "cpa", size: 90 },
   { key: "targetCpa", size: 100 },
   { key: "cta", size: 80 },
   { key: "cph", size: 90 },
   { key: "hires", size: 80 },
   { key: "applyStarts", size: 100 },
   { key: "cpas", size: 90 },
   { key: "ctas", size: 80 },
   { key: "campaignId", size: 120 },
   { key: "jobGroupId", size: 120 },
   { key: "fiscalWeek", size: 100 },
];

export const PERF_METRICS_COLUMN_DEFAULTS = {
   dimensions: [
      {
         title: "Dimensions",
         options: [
            { id: 0, name: "Status", key: "status" },
            { id: 1, name: "Entity", key: "name" },
         ],
      },
   ],
   metrics: [
      {
         title: "Spend",
         options: [
            { name: "Spend", key: "spend" },
            { name: "Media spend", key: "mediaSpend" },
            { name: "Budget", key: "budget" },
            { name: "Projected spend", key: "projectedSpend" },
         ],
      },
      {
         title: "Engagement",
         options: [
            { name: "Clicks", key: "clicks" },
            { name: "CPC", key: "cpc" },
         ],
      },
      {
         title: "Applies",
         options: [
            { name: "Applies", key: "applies" },
            { name: "CPA", key: "cpa" },
            { name: "Target CPA", key: "targetCpa" },
         ],
      },
      {
         title: "Conversion",
         options: [
            { name: "CTA %", key: "cta" },
            { name: "CTAS %", key: "ctas" },
         ],
      },
      {
         title: "Hires",
         options: [
            { name: "Hires", key: "hires" },
            { name: "CPH", key: "cph" },
         ],
      },
      {
         title: "Other",
         options: [
            { name: "Apply starts", key: "applyStarts" },
            { name: "CPAS", key: "cpas" },
         ],
      },
   ],
};

export const PERF_METRICS_DEFAULT_SELECTIONS = {
   dimensions: PERF_METRICS_COLUMN_DEFAULTS.dimensions,
   metrics: PERF_METRICS_COLUMN_DEFAULTS.metrics,
};

const NUMERIC_COLUMN_KEYS = new Set([
   "spend", "mediaSpend", "clicks", "cpc", "applies", "cpa", "targetCpa", "cta", "cph", "hires",
   "projectedSpend", "applyStarts", "cpas", "ctas",
]);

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

function numericSortingFn(rowA, rowB, columnId) {
   const a = parseNumericSortValue(rowA.getValue(columnId));
   const b = parseNumericSortValue(rowB.getValue(columnId));
   if (Number.isFinite(a) && Number.isFinite(b)) return a - b;
   if (Number.isFinite(a)) return 1;
   if (Number.isFinite(b)) return -1;
   return String(rowA.getValue(columnId) ?? "").localeCompare(
      String(rowB.getValue(columnId) ?? "")
   );
}

function isThisMonth(filters) {
   if (!filters?.date) return false;
   if (filters.date.includes("this month")) return true;
   const thisMonthOption = DATE_OPTIONS.find((item) => item.key === "this month");
   return thisMonthOption?.getDateFilterString() === filters.date;
}

export function getVisibleColumnKeys(config, filters, level) {
   let keys = PERF_METRICS_COLUMNS.map((c) => c.key);
   if (config != null && !config.showMediaSpend) keys = keys.filter((k) => k !== "mediaSpend");
   if (config != null && !config.showFiscalWeek) keys = keys.filter((k) => k !== "fiscalWeek");
   if (config?.isAmazonDSP) {
      keys = keys.filter((k) => !["cpc", "targetCpa", "applies", "cpa", "cta", "hires", "cph"].includes(k));
   } else if (config) {
      keys = keys.filter((k) => !["applyStarts", "cpas", "ctas"].includes(k));
   }
   if (!filters?.date) return keys;
   if (isThisMonth(filters)) return keys;
   return keys.filter((k) => k !== "budget" && k !== "projectedSpend");
}

export function parseColumnOrderByColumns({
   dimensions,
   metrics,
   order,
   columnsReference = PERF_METRICS_COLUMNS,
}) {
   const INITIAL_PIN_LENGTH = 2;
   if (order?.length && order[0].options?.length <= INITIAL_PIN_LENGTH) {
      return order;
   }

   const allAvailableOptions = [
      ...(dimensions || []).flatMap((d) => d.options || []),
      ...(metrics || []).flatMap((m) => m.options || []),
   ];
   const availableOptionsMap = allAvailableOptions.reduce((acc, option) => {
      acc[option.key] = option;
      return acc;
   }, {});

   const orderedOptions = columnsReference
      .map((col) => (typeof col === "string" ? { key: col } : col))
      .map((col) => availableOptionsMap[col.key])
      .filter(Boolean);

   const pinnedOptions = orderedOptions.slice(0, INITIAL_PIN_LENGTH);
   const scrollableOptions = orderedOptions.slice(INITIAL_PIN_LENGTH);

   return [
      { title: "Pinned columns (Max 4)", options: pinnedOptions },
      { title: "Scrollable columns", options: scrollableOptions },
   ];
}

export function parsePinnedColumns(columnsSelected) {
   if (!columnsSelected?.order?.length) return [];
   return (columnsSelected.order[0].options || []).map((opt) => `col-${opt.key}`);
}

export function getVisibleColumnDefaults(config, filters, level) {
   const visibleKeys = getVisibleColumnKeys(config, filters, level);
   const keySet = new Set(visibleKeys);
   const filterOptions = (options) => (options || []).filter((opt) => keySet.has(opt.key));
   const dimensions = PERF_METRICS_COLUMN_DEFAULTS.dimensions
      .map((d) => ({ ...d, options: filterOptions(d.options) }))
      .filter((d) => d.options.length > 0);
   const metrics = PERF_METRICS_COLUMN_DEFAULTS.metrics
      .map((m) => ({ ...m, options: filterOptions(m.options) }))
      .filter((m) => m.options.length > 0);
   return { dimensions, metrics };
}

function getHeaderLabel(key, config) {
   const entityLabel = config?.entityLabel ?? "Entity";
   const labels = {
      status: "Status",
      name: entityLabel,
      spend: "Spend",
      budget: "Budget",
      mediaSpend: "Media spend",
      clicks: "Clicks",
      cpc: "CPC",
      applies: "Applies",
      cpa: "CPA",
      targetCpa: "Target CPA",
      cta: "CTA %",
      cph: "CPH",
      hires: "Hires",
      projectedSpend: "Projected spend",
      applyStarts: "Apply starts",
      cpas: "CPAS",
      ctas: "CTAS %",
      campaignId: "Campaign ID",
      jobGroupId: "Job group ID",
      fiscalWeek: "Fiscal week",
   };
   return labels[key] ?? key;
}

function getProjectedSpendCell(data) {
   if (!data.projectedSpend || data.projectedSpend === "N/A") return <div className="Table__right-align Table__text">-</div>;
   if (!data.pacing) return <div className="Table__right-align Table__text">-</div>;
   const { projectedSpend, pacing } = data;
   const pacingNum = Number(pacing?.split("%")[0]) || 0;
   let color = (() => {
      if (pacingNum < 70 || pacingNum > 105) return "#E06553";
      if (
         (pacingNum > 70 && pacingNum <= 85) ||
         (pacingNum > 100 && pacingNum <= 105)
      )
         return "#EC9135";
      if (pacingNum > 85 && pacingNum <= 100) return "#3D4759";
      return undefined;
   })();
   const getPacingText = (pacingNum) => {
      if (pacingNum < 70 || pacingNum > 105) return "Overpacing by";
      if ((pacingNum > 70 && pacingNum <= 85) || (pacingNum > 100 && pacingNum <= 105)) return "Underpacing by";
      if (pacingNum > 85 && pacingNum <= 100) return "Pacing";
      return "";
   };
   return (
      <div className="Table__right-align Table__text">
         <ProjectedSpend>
            {projectedSpend}&nbsp;
            {!!pacing && (
               <span>
                  <Pacing color={color}>{`${getPacingText(pacingNum)} ${pacingNum}%`}</Pacing>
               </span>
            )}
         </ProjectedSpend>
      </div>
   );
}

function getBudgetSpendCell(entity) {
   const { spend, budget } = entity;
   const spendValue = getValueFromCurrencyValue(spend);
   const budgetValue = getValueFromCurrencyValue(budget);
   const budgetUtilization =
      Number.isFinite(budgetValue) && budgetValue > 0
         ? (spendValue / budgetValue) * 100
         : 0;
   if (entity.spend === "N/A") return "-";
   return (
      <div
         className="Table__right-align Table__text"
         style={{
            display: "flex",
            flexDirection: "column",
            alignItems: "flex-end",
            gap: "0.25rem",
            minWidth: "6rem",
            paddingLeft: "12px",
         }}
      >
         <div style={{ display: "flex", gap: "0.25rem", alignItems: "center" }}>
            <SpendValue>{spend}</SpendValue>
            <span>|</span>
            <BudgetUtilization value={budgetUtilization}>
               {Number.isFinite(budgetUtilization)
                  ? budgetUtilization.toFixed(0) + "%"
                  : "-"}
            </BudgetUtilization>
         </div>
         <div style={{ width: "100%" }}>
            <ProgressBar
               value={budgetUtilization}
               color={BUDGET_PROGRESS_FILL_COLOR}
               backgroundColor={BUDGET_PROGRESS_BG_COLOR}
               overfillColor={BUDGET_PROGRESS_OVERFILL_COLOR}
            />
         </div>
      </div>
   );
}

export function getDataTableColumns({
   config,
   filters,
   level,
   selections,
   onFilterChange,
}) {
   if (!level?.display) return [];
   const visibleKeys = getVisibleColumnKeys(config, filters, level);
   const visibleSet = new Set(visibleKeys);
   const entityLabel = level?.display ?? "Entity";

   const columnsSelected = selections
      ? {
         dimensions:
            selections.dimensions ?? PERF_METRICS_DEFAULT_SELECTIONS.dimensions,
         metrics:
            selections.metrics ?? PERF_METRICS_DEFAULT_SELECTIONS.metrics,
         order: parseColumnOrderByColumns({
            dimensions: selections.dimensions,
            metrics: selections.metrics,
            order: selections.order,
         }),
      }
      : null;

   const orderedOptions = columnsSelected?.order?.length
      ? columnsSelected.order.flatMap((g) => g.options || [])
      : PERF_METRICS_COLUMNS.map((c) => ({
         key: c.key,
         name: getHeaderLabel(c.key, { ...config, entityLabel }),
      }));

   const columnList = orderedOptions.filter((opt) => visibleSet.has(opt.key));

   return columnList.map((opt, index) => {
      const key = opt.key;
      const colDef = PERF_METRICS_COLUMNS.find((c) => c.key === key) || { key, size: 100 };
      const align = index < 2 ? "left" : "right";
      let headerLabel;
      let customHeader = null;
      if (key === "status") {
         headerLabel = "Status";
      } else if (key === "name") {
         headerLabel = entityLabel;
      } else if (key === "spend") {
         headerLabel = "Spend";
         customHeader = () => (
            <TableHeaderTitle align={align}>
               <TableHeaderTitleText>{headerLabel}</TableHeaderTitleText>
               <TableHeaderSubText>Budget utilization %</TableHeaderSubText>
            </TableHeaderTitle>
         );
      } else if (key === "projectedSpend") {
         headerLabel = "Monthly projected spend";
         customHeader = () => (
            <TableHeaderTitle align={align}>
               <TableHeaderTitleText>{headerLabel}</TableHeaderTitleText>
               <TableHeaderSubText>Pacing %</TableHeaderSubText>
            </TableHeaderTitle>
         );
      }
      else {
         headerLabel = getHeaderLabel(key, { ...config, entityLabel });
      }

      const cellRenderer = (info) => {
         const row = info.row.original;
         if (key === "status") {
            return (
               <div className="Table__left-align Table__text" style={{ display: "flex", alignItems: "center", paddingLeft: "0.75rem" }}>
                  <Icon name={row.status === "A" ? "statusActive" : "statusPaused"} />
               </div>
            );
         }
         if (key === "name") {
            return (
               <div className="Table__left-align Table__text">
                  <Dimension data={row} filters={filters} index={index} onFilterChange={onFilterChange} />
               </div>
            );
         }
         if (key === "spend") return getBudgetSpendCell(row);
         if (key === "projectedSpend") return getProjectedSpendCell(row);
         const value = row[key];
         return (
            <div className={`Table__${align}-align Table__text`}>
               {value != null && value !== "" ? value : "-"}
            </div>
         );
      };

      const columnDef = {
         id: `col-${key}`,
         accessorKey: key,
         header: customHeader != null ? customHeader : headerLabel,
         cell: cellRenderer,
         backgroundColor: "#F9FAFB",
         size: colDef?.size ? colDef?.size : calculateColumnSize(headerLabel),
         minSize: calculateColumnSize(headerLabel),
         align,
      };

      if (NUMERIC_COLUMN_KEYS.has(key)) {
         columnDef.sortingFn = numericSortingFn;
      }

      return columnDef;
   });
}
