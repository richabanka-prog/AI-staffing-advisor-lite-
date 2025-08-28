import React from "react";
import { formatNumberThousandSeparated, formatNumberThousandSeparatedWithoutCurrency, getCurrencyKey } from "../../../../utils/helpers";
import { FillProbability, JobTitle, JobTitleSubText, JobTitleText, Progress, ProgressBar, RightAlign, Tag, TextContainer } from "./styles";
import Funnel from "./Funnel";
import { RISK_LABEL_MAP } from "../../../../pages/PredictiveAnalytics/constants";
import { formatPredictiveMetrics } from "../../../../utils/predictiveAnalyticsFormatters";
import { parseColumnOrder } from "../../../../pages/Reports/helpers";

export const JOB_FILTERS = [
  { key: "Impacted orders", display: "Impacted orders" },
  { key: "All orders", display: "All orders" }
]

const COLUMNS = [
  { display: "Risk level", key: "Risk Group Label" },
  { display: "Order title", key: "Job Title", size: 300 },
  { display: "Location", key: "Location", size: 250 },
  { display: "Days open", key: "Days Open", size: 150 },
  { display: "Time to fill", key: "Average Time to Fill(in days)", size: 150 },
  { display: "Fill probability (%)", key: "Fill Probability", size: 150 },
  { display: "Funnel", key: "Job Type", size: 250 },
  { display: "Withdrawals", key: "Withdrawns" },
  // { display: "Order type", key: "Job Type" },
  { display: "Campaign", key: "Campaign Name", size: 250 },
  { display: "Order group", key: "Job Group", size: 250 },
  { display: "Spend", key: "Total Spend" },
  { display: "Recruiter", key: "Recruiter" },
]

export const IMPACTED_JOBS_TABLE_COLUMN_DEFAULTS = {
  dimensions: [
    {
      title: "Order details",
      options: [
        { name: "Order title", key: "Job Title", size: 300 },
        { name: "Order category", key: "Job Category", size: 200 },
        { name: "Order group", key: "Job Group", size: 250 },
        { name: "Campaign", key: "Campaign Name", size: 250 },
      ]
    },
    {
      title: "Location details",
      options: [
        { name: "Location", key: "Location", size: 250 },
      ]
    },
    {
      title: "Recruiter metric",
      options: [
        { name: "Recruiter", key: "Recruiter", size: 150 },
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
        { name: "Days open", key: "Days Open", size: 150 },
        { name: "Time to fill", key: "Average Time to Fill(in days)", size: 150 },
        { name: "Fill probability (%)", key: "Fill Probability", size: 150 },
      ]
    },
    {
      title: "Funnel details",
      options: [
        { name: "Funnel", key: "Job Type", size: 250 },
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


export const IMPACTED_JOBS_TABLE_DEFAULT_SELECTIONS = {
  dimensions: [
    {
      title: "Order details",
      options: [
        { name: "Order title", key: "Job Title", size: 300 },
        { name: "Order group", key: "Job Group", size: 250 },
        { name: "Campaign", key: "Campaign Name", size: 250 },
      ]
    },
    {
      title: "Location details",
      options: [
        { name: "Location", key: "Location", size: 250 },
      ]
    },
    {
      title: "Recruiter metric",
      options: [
        { name: "Recruiter", key: "Recruiter", size: 150 },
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
        { name: "Days open", key: "Days Open", size: 150 },
        { name: "Time to fill", key: "Average Time to Fill(in days)", size: 150 },
        { name: "Fill probability (%)", key: "Fill Probability", size: 150 },
      ]
    },
    {
      title: "Funnel details",
      options: [
        { name: "Funnel", key: "Job Type", size: 250 },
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

// Helper function to get columns based on selected dimensions and metrics
export const getColumnsFromSelections = ({ data, source, selections }) => {
  const currencyKey = getCurrencyKey(data);

  const dimensions = selections?.dimensions || IMPACTED_JOBS_TABLE_DEFAULT_SELECTIONS.dimensions;
  
  const metrics = selections?.metrics || IMPACTED_JOBS_TABLE_DEFAULT_SELECTIONS.metrics;
  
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
    header: col.name,
    accessorFn: (row) => row[col.key],
    id: `${JSON.stringify(col)}${index}`,
    backgroundColor: "#F9FAFB",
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
            <JobTitleText>{`${row["Job Title"]},`}</JobTitleText>
            <JobTitleSubText>{row["Job Category"]?.toLocaleLowerCase().charAt(0).toUpperCase() + row["Job Category"]?.toLocaleLowerCase().slice(1)}</JobTitleSubText>
          </JobTitle>
        )
      }
      if (col.name === "Location") {
        return <JobTitleSubText>{formatted}</JobTitleSubText>
      }
      if (col.name === "Time to fill") {
        return formatPredictiveMetrics({ value: cell.getValue(), column: col.name })
      }
      if (col.name === "Fill probability (%)") {
        const row = cell.row.original;
        const fillProbability = parseInt(cell.getValue() * 100);
        const probablityLabel = row["Fill Probability Label"]
        const color = (() => {
          if (fillProbability < 20) return "#D32F2F"
          if (fillProbability < 50) return "#FFCC80"
          if (fillProbability < 85) return "#85CB8B"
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
        return <Funnel data={row} source={source} />
      }
      if (col.name === "Spend") {
        return formatNumberThousandSeparated(parseFloat(cell.getValue() || 0), currencyKey, "standard", 0, 2)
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
    size: col.size || 80,
  }));
};

export const getColumns = (data, source) => {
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
      if (col.display === "Order title") {
        const row = cell.row.original;
        return (
          <JobTitle>
            <JobTitleText>{`${row["Job Title"]},`}</JobTitleText>
            <JobTitleSubText>{row["Job Category"]?.toLocaleLowerCase().charAt(0).toUpperCase() + row["Job Category"]?.toLocaleLowerCase().slice(1)}</JobTitleSubText>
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
        const probablityLabel = row["Fill Probability Label"]
        const color = (() => {
          if (fillProbability < 20) return "#D32F2F"
          if (fillProbability < 50) return "#FFCC80"
          if (fillProbability < 85) return "#85CB8B"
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
        return formatNumberThousandSeparated(parseFloat(cell.getValue() || 0), currencyKey, "standard", 0, 2)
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