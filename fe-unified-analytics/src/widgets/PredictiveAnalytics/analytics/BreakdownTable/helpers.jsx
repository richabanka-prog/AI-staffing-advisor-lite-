import {
  FillProbability,
  HeaderTitle,
  HeaderTitleSubText,
  HeaderTitleText,
  IssueTag,
  IssueTagsContainer,
  IssueOverflowTag,
  JobTitle,
  JobTitleSubText,
  JobTitleText,
  OrderLink,
  OrderSubRow,
  CopyIconButton,
  Progress,
  ProgressBar,
  RightAlign,
  Tag,
  TextContainer,
  TextContainer,
} from "./styles";

import Funnel from "./Funnel";

import {
  formatNumberThousandSeparated,
  formatNumberThousandSeparatedWithoutCurrency,
  getCurrencyKey,
  getCurrencyKey,
} from "../../../../utils/helpers";
import {
  FILL_PROBABILITY_LABEL_MAP,
  RISK_LABEL_MAP,
} from "../../../../pages/PredictiveAnalytics/constants";
import {
  FILL_PROBABILITY_LABEL_MAP,
  RISK_LABEL_MAP,
} from "../../../../pages/PredictiveAnalytics/constants";
import { parseColumnOrder } from "../../../../pages/Reports/helpers";
import { formatPredictiveMetrics } from "../../../../utils/predictiveAnalyticsFormatters";
import { useState } from "react";
import { Tooltip } from "@mui/material";
import ContentCopyOutlinedIcon from "@mui/icons-material/ContentCopyOutlined";
import FunnelHeader from "./FunnelHeader";
import {
  GLOBAL_FILTER_KEYS,
  PREDICTIVE_ANALYTICS_IDENTIFIERS,
} from "../../../../constants/AppConstants";
import {
  GLOBAL_FILTER_KEYS,
  PREDICTIVE_ANALYTICS_IDENTIFIERS,
} from "../../../../constants/AppConstants";

const CopyOrderId = ({ orderId }) => {
  const [copied, setCopied] = useState(false);

  const handleCopy = (e) => {
    e.stopPropagation();
    navigator.clipboard.writeText(orderId).then(() => {
      setCopied(true);
      setTimeout(() => setCopied(false), 1500);
    });
  };

  return (
    <Tooltip title={copied ? "Copied!" : "Copy Order ID"} arrow>
      <CopyIconButton onClick={handleCopy}>
        <ContentCopyOutlinedIcon sx={{ fontSize: 14 }} />
      </CopyIconButton>
    </Tooltip>
  );
};

export const ISSUE_TYPES = [
  { key: "Client communication", label: "Client communication" },
  { key: "Order Management", label: "Order Management" },
  { key: "Recruiter Management", label: "Recruiter Management" },
  { key: "Sourcing", label: "Sourcing" },
  { key: "Funnel Bottleneck", label: "Funnel Bottleneck" },
];

export const ISSUE_TAG_COLORS = {
  Stale: { bgColor: "#FFF3E0", color: "#E65100" },
  Stale: { bgColor: "#FFF3E0", color: "#E65100" },
  "Client communication": { bgColor: "#E3F2FD", color: "#1565C0" },
  "Order Management": { bgColor: "#FFF2F4", color: "#D32F2F" },
  "Recruiter Management": { bgColor: "#EDE7F6", color: "#5C6BC0" },
  Sourcing: { bgColor: "#E8F5E9", color: "#2E7D32" },
  Sourcing: { bgColor: "#E8F5E9", color: "#2E7D32" },
  "Funnel Bottleneck": { bgColor: "#FFF8E1", color: "#F57C00" },
};

const MOCK_ISSUES_POOL = [
  ["Stale", "Client communication", "Order Management", "Sourcing"],
  [],
  ["Stale", "Client communication"],
  ["Client communication"],
  [
    "Stale",
    "Client communication",
    "Recruiter Management",
    "Funnel Bottleneck",
  ],
  [],
  ["Sourcing"],
  ["Client communication", "Order Management"],
  [],
  ["Stale", "Funnel Bottleneck"],
];

export const getMockIssues = (index) => MOCK_ISSUES_POOL[index % MOCK_ISSUES_POOL.length];

export const injectMockIssues = (data) => {
  if (!data?.length) return data;
  return data.map((row, index) => ({
    ...row,
    Issues: getMockIssues(index),
  }));
};

const MAX_VISIBLE_ISSUES = 2;

const ADDITIONAL_FILTERS = [
  { globalKey: "sourceType", localKey: "sourceType" },
  { globalKey: "searchText", localKey: "searchFilter" },
  { globalKey: "upToDateParam", localKey: "upToDateParam" },
  { globalKey: "useOldNewTable", localKey: "useOldNewTable" },
];
  { globalKey: "useOldNewTable", localKey: "useOldNewTable" },
];

const COLUMNS = [
  { name: "Order title", key: "Order Title", size: 350 },
  { name: "Risk level", key: "Risk Group Label", size: 100 },
  { name: "Issues", key: "Issues", size: 200 },
  { name: "Order status", key: "Order Status", size: 250 },
  { name: "Order Company", key: "Order Company", size: 100 },
  { name: "Cost Center", key: "Cost Center", size: 100 },
  { name: "Region", key: "Region", size: 100 },
  { name: "Branch", key: "Branch", size: 100 },
  { name: "Sub brand", key: "Subbrand", size: 100 },
  { name: "Location", key: "Order Location", size: 250 },
  { name: "Days open", key: "Days Open", size: 100 },
  { name: "Time to fill", key: "Average Time to Fill(in days)", size: 150 },
  { name: "Fill probability (%)", key: "Fill Probability", size: 180 },
  { name: "Funnel", key: "Order Type", size: 120 },
  { name: "Withdrawals", key: "Withdrawns", size: 150 },
  // { name: "Order type", key: "Job Type", size: 150 },
  { name: "Campaign", key: "Campaign Name", size: 150 },
  { name: "Job group", key: "Job Group", size: 250 },
  { name: "Spend", key: "Total Spend", size: 100 },
  { name: "Recruiter", key: "Recruiter", size: 150 },
];
];

export const BREAKDOWN_TABLE_COLUMN_DEFAULTS = {
  dimensions: [
    {
      title: "Order details",
      options: [
        { name: "Order title", key: "Order Title", size: 350 },
        { name: "Order status", key: "Order Status", size: 150 },
        { name: "Job group", key: "Job Group", size: 200 },
        { name: "Campaign", key: "Campaign Name", size: 150 },
      ],
      ],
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
      ],
    },
    {
      title: "Location details",
      options: [{ name: "Location", key: "Order Location", size: 250 }],
      options: [{ name: "Location", key: "Order Location", size: 250 }],
    },
    {
      title: "Recruiter details",
      options: [{ name: "Recruiter assigned", key: "Recruiter", size: 200 }],
    },
      options: [{ name: "Recruiter assigned", key: "Recruiter", size: 200 }],
    },
  ],
  metrics: [
    {
      title: "Risk",
      options: [
        { name: "Risk level", key: "Risk Group Label", size: 150 },
        { name: "Issues", key: "Issues", size: 200 },
      ],
      ],
    },
    {
      title: "Time metrics",
      options: [
        { name: "Days open", key: "Days Open", size: 100 },
        {
          name: "Time to fill",
          key: "Average Time to Fill(in days)",
          size: 150,
        },
        { name: "Fill probability", key: "Fill Probability", size: 180 },
      ],
      ],
    },
    {
      title: "Funnel details",
      options: [
        { name: "Funnel", key: "Order Type", size: 120 },
        { name: "Withdrawals", key: "Withdrawns", size: 150 },
      ],
      ],
    },
    {
      title: "Spend metric",
      options: [{ name: "Spend", key: "Total Spend", size: 120 }],
    },
  ],
};
      options: [{ name: "Spend", key: "Total Spend", size: 120 }],
    },
  ],
};

export const BREAKDOWN_TABLE_DEFAULT_SELECTIONS = {
  dimensions: [
    {
      title: "Order details",
      options: [
        { name: "Order title", key: "Order Title", size: 350 },
        { name: "Order status", key: "Order Status", size: 150 },
        { name: "Job group", key: "Job Group", size: 200 },
        { name: "Campaign", key: "Campaign Name", size: 150 },
      ],
      ],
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
      ],
    },
    {
      title: "Location details",
      options: [{ name: "Location", key: "Order Location", size: 250 }],
      options: [{ name: "Location", key: "Order Location", size: 250 }],
    },
    {
      title: "Recruiter details",
      options: [{ name: "Recruiter assigned", key: "Recruiter", size: 200 }],
    },
      options: [{ name: "Recruiter assigned", key: "Recruiter", size: 200 }],
    },
  ],
  metrics: [
    {
      title: "Risk",
      options: [
        { name: "Risk level", key: "Risk Group Label", size: 150 },
        { name: "Issues", key: "Issues", size: 200 },
      ],
      ],
    },
    {
      title: "Time metrics",
      options: [
        { name: "Days open", key: "Days Open", size: 100 },
        {
          name: "Time to fill",
          key: "Average Time to Fill(in days)",
          size: 150,
        },
        { name: "Fill probability", key: "Fill Probability", size: 180 },
      ],
      ],
    },
    {
      title: "Funnel details",
      options: [
        { name: "Funnel", key: "Order Type", size: 120 },
        { name: "Withdrawals", key: "Withdrawns", size: 150 },
      ],
      ],
    },
    {
      title: "Spend metric",
      options: [{ name: "Spend", key: "Total Spend", size: 120 }],
    },
  ],
};
      options: [{ name: "Spend", key: "Total Spend", size: 120 }],
    },
  ],
};

export const parsePinnedColumns = (columns) => {
  if (!columns?.order?.length) return [];
  if (!columns?.order?.length) return [];
  return columns.order?.[0].options
    .map((item) => ({ ...item }))
    .map((item) => JSON.stringify(item));
};
    .map((item) => ({ ...item }))
    .map((item) => JSON.stringify(item));
};

export const getColumnsFromSelections = ({
  data,
  config,
  source,
  selections,
  showBackfill,
  toggleBackfill,
}) => {
export const getColumnsFromSelections = ({
  data,
  config,
  source,
  selections,
  showBackfill,
  toggleBackfill,
}) => {
  const currencyKey = getCurrencyKey(data);

  const dimensions =
    selections?.dimensions || BREAKDOWN_TABLE_DEFAULT_SELECTIONS.dimensions;

  const metrics =
    selections?.metrics || BREAKDOWN_TABLE_DEFAULT_SELECTIONS.metrics;

  const columnsSelected = {
    dimensions,
    metrics,
    order: parseColumnOrderByColumns({
      dimensions,
      metrics,
      order: selections?.order,
    }),
  };

  const selectedColumns = columnsSelected.order?.length
    ? columnsSelected.order.flatMap((orderGroup) => orderGroup.options || [])
    ? columnsSelected.order.flatMap((orderGroup) => orderGroup.options || [])
    : [
        ...(dimensions.flatMap((dim) => dim.options) || []),
        ...(metrics.flatMap((metric) => metric.options) || []),
      ];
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
                <HeaderTitleText>Order</HeaderTitleText>
                <HeaderTitleSubText>
                  Order category • Order ID
                </HeaderTitleSubText>
              </HeaderTitle>
            )
          : col.name,
    accessorFn: (row) => row[col.key],
    id: JSON.stringify(col),
    backgroundColor: "#FCFDFE",
    size: col.size || 150,
    cell: (cell) => {
      let formatted = cell.getValue();
      if (col.name === "Risk level") {
        const key = Object.entries(RISK_LABEL_MAP).find(
          ([key, item]) => item.label === formatted,
        )?.[0];
        return (
          <Tag
            bgColor={RISK_LABEL_MAP[key]?.bgColor}
            color={RISK_LABEL_MAP[key]?.color}
          >
            {RISK_LABEL_MAP[formatted]?.label || formatted}
          </Tag>
        );
      }
      if (col.name === "Issues") {
        const issues = cell.getValue();
        if (!issues?.length) return "-";
        const visible = issues.slice(0, MAX_VISIBLE_ISSUES);
        const overflowCount = issues.length - MAX_VISIBLE_ISSUES;
        return (
          <IssueTagsContainer>
            {visible.map((issue) => (
              <IssueTag
                key={issue}
                bgColor={ISSUE_TAG_COLORS[issue]?.bgColor || "#F1F5F9"}
                color={ISSUE_TAG_COLORS[issue]?.color || "#475467"}
              >
                {issue}
              </IssueTag>
            ))}
            {overflowCount > 0 && <IssueOverflowTag>+{overflowCount}</IssueOverflowTag>}
          </IssueTagsContainer>
        );
      }
      if (col.name === "Order title") {
        const row = cell.row.original;
        const orderId = row["Order ID"];
        const category = row["Order Category"];
        const categoryLabel = category
          ? category.charAt(0).toUpperCase() + category.slice(1).toLowerCase()
          : "";
        return (
          <JobTitle>
            <OrderLink
              onClick={(e) => {
                e.stopPropagation();
                console.log("Order ID:", orderId);
              }}
            >
              {row["Order Title"]}
            </OrderLink>
            <OrderSubRow>
              <JobTitleSubText>
                {categoryLabel} &bull; {orderId}
              </JobTitleSubText>
              <CopyOrderId orderId={orderId} />
            </OrderSubRow>
          </JobTitle>
        );
      }
      if (col.name === "Location") {
        return <JobTitleSubText>{formatted}</JobTitleSubText>;
        return <JobTitleSubText>{formatted}</JobTitleSubText>;
      }
      if (col.name === "Time to fill") {
        return formatPredictiveMetrics({
          value: cell.getValue(),
          column: col.name,
        });
      }
      if (col.name === "Fill probability") {
        const row = cell.row.original;
        const fillProbability = parseInt(cell.getValue() * 100);
        const probablityLabel = row["Fill Probability Label"];
        const probablityLabel = row["Fill Probability Label"];
        const color = (() => {
          const key = Object.entries(FILL_PROBABILITY_LABEL_MAP).find(
            ([key, item]) => item.label === probablityLabel,
          )?.[0];
          return FILL_PROBABILITY_LABEL_MAP[key]?.color;
        })();
        return (
          <FillProbability>
            <TextContainer>
              <JobTitleText>
                {formatPredictiveMetrics({
                  value: cell.getValue(),
                  column: col.name,
                })}
              </JobTitleText>{" "}
              |{" "}
              <JobTitleSubText style={{ whiteSpace: "nowrap" }}>
                {probablityLabel}
              </JobTitleSubText>
            </TextContainer>
            <ProgressBar>
              <Progress width={fillProbability} color={color} />
            </ProgressBar>
          </FillProbability>
        );
      }
      if (col.name === "Funnel") {
        const row = cell.row.original;
        return (
          <Funnel data={row} source={source} showBackfill={showBackfill} />
        );
      }
      if (col.name === "Spend") {
        return formatNumberThousandSeparated(
          parseFloat(cell.getValue() || 0),
          currencyKey,
          "standard",
          0,
          2,
        );
      }
      if (col.name === "Withdrawals") {
        const row = cell.row.original;
        const explanations = JSON.parse(row["Funnel Stages"]);
        return explanations?.["Original Withdrawn"] || "N/A";
        const explanations = JSON.parse(row["Funnel Stages"]);
        return explanations?.["Original Withdrawn"] || "N/A";
      }
      if (typeof formatted === "number") {
        formatted = `${formatNumberThousandSeparatedWithoutCurrency(
          cell.getValue(),
        )}`;
        return <RightAlign>{formatted}</RightAlign>;
      }
      if (!formatted) return "N/A";
      if (!formatted) return "N/A";
      return formatted;
    },
    sortType: (rowA, rowB, columnId) => {
      const a = rowA.original[columnId];
      const b = rowB.original[columnId];

      if (typeof a === "number" && typeof b === "number") {
      if (typeof a === "number" && typeof b === "number") {
        return a - b;
      }

      if (typeof a === "string" && typeof b === "string") {
      if (typeof a === "string" && typeof b === "string") {
        return a.localeCompare(b);
      }

      return 0;
    },
    sortingFn:
      col.name === "Withdrawals" ? "withdrawnSortingFn" : "alphanumeric",
  }));
};

export const parseColumnOrderByColumns = ({
  dimensions,
  metrics,
  order,
  columnsReference = COLUMNS,
}) => {
export const parseColumnOrderByColumns = ({
  dimensions,
  metrics,
  order,
  columnsReference = COLUMNS,
}) => {
  const MAX_FREEZE_LENGTH = 2;
  if (order?.length && order[0].options.length <= MAX_FREEZE_LENGTH)
    return order;

  const allAvailableOptions = [
    ...dimensions.flatMap((dim) => dim.options),
    ...metrics.flatMap((metric) => metric.options),
    ...dimensions.flatMap((dim) => dim.options),
    ...metrics.flatMap((metric) => metric.options),
  ];

  const availableOptionsMap = allAvailableOptions.reduce((acc, option) => {
    acc[option.key] = option;
    return acc;
  }, {});

  const orderedOptions = columnsReference
    .map((col) => availableOptionsMap[col.key])
    .map((col) => availableOptionsMap[col.key])
    .filter(Boolean);

  const pinnedOptions = orderedOptions.slice(0, MAX_FREEZE_LENGTH);
  const scrollableOptions = orderedOptions.slice(MAX_FREEZE_LENGTH);

  return [
    {
      title: "Pinned columns (Max 2)",
      options: pinnedOptions,
      options: pinnedOptions,
    },
    {
      title: "Scrollable columns",
      options: scrollableOptions,
    },
      options: scrollableOptions,
    },
  ];
};

export const buildPayload = ({
  filters,
  advancedFilterOptions,
  widgetId,
  searchText,
  pageNumber = 1,
  pageSize = 10,
  enabled = true,
}) => {
  const productId = PREDICTIVE_ANALYTICS_IDENTIFIERS.apiIdentifierKey;
  const productId = PREDICTIVE_ANALYTICS_IDENTIFIERS.apiIdentifierKey;
  const keys = [
    ...Object.values(GLOBAL_FILTER_KEYS),
    ...advancedFilterOptions?.map((item) => item.field),
  ];
  ];

  const filterMap = keys.reduce((acc, key) => {
    if (filters[key]) {
      acc[key] = filters[key];
      acc[key] = filters[key];
    }
    return acc;
  }, {});
    return acc;
  }, {});

  ADDITIONAL_FILTERS.forEach((item) => {
    if (filters[item.globalKey]) {
      filterMap[item.localKey] = filters[item.globalKey];
      filterMap[item.localKey] = filters[item.globalKey];
    }
  });
  });

  const payload = {
    filters: {
      ...filterMap,
      searchFilter: searchText || "",
      pageNumber,
      pageSize,
    },
  };
  };

  return {
    queryKey: [widgetId, filters, searchText, pageNumber, pageSize],
    payload,
    apiIdentifier: widgetId,
    enabled: !!enabled && !!filters?.[GLOBAL_FILTER_KEYS.ACCOUNT_ID],
    productId,
  };
};

  };
};
