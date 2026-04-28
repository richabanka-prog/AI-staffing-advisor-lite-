import React from "react";
import {
  calculateColumnSize,
  formatNumberThousandSeparatedWithoutCurrency,
  getValueFromCurrencyValue,
} from "../../../utils/helpers";
import ProgressBar from "../../../components/common/ProgressBar";
import Dimension from "./Dimension";
import MultiDimensionTableHeader from "../../../components/common/MultiDimensionTableHeader";
import { ProjectedSpend, Pacing, BudgetUtilization, SpendValue } from "./styles";
import Icon from "../../../components/common/Icon";
import { DATE_OPTIONS, TOTAL_CELL_TOOLTIP_TEXT } from "../../../constants/AppConstants";
import { MAX_FREEZE_LENGTH } from "../../../pages/Reports/helpers";
import TableTooltip from "../../../components/common/TableTooltip";

const BUDGET_PROGRESS_FILL_COLOR = "#303F9F";
const BUDGET_PROGRESS_OVERFILL_COLOR = "#D32F2F";
const BUDGET_PROGRESS_BG_COLOR = "#E8EAF6";

export const PERF_METRICS_COLUMNS = [
  { key: "status", size: 80 },
  { key: "name", size: 300 },
  { key: "spend", size: 180 },
  { key: "budget", size: 180 },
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
        { id: 0, name: "Status", key: "status", isFrozen: true },
        { id: 1, name: "Entity", key: "name", isFrozen: true },
      ],
    },
  ],
  metrics: [
    {
      title: "Spend",
      options: [
        { name: "Spend", key: "spend" },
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
      options: [{ name: "CTA %", key: "cta" }],
    },
    {
      title: "Hires",
      options: [
        { name: "Hires", key: "hires" },
        { name: "CPH", key: "cph" },
      ],
    },
  ],
};

export const PERF_METRICS_DEFAULT_SELECTIONS = {
  dimensions: PERF_METRICS_COLUMN_DEFAULTS.dimensions,
  metrics: PERF_METRICS_COLUMN_DEFAULTS.metrics,
};

const getStatusIcon = (status) => {
  switch (status) {
    case "A":
      return "statusActive";
    case "P":
      return "statusPaused";
    case "D":
      return "CRM__errorInfo";
    default:
      return null;
  }
};

const getStatusText = (status) => {
  switch (status) {
    case "A":
      return "Active";
    case "P":
      return "Paused";
    case "D":
      return "Deleted";
    default:
      return "";
  }
};

const NUMERIC_COLUMN_KEYS = new Set([
  "spend",
  "mediaSpend",
  "budget",
  "clicks",
  "cpc",
  "applies",
  "cpa",
  "targetCpa",
  "cta",
  "cph",
  "hires",
  "projectedSpend",
  "applyStarts",
  "cpas",
  "ctas",
]);

const MULTI_SORT_DIMENSIONS = {
  spend: [
    {
      id: "value",
      label: "Spend",
      accessorFn: (originalRow) => originalRow?.spend,
      sortingFn: "numericSortingFn",
    },
    {
      id: "budgetUtil",
      label: "Budget utilization %",
      accessorFn: (originalRow) => {
        const spend = getValueFromCurrencyValue(originalRow?.spend);
        const budget = getValueFromCurrencyValue(originalRow?.budget);
        return Number.isFinite(budget) && budget > 0 ? (spend / budget) * 100 : 0;
      },
      sortingFn: "numericSortingFn",
    },
  ],
  projectedSpend: [
    {
      id: "value",
      label: "Monthly projected spend",
      accessorFn: (originalRow) => originalRow?.projectedSpend,
      sortingFn: "numericSortingFn",
    },
    {
      id: "pacing",
      label: "Pacing %",
      accessorFn: (originalRow) => originalRow?.pacing,
      sortingFn: "numericSortingFn",
    },
  ],
};

const MULTI_DIM_HEADER_CONFIG = {
  spend: { mainLabel: "Spend", subLabel: "Budget utilization %" },
  projectedSpend: { mainLabel: "Monthly projected spend", subLabel: "Pacing %" },
};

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
    keys = keys.filter(
      (k) => !["cpc", "targetCpa", "applies", "cpa", "cta", "hires", "cph"].includes(k)
    );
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
  if (order?.length && order[0]?.options?.length <= MAX_FREEZE_LENGTH) {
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

function getProjectedSpendCell(data, isTotalRow = false) {
  if (!data.projectedSpend || data.projectedSpend === "N/A")
    return <div className="Table__right-align Table__text">-</div>;
  const { projectedSpend, pacing } = data;
  const pacingNum = pacing ? (pacing * 100)?.toFixed(2) : 0;
  let color = (() => {
    if (pacingNum < -5) return "#EC9135";
    else if (pacingNum > 5) return "#E06553";
    else return "#3D4759";
  })();
  const getPacingText = (pacingNum) => {
    if (pacingNum < -5) return "Underpacing by";
    else if (pacingNum > 5) return "Overpacing by";
    else return "Pacing";
  };
  return (
    <div className="Table__right-align Table__text">
      <ProjectedSpend style={{ fontWeight: isTotalRow ? 600 : undefined }}>
        {projectedSpend}&nbsp;
        {!!pacing && (
          <span>
            <Pacing color={color}>{`${getPacingText(pacingNum)} ${Math.abs(pacingNum)}%`}</Pacing>
          </span>
        )}
      </ProjectedSpend>
    </div>
  );
}

function getBudgetSpendCell(entity, showBudgetMargin = true, isTotalRow = false, currencyKey) {
  const { spend, budget } = entity;
  if (!showBudgetMargin) {
    return (
      <div
        className="Table__right-align Table__text"
        style={{ fontWeight: isTotalRow ? 600 : 400 }}
      >
        {spend != null && spend !== "" && spend !== "N/A" ? spend : "-"}
      </div>
    );
  }
  const spendValue = getValueFromCurrencyValue(spend, currencyKey);
  const budgetValue = getValueFromCurrencyValue(budget, currencyKey);
  const budgetUtilization =
    Number.isFinite(budgetValue) && budgetValue > 0 ? (spendValue / budgetValue) * 100 : 0;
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
          {Number.isFinite(budgetUtilization) ? budgetUtilization.toFixed(0) + "%" : "-"}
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

function getHeaderLabelForColumn(key, config, entityLabel) {
  if (key === "status") return "Status";
  if (key === "name") return entityLabel;
  if (key === "spend") return "Spend";
  if (key === "projectedSpend") return "Monthly projected spend";
  return getHeaderLabel(key, { ...config, entityLabel });
}

function buildMultiDimHeader(key, multiDimConfig, align, headerConfig) {
  const config = headerConfig;
  if (!config) return null;
  return (info) => (
    <MultiDimensionTableHeader
      table={info.table}
      parentColumnId={`col-${key}`}
      dimensions={multiDimConfig}
      align={align}
      mainLabel={config.mainLabel}
      subLabel={config.subLabel}
    />
  );
}

function getBaseColumnProps(key, headerLabel, colDef, align) {
  const size = colDef?.size ?? calculateColumnSize(headerLabel);
  return {
    id: `col-${key}`,
    accessorKey: key,
    backgroundColor: "#F7FAFC",
    cellOverflow: key === "status" ? "visible" : "hidden",
    size,
    minSize: calculateColumnSize(headerLabel),
    align,
  };
}

function renderStatusCell(row, isTotalRow = false) {
  if (row.status == null || isTotalRow) return null;
  return (
    <div
      className="Table__left-align Table__text"
      style={{ display: "flex", alignItems: "center", justifyContent: "center" }}
    >
      <TableTooltip
        text={getStatusText(row.status)}
        tooltipStyle={{
          backgroundColor: "#fff",
          color: "#718096",
          fontSize: "12px",
          fontWeight: "400",
          arrowColor: "#fff",
        }}
      >
        <Icon name={getStatusIcon(row.status)} />
      </TableTooltip>
    </div>
  );
}

function renderDefaultCell(value, align, isTotalRow = false) {
  return (
    <div
      className={`Table__${align}-align Table__text`}
      style={{ fontWeight: isTotalRow ? 600 : undefined }}
    >
      {value != null && value !== "" ? value : "-"}
    </div>
  );
}

function getPercentageValueCell(value, align, isTotalRow = false) {
  if (value == null || value === "" || value === "N/A")
    return renderDefaultCell("-", align, isTotalRow);
  const numericCTA = getValueFromCurrencyValue(value);
  if (!Number.isFinite(numericCTA)) return renderDefaultCell("-", align, isTotalRow);
  const ctaPercentage = `${formatNumberThousandSeparatedWithoutCurrency(
    numericCTA * 100,
    "standard",
    0,
    2
  )}%`;
  return renderDefaultCell(ctaPercentage, align, isTotalRow);
}

function buildTotalCellRenderer(key, align, showBudgetMargin) {
  const isTotalRow = true;
  return ({ value, table, row }) => {
    const totalRow = table?.options?.meta?.totalRow;
    if (key === "name") {
      return (
        <div
          className="Table__left-align Table__text"
          style={{ fontWeight: 600, display: "flex", alignItems: "center", gap: "0.25rem" }}
        >
          Total
          <TableTooltip
            text={TOTAL_CELL_TOOLTIP_TEXT}
            tooltipStyle={{
              backgroundColor: "#fff",
              color: "#718096",
              fontSize: "12px",
              fontWeight: "400",
              arrowColor: "#fff",
            }}
          >
            <Icon name="info" />
          </TableTooltip>
        </div>
      );
    }
    if (!totalRow) return renderDefaultCell(value, align);
    if (key === "status") return renderStatusCell(totalRow, isTotalRow);
    if (key === "spend") return getBudgetSpendCell(totalRow, showBudgetMargin, isTotalRow);
    if (key === "projectedSpend") return getProjectedSpendCell(totalRow, isTotalRow);
    if (key === "cta") return getPercentageValueCell(totalRow[key], align, isTotalRow);
    return renderDefaultCell(totalRow[key], align, isTotalRow);
  };
}

function buildMultiDimColumns(
  key,
  multiDimConfig,
  customHeader,
  cellRenderer,
  totalCellRenderer,
  headerLabel,
  colDef,
  align,
  columnVisibility
) {
  const baseProps = getBaseColumnProps(key, headerLabel, colDef, align);
  const displayColumn = {
    ...baseProps,
    header: customHeader,
    cell: cellRenderer,
    totalCell: totalCellRenderer,
    enableSorting: false,
    meta: { multiSortDimensions: true },
  };

  const dimensionColumns = multiDimConfig.map((dim) => {
    const dimColumnId = `col-${key}__${dim.id}`;
    columnVisibility[dimColumnId] = false;
    return {
      id: dimColumnId,
      accessorFn: dim.accessorFn,
      sortingFn: dim.sortingFn,
      header: () => null,
      cell: () => null,
      size: 0,
      minSize: 0,
      meta: { isSortDimension: true },
    };
  });

  return [displayColumn, ...dimensionColumns];
}

function buildSingleColumn(
  key,
  customHeader,
  headerLabel,
  cellRenderer,
  totalCellRenderer,
  colDef,
  align
) {
  const baseProps = getBaseColumnProps(key, headerLabel, colDef, align);
  const column = {
    ...baseProps,
    header: customHeader ?? headerLabel,
    cell: cellRenderer,
    totalCell: totalCellRenderer,
  };
  if (NUMERIC_COLUMN_KEYS.has(key)) column.sortingFn = "numericSortingFn";
  return column;
}

export function getDataTableColumns({
  config,
  filters,
  level,
  columnsSelected,
  onFilterChange,
  onGlobalFilterChange,
  currencyKey,
}) {
  if (!level?.display) return { columns: [], columnVisibility: {} };
  const showBudgetMargin = !filters?.date || isThisMonth(filters);
  const visibleKeys = getVisibleColumnKeys(config, filters, level);
  const visibleSet = new Set(visibleKeys);
  const entityLabel = level?.display ?? "Entity";

  const orderedOptions = columnsSelected?.order?.length
    ? columnsSelected.order.flatMap((g) => g.options || [])
    : PERF_METRICS_COLUMNS.map((c) => ({
        key: c.key,
        name: getHeaderLabel(c.key, { ...config, entityLabel }),
      }));

  const columnList = orderedOptions.filter((opt) => visibleSet.has(opt.key));
  const columnVisibility = {};

  const builtColumns = columnList.flatMap((opt, index) => {
    const key = opt.key;
    const colDef = PERF_METRICS_COLUMNS.find((c) => c.key === key) || { key, size: 100 };
    const align = index < 2 ? "left" : "right";
    let multiDimConfig = MULTI_SORT_DIMENSIONS[key];
    let multiDimHeaderConfig = MULTI_DIM_HEADER_CONFIG[key];
    if (key === "spend" && !showBudgetMargin) {
      multiDimConfig = multiDimConfig?.slice(0, 1);
      multiDimHeaderConfig = { ...multiDimHeaderConfig, subLabel: undefined };
    }

    const headerLabel = getHeaderLabelForColumn(key, config, entityLabel);
    const customHeader = buildMultiDimHeader(key, multiDimConfig, align, multiDimHeaderConfig);

    const cellRenderer = (info) => {
      const row = info.row.original;
      if (key === "status") return renderStatusCell(row);
      if (key === "name") {
        return (
          <div className="Table__left-align Table__text">
            <Dimension
              data={row}
              filters={filters}
              index={index}
              onFilterChange={onFilterChange}
              onGlobalFilterChange={onGlobalFilterChange}
              config={config}
            />
          </div>
        );
      }
      if (key === "spend") return getBudgetSpendCell(row, showBudgetMargin, false, currencyKey);
      if (key === "projectedSpend") return getProjectedSpendCell(row);
      if (key === "cta") return getPercentageValueCell(row[key], align);
      return renderDefaultCell(row[key], align);
    };
    const totalCellRenderer = buildTotalCellRenderer(key, align, showBudgetMargin);

    if (multiDimConfig) {
      return buildMultiDimColumns(
        key,
        multiDimConfig,
        customHeader,
        cellRenderer,
        totalCellRenderer,
        headerLabel,
        colDef,
        align,
        columnVisibility
      );
    }
    return [
      buildSingleColumn(
        key,
        customHeader,
        headerLabel,
        cellRenderer,
        totalCellRenderer,
        colDef,
        align
      ),
    ];
  });

  return { columns: builtColumns, columnVisibility };
}
