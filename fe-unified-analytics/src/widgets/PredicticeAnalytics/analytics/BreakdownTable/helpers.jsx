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
  TextContainer
} from "./styles";

import Funnel from "./Funnel";

import {
  formatNumberThousandSeparated,
  formatNumberThousandSeparatedWithoutCurrency,
  getCurrencyKey
} from "../../../../utils/helpers";
import { RISK_LABEL_MAP } from "../../../../pages/PredictiveAnalytics/constants";
import { parseColumnOrder } from "../../../../pages/Reports/helpers";
import { formatPredictiveMetrics } from "../../../../utils/predictiveAnalyticsFormatters";
import { useState } from "react";
import FunnelHeader from "./FunnelHeader";
import { LOOKER_FILTER_KEYS } from "../../../../constants/AppConstants";

const ADDITIONAL_FILTERS = [
  { globalKey: "sourceType", localKey: "sourceType" },
  { globalKey: "searchText", localKey: "searchFilter" },
  { globalKey: "upToDateParam", localKey: "upToDateParam" },
  { globalKey: "useOldNewTable", localKey: "useOldNewTable" }
]

const COLUMNS = [
  { name: "Order title", key: "Job Title", size: 250 },
  { name: "Risk level", key: "Risk Group Label", size: 100 },
  { name: "Order category", key: "Job Category", size: 200 },
  { name: "Order status", key: "Job Status", size: 250 },
  { name: "Location", key: "Location", size: 250 },
  { name: "Days open", key: "Days Open", size: 250 },
  { name: "Time to fill", key: "Average Time to Fill(in days)", size: 150 },
  { name: "Fill probability (%)", key: "Fill Probability", size: 180 },
  { name: "Funnel", key: "Job Type", size: 250 },
  { name: "Withdrawals", key: "Withdrawns", size: 150 },
  // { name: "Order type", key: "Job Type", size: 150 },
  { name: "Campaign", key: "Campaign Name", size: 150 },
  { name: "Order group", key: "Job Group", size: 250 },
  { name: "Spend", key: "Total Spend", size: 100 },
  { name: "Recruiter", key: "Recruiter", size: 150 },
  { name: "Risk explanation", key: "Risk Explanation", size: 150 },
]

export const BREAKDOWN_TABLE_COLUMN_DEFAULTS = {
  dimensions: [
    {
      title: "Order details",
      options: [
        { name: "Order title", key: "Job Title", size: 250 },
        { name: "Order category", key: "Job Category", size: 200 },
        { name: "Order status", key: "Job Status", size: 150 },
        { name: "Order group", key: "Job Group", size: 200 },
        { name: "Campaign", key: "Campaign Name", size: 150 },
        // { name: "Source", key: "Job Company", size: 200 },
      ]
    },
    {
      title: "Organisational details",
      options: [
        { name: "Client", key: "Job Company", size: 200 },
        // Cost center not available in API data
      ]
    },
    {
      title: "Location details",
      options: [
        { name: "Location", key: "Location", size: 250 },
      ]
    },
    {
      title: "Recruiter details",
      options: [
        { name: "Recruiter assigned", key: "Recruiter", size: 200 },
        // Best recruiter match not available in API data
      ]
    }
  ],
  metrics: [
    {
      title: "Risk",
      options: [
        { name: "Risk level", key: "Risk Group Label", size: 150 },
        { name: "Risk explanation", key: "Risk Explanation", size: 250 },
      ]
    },
    {
      title: "Time metrics",
      options: [
        { name: "Days open", key: "Days Open", size: 250 },
        { name: "Time to fill", key: "Average Time to Fill(in days)", size: 150 },
        { name: "Fill probability", key: "Fill Probability", size: 180 },
      ]
    },
    {
      title: "Funnel details",
      options: [
        { name: "Funnel", key: "Job Type", size: 120 },
        { name: "Withdrawals", key: "Withdrawns", size: 150 },
      ]
    },
    {
      title: "Spend metric",
      options: [
        { name: "Spend", key: "Total Spend", size: 120 },
      ]
    }
  ]
}

// Default selected columns for initial load
export const BREAKDOWN_TABLE_DEFAULT_SELECTIONS = {
  dimensions: [
    {
      title: "Order details",
      options: [
        { name: "Order title", key: "Job Title", size: 250 },
        { name: "Order category", key: "Job Category", size: 200 },
        { name: "Order status", key: "Job Status", size: 150 },
        { name: "Order group", key: "Job Group", size: 200 },
        { name: "Campaign", key: "Campaign Name", size: 150 },
      ]
    },
    {
      title: "Location details",
      options: [
        { name: "Location", key: "Location", size: 250 },
      ]
    },
    {
      title: "Recruiter details",
      options: [
        { name: "Recruiter assigned", key: "Recruiter", size: 200 },
      ]
    }
  ],
  metrics: [
    {
      title: "Risk",
      options: [
        { name: "Risk level", key: "Risk Group Label", size: 150 },
      ]
    },
    {
      title: "Time metrics",
      options: [
        { name: "Days open", key: "Days Open", size: 250 },
        { name: "Time to fill", key: "Average Time to Fill(in days)", size: 150 },
        { name: "Fill probability", key: "Fill Probability", size: 180 },
      ]
    },
    {
      title: "Funnel details",
      options: [
        { name: "Funnel", key: "Job Type", size: 120 },
        { name: "Withdrawals", key: "Withdrawns", size: 150 },
      ]
    },
    {
      title: "Spend metric",
      options: [
        { name: "Spend", key: "Total Spend", size: 120 },
      ]

    }
  ]
}

export const parsePinnedColumns = (columns) => {
  if (!columns?.order?.length) return []
  return columns.order?.[0].options
    .map(item => ({ ...item }))
    .map(item => JSON.stringify(item))
}


export const getColumnsFromSelections = ({ data, config, source, selections, showBackfill, toggleBackfill }) => {
  const currencyKey = getCurrencyKey(data);

  const dimensions = selections?.dimensions || BREAKDOWN_TABLE_DEFAULT_SELECTIONS.dimensions;

  const metrics = selections?.metrics || BREAKDOWN_TABLE_DEFAULT_SELECTIONS.metrics;

  const columnsSelected = {
    dimensions,
    metrics,
    order: parseColumnOrderByColumns({ dimensions, metrics, order: selections?.order })
  };

  const selectedColumns = columnsSelected.order?.length
    ? columnsSelected.order.flatMap(orderGroup => orderGroup.options || [])
    : [
      ...dimensions.flatMap(dim => dim.options) || [],
      ...metrics.flatMap(metric => metric.options) || []
    ];

  return selectedColumns.map((col, index) => ({
    header: col.name === "Funnel"
      ? (headerProps) => (
        <FunnelHeader
          onToggleBackfill={toggleBackfill}
          showBackfill={showBackfill}
          headerProps={headerProps}
          header={col.name}
        />
      )
      : col.name === "Order title" ? () => (
        <HeaderTitle>
          <HeaderTitleText>{`${col.name}`}</HeaderTitleText>
          <HeaderTitleSubText>Order ID</HeaderTitleSubText>
        </HeaderTitle>
      ) : col.name,
    accessorFn: (row) => row[col.key],
    id: JSON.stringify(col),
    backgroundColor: "#F9FAFB",
    size: col.size || 150,
    cell: (cell) => {
      let formatted = cell.getValue();
      if (col.name === "Risk level") {
        return <Tag
          bgColor={RISK_LABEL_MAP[formatted]?.bgColor}
          color={RISK_LABEL_MAP[formatted]?.color}
        >{RISK_LABEL_MAP[formatted]?.label || formatted}</Tag>
      }
      if (col.name === "Order title") {
        const row = cell.row.original;
        return (
          <JobTitle>
            <JobTitleText>{`${row["Job Title"]}`}</JobTitleText>
            <JobTitleSubText>{`${row["Job ID"]}`}</JobTitleSubText>
          </JobTitle>
        )
      }
      if (col.name === "Order category") {
        return <JobTitleSubText>{formatted?.toLocaleLowerCase().charAt(0).toUpperCase() + formatted?.toLocaleLowerCase().slice(1)}</JobTitleSubText>
      }
      if (col.name === "Location") {
        return <JobTitleSubText>{formatted}</JobTitleSubText>
      }
      if (col.name === "Time to fill") {
        return formatPredictiveMetrics({ value: cell.getValue(), column: col.name })
      }
      if (col.name === "Fill probability") {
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
      if (col.name === "Funnel") {
        const row = cell.row.original;
        return <Funnel data={row} source={source} showBackfill={showBackfill} />
      }
      if (col.name === "Spend") {
        return formatNumberThousandSeparated(parseFloat(cell.getValue() || 0), currencyKey, "standard", 0, 2)
      }
      if (col.name === "Risk explanation") {
        const row = cell.row.original;
        const explanations = JSON.parse(row["Risk Explanation"])
        return <JobTitle>
          {
            explanations.map((explanation, index) => (
              <JobTitleText key={explanation}>{`${index + 1}. ${explanation}`}</JobTitleText>
            ))
          }
        </JobTitle>
      }
      if (col.name === "Withdrawals") {
        const row = cell.row.original;
        const explanations = JSON.parse(row["Funnel Stages"])
        return explanations?.["Original Withdrawn"] || "N/A"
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
    sortType: (rowA, rowB, columnId) => {
      const a = rowA.original[columnId];
      const b = rowB.original[columnId];

      if (typeof a === 'number' && typeof b === 'number') {
        return a - b;
      }

      if (typeof a === 'string' && typeof b === 'string') {
        return a.localeCompare(b);
      }

      return 0;
    },
    sortingFn: col.name === "Withdrawals" ? "withdrawnSortingFn" : "alphanumeric"
  }));
};

export const parseColumnOrderByColumns = ({ dimensions, metrics, order, columnsReference = COLUMNS }) => {
  const MAX_FREEZE_LENGTH = 4;
  if (order?.length && order[0].options.length <= MAX_FREEZE_LENGTH) return order;

  const allAvailableOptions = [
    ...dimensions.flatMap(dim => dim.options),
    ...metrics.flatMap(metric => metric.options)
  ];

  const availableOptionsMap = allAvailableOptions.reduce((acc, option) => {
    acc[option.key] = option;
    return acc;
  }, {});

  const orderedOptions = columnsReference
    .map(col => availableOptionsMap[col.key])
    .filter(Boolean);

  const pinnedOptions = orderedOptions.slice(0, MAX_FREEZE_LENGTH);
  const scrollableOptions = orderedOptions.slice(MAX_FREEZE_LENGTH);

  return [
    {
      title: "Pinned columns (Max 4)",
      options: pinnedOptions
    },
    {
      title: "Scrollable columns",
      options: scrollableOptions
    }
  ];
};

export const buildPayload = ({
  filters,
  advancedFilterOptions,
  widgetId,
  searchText,
  enabled = true
}) => {
  const keys = [
    ...Object.values(LOOKER_FILTER_KEYS),
    ...advancedFilterOptions?.map((item) => item.field),
    "date"
  ]

  const filterMap = keys.reduce((acc, key) => {
    if (filters[key]) {
      acc[key] = filters[key]
    }
    return acc
  }, {})

  ADDITIONAL_FILTERS.forEach((item) => {
    if (filters[item.globalKey]) {
      filterMap[item.localKey] = filters[item.globalKey]
    }
  })

  const payload = {
    filters: { ...filterMap, searchFilter: searchText },
  }

  return {
    queryKey: [widgetId, filters, searchText],
    payload,
    apiIdentifier: widgetId,
    enabled: !!enabled && !!filters?.[LOOKER_FILTER_KEYS.ACCOUNT_ID]
  }
}