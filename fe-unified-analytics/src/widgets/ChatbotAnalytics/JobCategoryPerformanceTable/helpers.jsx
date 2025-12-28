import {
  CategoryText,
  HeaderTitle,
  HeaderTitleSubText,
  HeaderTitleText,
  RightAlign
} from "./styles";

import {
  formatNumberThousandSeparated,
  formatNumberThousandSeparatedWithoutCurrency,
  getCurrencyKey
} from "../../../utils/helpers";
import { LOOKER_FILTER_KEYS } from "../../../constants/AppConstants";

const ADDITIONAL_FILTERS = [
  { globalKey: "useOldNewTable", localKey: "useOldNewTable" }
]

// Define your columns here - these will be customized for job category performance
const COLUMNS = [
  { name: "Job Category", key: "Job Category", size: 250 },
  { name: "Apply Finish", key: "Apply Complete", size: 150 },
  { name: "Apply Start", key: "Apply Start", size: 180 },
  { name: "Conversations", key: "Conversations", size: 150 },
  { name: "Interview Scheduled", key: "Interview Scheduled", size: 180 },
  { name: "Questions Answered", key: "Questions Answered", size: 150 },
  { name: "Time Saved", key: "Time Saved", size: 120 },
]

export const JOB_CATEGORY_TABLE_COLUMN_DEFAULTS = {
  dimensions: [
    {
      title: "Job Category Details",
      options: [
        { name: "Job Category", key: "Job Category", size: 250 },
      ]
    },
  ],
  metrics: [
    {
      title: "Interaction Metrics",
      options: [
        { name: "Apply Finish", key: "Apply Complete", size: 150 },
        { name: "Apply Start", key: "Apply Start", size: 180 },
        { name: "Conversations", key: "Conversations", size: 180 },
        { name: "Interview Scheduled", key: "Interview Scheduled", size: 180 },
        { name: "Questions Answered", key: "Questions Answered", size: 180 },
      ]
    },
    {
      title: "Performance Metrics",
      options: [
        { name: "Time Saved", key: "Time Saved", size: 120 },
      ]
    }
  ]
}

// Default selected columns for initial load
export const JOB_CATEGORY_TABLE_DEFAULT_SELECTIONS = {
  dimensions: [
    {
      title: "Job Category Details",
      options: [
        { name: "Job Category", key: "Job Category", size: 250 },
      ]
    },
  ],
  metrics: [
    {
      title: "Interaction Metrics",
      options: [
        { name: "Apply Finish", key: "Apply Complete", size: 150 },
        { name: "Apply Start", key: "Apply Start", size: 180 },
        { name: "Conversations", key: "Conversations", size: 180 },
        { name: "Interview Scheduled", key: "Interview Scheduled", size: 180 },
        { name: "Questions Answered", key: "Questions Answered", size: 180 },
      ]
    },
    {
      title: "Performance Metrics",
      options: [
        { name: "Time Saved", key: "Time Saved", size: 120 },
      ]
    },
  ]
}

export const parsePinnedColumns = (columns) => {
  if (!columns?.order?.length) return []
  return columns.order?.[0].options
    .map(item => ({ ...item }))
    .map(item => JSON.stringify(item))
}


export const getColumnsFromSelections = ({ data, config, source, selections }) => {
  const currencyKey = getCurrencyKey(data);

  const dimensions = selections?.dimensions || JOB_CATEGORY_TABLE_DEFAULT_SELECTIONS.dimensions;
  const metrics = selections?.metrics || JOB_CATEGORY_TABLE_DEFAULT_SELECTIONS.metrics;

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
    header: col.name === "Job Category" ? () => (
      <HeaderTitle>
        <HeaderTitleText>{`${col.name}`}</HeaderTitleText>
      </HeaderTitle>
    ) : <div style={{ textAlign: "right", flex: 1 }}>{col.name}</div>,
    accessorFn: (row) => row[col.key],
    id: JSON.stringify(col),
    backgroundColor: "#F9FAFB",
    size: col.size || 150,
    cell: (cell) => {
      let formatted = cell.getValue();
      
      if (col.name === "Job Category") {
        return (
          <CategoryText>{formatted || "N/A"}</CategoryText>
        )
      }

      // Format time fields
      if (col.name === "Time Saved") {
        const value = parseFloat(formatted);
        if (isNaN(value)) return "N/A";
        return <RightAlign>{`${(value?.toFixed(2)*60).toFixed(2)} seconds`}</RightAlign>;
      }

      // Format number fields
      if (col.name === "Conversations" || 
          col.name === "Interview Scheduled" || 
          col.name === "Questions Answered" ||
          col.name === "Apply Finish" ||
          col.name === "Apply Start") {
        const value = parseFloat(formatted);
        if (isNaN(value)) return "N/A";
        return <RightAlign>{formatNumberThousandSeparatedWithoutCurrency(value)}</RightAlign>;
      }

      if (typeof formatted === "number") {
        formatted = `${formatNumberThousandSeparatedWithoutCurrency(cell.getValue())}`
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
    sortingFn: "alphanumeric"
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
  advancedFilterOptions = [],
  widgetId,
  searchText,
  enabled = true
}) => {
  const keys = [
    ...Object.values(LOOKER_FILTER_KEYS),
    ...advancedFilterOptions?.map((item) => item.filter),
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

