import React from "react";
import {
  formatNumberThousandSeparated,
  formatNumberThousandSeparatedWithoutCurrency,
  getCurrencyKey,
} from "../../../../utils/helpers";
import {
  FillProbability,
  HeaderTitle,
  HeaderTitleSubText,
  HeaderTitleText,
  JobTitle,
  JobTitleSubText,
  JobTitleText,
  Progress,
  ProgressBar,
  RightAlign,
  Tag,
  TextContainer,
} from "./styles";
import Funnel from "./Funnel";
import {
  FILL_PROBABILITY_LABEL_MAP,
  RISK_LABEL_MAP,
} from "../../../../pages/PredictiveAnalytics/constants";
import { formatPredictiveMetrics } from "../../../../utils/predictiveAnalyticsFormatters";
import { parseColumnOrder } from "../../../../pages/Reports/helpers";
import FunnelHeader from "./FunnelHeader";

export const JOB_FILTERS = [
  { key: "Impacted orders", display: "Impacted orders", downloadKey: "affected^_orders" },
  { key: "All orders", display: "All orders", downloadKey: "all^_orders" },
];

const COLUMNS = [
  { display: "Risk level", key: "Risk Group Label" },
  { display: "Order title", key: "Order Title", size: 300 },
  { name: "Order category", key: "Order Category", size: 200 },
  { name: "Order status", key: "Order Status", size: 250 },
  { name: "Order Company", key: "Order Company", size: 100 },
  { name: "Cost Center", key: "Cost Center", size: 100 },
  { name: "Region", key: "Region", size: 100 },
  { name: "Branch", key: "Branch", size: 100 },
  { name: "Sub brand", key: "Subbrand", size: 100 },
  { display: "Location", key: "Order Location", size: 150 },
  { display: "Days open", key: "Days Open", size: 150 },
  { display: "Time to fill", key: "Average Time to Fill(in days)", size: 150 },
  { display: "Fill probability (%)", key: "Fill Probability", size: 150 },
  { display: "Funnel", key: "Order Type", size: 250 },
  { display: "Withdrawals", key: "Withdrawns" },
  // { display: "Order type", key: "Job Type" },
  { display: "Campaign", key: "Campaign Name", size: 250 },
  { display: "Job group", key: "Job Group", size: 250 },
  { display: "Spend", key: "Total Spend" },
  { display: "Recruiter", key: "Recruiter" },
  { name: "Risk explanation", key: "Risk Explanation", size: 150 },
];

export const IMPACTED_JOBS_TABLE_COLUMN_DEFAULTS = {
  dimensions: [
    {
      title: "Order details",
      options: [
        { name: "Order title", key: "Order Title", size: 300 },
        { name: "Order category", key: "Order Category", size: 200 },
        { name: "Order status", key: "Order Status", size: 150 },
        { name: "Job group", key: "Job Group", size: 150 },
        { name: "Campaign", key: "Campaign Name", size: 150 },
      ],
    },
    {
      title: "Location details",
      options: [{ name: "Location", key: "Order Location", size: 250 }],
    },
    {
      title: "Organisational details",
      options: [
        { name: "Order Company", key: "Order Company", size: 200 },
        { name: "Cost Center", key: "Cost Center", size: 100 },
        { name: "Region", key: "Region", size: 100 },
        { name: "Branch", key: "Branch", size: 100 },
        { name: "Sub brand", key: "Subbrand", size: 100 },
      ],
    },
    {
      title: "Recruiter metric",
      options: [{ name: "Recruiter", key: "Recruiter", size: 150 }],
    },
  ],
  metrics: [
    {
      title: "Risk",
      options: [
        { name: "Risk level", key: "Risk Group Label", size: 150 },
        { name: "Risk explanation", key: "Risk Explanation", size: 300 },
      ],
    },
    {
      title: "Time metrics",
      options: [
        { name: "Days open", key: "Days Open", size: 150 },
        { name: "Time to fill", key: "Average Time to Fill(in days)", size: 100 },
        { name: "Fill probability (%)", key: "Fill Probability", size: 150 },
      ],
    },
    {
      title: "Funnel details",
      options: [
        { name: "Funnel", key: "Order Type", size: 250 },
        { name: "Withdrawals", key: "Withdrawns", size: 100 },
      ],
    },
    {
      title: "Spend metric",
      options: [{ name: "Spend", key: "Total Spend", size: 120 }],
    },
  ],
};

export const IMPACTED_JOBS_TABLE_DEFAULT_SELECTIONS = {
  dimensions: [
    {
      title: "Order details",
      options: [
        { name: "Order title", key: "Order Title", size: 300 },
        { name: "Order category", key: "Order Category", size: 200 },
        { name: "Order status", key: "Order Status", size: 150 },
        { name: "Job group", key: "Job Group", size: 150 },
        { name: "Campaign", key: "Campaign Name", size: 150 },
      ],
    },
    {
      title: "Location details",
      options: [{ name: "Location", key: "Order Location", size: 250 }],
    },
    {
      title: "Organisational details",
      options: [
        { name: "Order Company", key: "Order Company", size: 200 },
        { name: "Cost Center", key: "Cost Center", size: 100 },
        { name: "Region", key: "Region", size: 100 },
        { name: "Branch", key: "Branch", size: 100 },
        { name: "Sub brand", key: "Subbrand", size: 100 },
      ],
    },
    {
      title: "Recruiter metric",
      options: [{ name: "Recruiter", key: "Recruiter", size: 150 }],
    },
  ],
  metrics: [
    {
      title: "Risk",
      options: [
        { name: "Risk level", key: "Risk Group Label", size: 150 },
        { name: "Risk explanation", key: "Risk Explanation", size: 300 },
      ],
    },
    {
      title: "Time metrics",
      options: [
        { name: "Days open", key: "Days Open", size: 150 },
        { name: "Time to fill", key: "Average Time to Fill(in days)", size: 150 },
        { name: "Fill probability (%)", key: "Fill Probability", size: 150 },
      ],
    },
    {
      title: "Funnel details",
      options: [
        { name: "Funnel", key: "Order Type", size: 250 },
        { name: "Withdrawals", key: "Withdrawns", size: 100 },
      ],
    },
    {
      title: "Spend metric",
      options: [{ name: "Spend", key: "Total Spend", size: 120 }],
    },
  ],
};

// Helper function to get columns based on selected dimensions and metrics
export const getColumnsFromSelections = ({
  data,
  source,
  selections,
  showBackfill,
  toggleBackfill,
}) => {
  const currencyKey = getCurrencyKey(data);

  const dimensions = selections?.dimensions || IMPACTED_JOBS_TABLE_DEFAULT_SELECTIONS.dimensions;

  const metrics = selections?.metrics || IMPACTED_JOBS_TABLE_DEFAULT_SELECTIONS.metrics;

  const columnsSelected = {
    dimensions,
    metrics,
    order: parseColumnOrderByColumns({ dimensions, metrics, order: selections?.order }),
  };

  const selectedColumns = !!columnsSelected?.order?.length
    ? columnsSelected.order.flatMap((orderGroup) => orderGroup.options || [])
    : [
        ...(dimensions.flatMap((dim) => dim.options) || []),
        ...(metrics.flatMap((metric) => metric.options) || []),
      ];

  return selectedColumns.map((col, index) => ({
    header:
      col.name === "Funnel"
        ? (headerProps) => (
            <FunnelHeader
              onToggleBackfill={toggleBackfill}
              showBackfill={showBackfill}
              headerProps={headerProps}
              header={col.name}
            />
          )
        : col.name === "Order title"
          ? () => (
              <HeaderTitle>
                <HeaderTitleText>{`${col.name}`}</HeaderTitleText>
                <HeaderTitleSubText>Order ID</HeaderTitleSubText>
              </HeaderTitle>
            )
          : col.name,
    accessorFn: (row) => row[col.key],
    id: JSON.stringify(col),
    backgroundColor: "#F9FAFB",
    size: col.size || 150,
    cell: (cell) => {
      let formatted = cell.getValue();
      if (col.name === "Risk level") {
        return (
          <Tag
            bgColor={RISK_LABEL_MAP[formatted]?.bgColor}
            color={RISK_LABEL_MAP[formatted]?.color}
          >
            {RISK_LABEL_MAP[formatted]?.label || formatted}
          </Tag>
        );
      }
      if (col.name === "Order title") {
        const row = cell.row.original;
        return (
          <JobTitle>
            <JobTitleText>{`${row["Order Title"]}`}</JobTitleText>
            <JobTitleSubText>{`${row["Order ID"]}`}</JobTitleSubText>
          </JobTitle>
        );
      }
      if (col.name === "Location") {
        return <JobTitleSubText>{formatted}</JobTitleSubText>;
      }
      if (col.name === "Time to fill") {
        return formatPredictiveMetrics({ value: cell.getValue(), column: col.name });
      }
      if (col.name === "Fill probability (%)") {
        const row = cell.row.original;
        const fillProbability = parseFloat(cell.getValue() * 100);
        const probablityLabel = row["Fill Probability Label"];
        const color = (() => {
          const key = Object.entries(FILL_PROBABILITY_LABEL_MAP).find(
            ([key, item]) => item.label === probablityLabel
          )?.[0];
          return FILL_PROBABILITY_LABEL_MAP[key]?.color;
        })();
        return (
          <FillProbability>
            <TextContainer>
              <JobTitleText>
                {formatPredictiveMetrics({ value: cell.getValue(), column: col.name })}
              </JobTitleText>{" "}
              |{" "}
              <JobTitleSubText style={{ whiteSpace: "nowrap" }}>{probablityLabel}</JobTitleSubText>
            </TextContainer>
            <ProgressBar>
              <Progress width={fillProbability} color={color} />
            </ProgressBar>
          </FillProbability>
        );
      }
      if (col.name === "Funnel") {
        const row = cell.row.original;
        return <Funnel data={row} source={source} showBackfill={showBackfill} />;
      }
      if (col.name === "Spend") {
        return formatNumberThousandSeparated(
          parseFloat(cell.getValue() || 0),
          currencyKey,
          "standard",
          0,
          2
        );
      }
      if (col.name === "Risk explanation") {
        const row = cell.row.original;
        const explanations = JSON.parse(row["Risk Explanation"]);
        return (
          <JobTitle>
            {explanations.map((explanation, index) => (
              <JobTitleText key={explanation}>{`${index + 1}. ${explanation}`}</JobTitleText>
            ))}
          </JobTitle>
        );
      }
      if (col.name === "Withdrawals") {
        const row = cell.row.original;
        const explanations = JSON.parse(row["Funnel Stages"]);
        return explanations?.["Original Withdrawn"] || "0";
      }
      if (typeof formatted === "number") {
        formatted = `${formatNumberThousandSeparatedWithoutCurrency(cell.getValue())}`;
        return <RightAlign>{formatted}</RightAlign>;
      }
      if (!formatted) return "N/A";
      return formatted;
    },
    sortType: (rowA, rowB, columnId) => {
      const a = rowA.original[columnId];
      const b = rowB.original[columnId];

      if (typeof a === "number" && typeof b === "number") {
        return a - b;
      }

      if (typeof a === "string" && typeof b === "string") {
        return a.localeCompare(b);
      }

      return 0;
    },
    sortingFn: col.name === "Withdrawals" ? "withdrawnSortingFn" : "alphanumeric",
  }));
};

export const parseColumnOrderByColumns = ({
  dimensions,
  metrics,
  order,
  columnsReference = COLUMNS,
}) => {
  const MAX_FREEZE_LENGTH = 4;
  if (order?.length && order[0].options.length <= MAX_FREEZE_LENGTH) return order;

  const allAvailableOptions = [
    ...dimensions.flatMap((dim) => dim.options),
    ...metrics.flatMap((metric) => metric.options),
  ];

  const availableOptionsMap = allAvailableOptions.reduce((acc, option) => {
    acc[option.key] = option;
    return acc;
  }, {});

  const orderedOptions = columnsReference
    .map((col) => availableOptionsMap[col.key])
    .filter(Boolean);

  const pinnedOptions = orderedOptions.slice(0, MAX_FREEZE_LENGTH);
  const scrollableOptions = orderedOptions.slice(MAX_FREEZE_LENGTH);

  return [
    {
      title: "Pinned columns (Max 4)",
      options: pinnedOptions,
    },
    {
      title: "Scrollable columns",
      options: scrollableOptions,
    },
  ];
};

export const parsePinnedColumns = (columns) => {
  if (!columns?.order?.length) return [];
  return columns.order?.[0].options
    .map((item) => ({ ...item }))
    .map((item) => JSON.stringify(item));
};
