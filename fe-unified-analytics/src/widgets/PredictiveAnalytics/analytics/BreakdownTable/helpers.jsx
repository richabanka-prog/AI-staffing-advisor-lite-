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
  EmailText,
  OrderPurposeContainer,
  OrderPurposeChip,
} from "./styles";

import Funnel from "./Funnel";

import {
  formatNumberThousandSeparated,
  formatNumberThousandSeparatedWithoutCurrency,
  getCurrencyKey,
} from "../../../../utils/helpers";
import {
  FILL_PROBABILITY_LABEL_MAP,
  RISK_LABEL_MAP,
} from "../../../../pages/PredictiveAnalytics/constants";
import { parseColumnOrder } from "../../../../pages/Reports/helpers";
import { formatPredictiveMetrics } from "../../../../utils/predictiveAnalyticsFormatters";
import { useState } from "react";
import { Tooltip, Box } from "@mui/material";
import ContentCopyOutlinedIcon from "@mui/icons-material/ContentCopyOutlined";
import InfoOutlinedIcon from "@mui/icons-material/InfoOutlined";
import FunnelHeader from "./FunnelHeader";
import {
  GLOBAL_FILTER_KEYS,
  PREDICTIVE_ANALYTICS_IDENTIFIERS,
} from "../../../../constants/AppConstants";

const CopyOrderId = ({ orderId, tooltipLabel = "Copy Order ID" }) => {
  const [copied, setCopied] = useState(false);

  const handleCopy = (e) => {
    e.stopPropagation();
    navigator.clipboard.writeText(orderId).then(() => {
      setCopied(true);
      setTimeout(() => setCopied(false), 1500);
    });
  };

  return (
    <Tooltip title={copied ? "Copied!" : tooltipLabel} arrow>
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

export const getUniqueIssuesFromData = (data) => {
  if (!Array.isArray(data) || !data.length) return [];
  const issueSet = new Set();
  data.forEach((row) => {
    const issues = parseIssues(row?.issues);
    issues.forEach((issue) => issueSet.add(issue));
  });
  return Array.from(issueSet).map((key) => ({
    key,
    label: key.replace(/_/g, " ").replace(/\b\w/g, (char) => char.toUpperCase()),
  }));
};

export const ISSUE_TAG_COLORS = {
  Stale: { bgColor: "#FFF3E0", color: "#E65100" },
  "Client communication": { bgColor: "#E3F2FD", color: "#1565C0" },
  "Order Management": { bgColor: "#FFF2F4", color: "#D32F2F" },
  "Recruiter Management": { bgColor: "#EDE7F6", color: "#5C6BC0" },
  Sourcing: { bgColor: "#E8F5E9", color: "#2E7D32" },
  "Funnel Bottleneck": { bgColor: "#FFF8E1", color: "#F57C00" },
};

export const parseIssues = (issuesValue) => {
  if (!issuesValue) return [];
  if (Array.isArray(issuesValue)) return issuesValue;
  try {
    const parsed = JSON.parse(issuesValue);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
};

const MAX_VISIBLE_ISSUES = 3;

// Maps column display name → API sortBy value for server-side sorting
export const SORTABLE_COLUMNS = {
  "Days open": "daysOpen",
  "Time to fill": "timeToFill",
  "Fill probability": "fillProbability",
  Spend: "spend",
  "Total hires": "totalHires",
  "Risk level": "risk",
};

// Maps column display name → API report fields
export const COLUMN_TO_FIELDS_MAP = {
  "Order title": ["orderId", "orderTitle", "jobCategory"],
  "Risk level": ["riskGroupLabel"],
  "Order purpose": ["order_purpose", "is_evergreen"],
  Issues: ["issues"],
  "Recruiter assigned": ["recruiterName", "recruiter"],
  "Days open": ["daysOpen"],
  "Time to fill": ["timeToFill"],
  "Fill probability": ["fillProbability", "fillProbabilityLabel"],
  "Order Company": ["orderCompany"],
  Funnel: ["funnelStages", "funnelStagesOrder"],
  "Cost Center": ["costCenter"],
  Region: ["region"],
  Branch: ["branch"],
  "Sub brand": ["subBrand"],
  Location: ["location"],
  Spend: ["spend"],
  Campaign: ["campaign"],
  Country: ["country"],
  "Total hires": ["totalHires"],
};

export const getFieldsFromSelections = (selections) => {
  if (!selections) return [];
  const dimensions = selections.dimensions || [];
  const metrics = selections.metrics || [];
  const allColumns = [
    ...dimensions.flatMap((d) => d.options),
    ...metrics.flatMap((m) => m.options),
  ];
  const fields = new Set();
  allColumns.forEach((col) => {
    const mapped = COLUMN_TO_FIELDS_MAP[col.name];
    if (mapped) mapped.forEach((f) => fields.add(f));
  });
  return [...fields];
};

const ADDITIONAL_FILTERS = [
  { globalKey: "sourceType", localKey: "sourceType" },
  { globalKey: "searchText", localKey: "searchFilter" },
  { globalKey: "upToDateParam", localKey: "upToDateParam" },
  { globalKey: "useOldNewTable", localKey: "useOldNewTable" },
  // Persona scoping (conditionally included via combinedFilters).
  { globalKey: "managerId", localKey: "managerId" },
  { globalKey: "recruiterId", localKey: "recruiterId" },
  { globalKey: "managerIdFilter", localKey: "managerIdFilter" },
  { globalKey: "recruiterIdFilter", localKey: "recruiterIdFilter" },
  // Local-filter UI keys (AddFiltersButton + Evergreen feature).
  { globalKey: "orderPurpose", localKey: "orderPurpose" },
  { globalKey: "riskGroupLabel", localKey: "riskGroupLabel" },
  { globalKey: "fillProbabilityLabel", localKey: "fillProbabilityLabel" },
  { globalKey: "timeToFillLabel", localKey: "timeToFillLabel" },
];

const COLUMNS = [
  { name: "Order title", key: "Order Title", size: 350 },
  { name: "Risk level", key: "Risk Group Label", size: 100 },
  { name: "Order purpose", key: "order_purpose", size: 160 },
  { name: "Issues", key: "issues", size: 200 },
  { name: "Recruiter assigned", key: "Recruiter", size: 200 },
  { name: "Days open", key: "Days Open", size: 100 },
  { name: "Time to fill", key: "Average Time to Fill(in days)", size: 150 },
  { name: "Fill probability", key: "Fill Probability", size: 180 },
  { name: "Order Company", key: "Order Company", size: 200 },
  { name: "Funnel", key: "Order Type", size: 120 },
  { name: "Cost Center", key: "Cost Center", size: 100 },
  { name: "Region", key: "Region", size: 100 },
  { name: "Branch", key: "Branch", size: 100 },
  { name: "Sub brand", key: "Subbrand", size: 100 },
  { name: "Location", key: "Order Location", size: 250 },
  { name: "Spend", key: "Total Spend", size: 100 },
  { name: "Campaign", key: "Campaign Name", size: 150 },
  { name: "Country", key: "Order Country", size: 150 },
  { name: "Total hires", key: "total_hires", size: 120 },
];

export const BREAKDOWN_TABLE_COLUMN_DEFAULTS = {
  dimensions: [
    {
      title: "Order details",
      options: [
        { name: "Order title", key: "Order Title", size: 350 },
        { name: "Order purpose", key: "order_purpose", size: 160 },
        { name: "Campaign", key: "Campaign Name", size: 150 },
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
        { name: "Country", key: "Order Country", size: 150 },
      ],
    },
    {
      title: "Location details",
      options: [{ name: "Location", key: "Order Location", size: 250 }],
    },
    {
      title: "Recruiter details",
      options: [{ name: "Recruiter assigned", key: "Recruiter", size: 200 }],
    },
  ],
  metrics: [
    {
      title: "Risk",
      options: [
        { name: "Risk level", key: "Risk Group Label", size: 150 },
        { name: "Issues", key: "issues", size: 200 },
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
    },
    {
      title: "Funnel details",
      options: [{ name: "Funnel", key: "Order Type", size: 120 }],
    },
    {
      title: "Hire & Spend metrics",
      options: [
        { name: "Total hires", key: "total_hires", size: 120 },
        { name: "Spend", key: "Total Spend", size: 120 },
      ],
    },
  ],
};

export const BREAKDOWN_TABLE_DEFAULT_SELECTIONS = {
  dimensions: [
    {
      title: "Order details",
      options: [
        { name: "Order title", key: "Order Title", size: 350 },
        { name: "Order purpose", key: "order_purpose", size: 160 },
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
    },
    {
      title: "Location details",
      options: [{ name: "Location", key: "Order Location", size: 250 }],
    },
    {
      title: "Recruiter details",
      options: [{ name: "Recruiter assigned", key: "Recruiter", size: 200 }],
    },
  ],
  metrics: [
    {
      title: "Risk",
      options: [
        { name: "Risk level", key: "Risk Group Label", size: 150 },
        { name: "Issues", key: "issues", size: 200 },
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
    },
    {
      title: "Funnel details",
      options: [{ name: "Funnel", key: "Order Type", size: 120 }],
    },
  ],
};

export const parsePinnedColumns = (columns) => {
  if (!columns?.order?.length) return [];
  return columns.order?.[0].options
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
  onOrderClick,
}) => {
  const currencyKey = getCurrencyKey(data);

  const dimensions = selections?.dimensions || BREAKDOWN_TABLE_DEFAULT_SELECTIONS.dimensions;

  const metrics = selections?.metrics || BREAKDOWN_TABLE_DEFAULT_SELECTIONS.metrics;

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
                <HeaderTitleText>Order</HeaderTitleText>
                <HeaderTitleSubText>Order category • Order ID</HeaderTitleSubText>
              </HeaderTitle>
            )
          : col.name,
    accessorFn: (row) => row[col.key],
    id: JSON.stringify(col),
    enableSorting: !!SORTABLE_COLUMNS[col.name],
    backgroundColor: "#FCFDFE",
    size: col.size || 150,
    cell: (cell) => {
      let formatted = cell.getValue();
      if (col.name === "Risk level") {
        const key = Object.entries(RISK_LABEL_MAP).find(
          ([key, item]) => item.label === formatted
        )?.[0];
        return (
          <Tag bgColor={RISK_LABEL_MAP[key]?.bgColor} color={RISK_LABEL_MAP[key]?.color}>
            {RISK_LABEL_MAP[formatted]?.label || formatted}
          </Tag>
        );
      }
      if (col.name === "Order purpose") {
        const row = cell.row.original;
        const rawPurpose = row["order_purpose"];
        const isEvergreen = String(row["is_evergreen"]).toLowerCase() === "yes";
        const purposeLabel = rawPurpose
          ? String(rawPurpose).charAt(0).toUpperCase() + String(rawPurpose).slice(1).toLowerCase()
          : null;
        if (!purposeLabel && !isEvergreen) return "N/A";
        return (
          <OrderPurposeContainer>
            {purposeLabel && <OrderPurposeChip color="#3D5AFE">{purposeLabel}</OrderPurposeChip>}
            {isEvergreen && <OrderPurposeChip color="#388E3C">Evergreen</OrderPurposeChip>}
          </OrderPurposeContainer>
        );
      }
      if (col.name === "Issues") {
        const issues = parseIssues(cell.getValue());
        if (!issues?.length) return "-";
        const visible = issues.slice(0, MAX_VISIBLE_ISSUES);
        const overflow = issues.slice(MAX_VISIBLE_ISSUES);
        return (
          <IssueTagsContainer>
            {visible.map((issue) => (
              <IssueTag key={issue}>{issue}</IssueTag>
            ))}
            {overflow.length > 0 && (
              <Tooltip
                arrow
                componentsProps={{
                  tooltip: {
                    sx: {
                      backgroundColor: "#FFFFFF",
                      color: "#3D4759",
                      boxShadow: "0px 4px 12px rgba(0, 0, 0, 0.1)",
                      padding: "8px 12px",
                      "& .MuiTooltip-arrow": {
                        color: "#FFFFFF",
                      },
                    },
                  },
                }}
                title={
                  <Box>
                    <Box
                      sx={{
                        display: "flex",
                        alignItems: "center",
                        gap: "4px",
                        mb: "6px",
                        fontFamily: "'SF Pro Text', -apple-system, BlinkMacSystemFont, sans-serif",
                        fontWeight: 500,
                        fontSize: "12px",
                        lineHeight: "18px",
                        color: "#3D4759",
                      }}
                    >
                      <InfoOutlinedIcon sx={{ fontSize: 14, color: "#718096" }} />
                      Issues
                    </Box>
                    <Box sx={{ display: "flex", flexWrap: "wrap", gap: "4px" }}>
                      {overflow.map((issue) => (
                        <IssueTag key={issue}>{issue}</IssueTag>
                      ))}
                    </Box>
                  </Box>
                }
              >
                <IssueOverflowTag>+{overflow.length}</IssueOverflowTag>
              </Tooltip>
            )}
          </IssueTagsContainer>
        );
      }
      if (col.name === "Order title") {
        const row = cell.row.original;
        const orderId = row["Order ID"];
        const category = row["Order Category"];
        const categoryLabel = category
          ? category.charAt(0).toUpperCase() + category.slice(1).toLowerCase()
          : "N/A";
        return (
          <JobTitle>
            <Tooltip
              title={row["Order Title"] || ""}
              arrow
              placement="top"
              componentsProps={{
                tooltip: {
                  sx: {
                    backgroundColor: "#FFFFFF",
                    color: "text.dark",
                    fontSize: "12px",
                    fontWeight: 400,
                    border: "1px solid #E2E8F0",
                    "& .MuiTooltip-arrow": {
                      color: "#FFFFFF",
                      "&::before": { border: "1px solid #E2E8F0" },
                    },
                  },
                },
              }}
            >
              <OrderLink
                onClick={(e) => {
                  e.stopPropagation();
                  if (onOrderClick) {
                    onOrderClick(row);
                  }
                }}
              >
                {row["Order Title"]}
              </OrderLink>
            </Tooltip>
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
        return formatted;
      }
      if (col.name === "Recruiter assigned") {
        const row = cell.row.original;
        const recruiterName = row["recruiter_name"];
        const recruiterEmail = row["Recruiter"];
        if (!recruiterName && !recruiterEmail) return "N/A";
        return (
          <JobTitle>
            {recruiterName && <JobTitleText>{recruiterName}</JobTitleText>}
            {recruiterEmail && (
              <OrderSubRow>
                <EmailText>{recruiterEmail?.toLowerCase() ?? "N/A"}</EmailText>
                <CopyOrderId orderId={recruiterEmail} tooltipLabel="Copy email" />
              </OrderSubRow>
            )}
          </JobTitle>
        );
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
                {formatPredictiveMetrics({
                  value: cell.getValue(),
                  column: col.name,
                })}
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
      if (typeof formatted === "number") {
        formatted = `${formatNumberThousandSeparatedWithoutCurrency(cell.getValue())}`;
        return <RightAlign>{formatted}</RightAlign>;
      }
      if (!formatted) return "N/A";
      return formatted;
    },
    ...(SORTABLE_COLUMNS[col.name] && {
      sortingFn: "alphanumeric",
    }),
  }));
};

export const parseColumnOrderByColumns = ({
  dimensions,
  metrics,
  order,
  columnsReference = COLUMNS,
}) => {
  const MAX_FREEZE_LENGTH = 2;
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
      title: "Pinned columns (Max 2)",
      options: pinnedOptions,
    },
    {
      title: "Scrollable columns",
      options: scrollableOptions,
    },
  ];
};

export const buildPayload = ({
  filters,
  advancedFilterOptions,
  widgetId,
  searchText,
  issuesFilter = [],
  pageNumber = 1,
  pageSize = 10,
  sortBy = "",
  sortOrder = "DESC",
  enabled = true,
}) => {
  const productId = PREDICTIVE_ANALYTICS_IDENTIFIERS.apiIdentifierKey;
  if (!filters) {
    return { queryKey: null, payload: null, apiIdentifier: widgetId, enabled: false, productId };
  }
  const keys = [
    ...Object.values(GLOBAL_FILTER_KEYS),
    ...advancedFilterOptions?.map((item) => item.field),
  ];

  const filterMap = keys.reduce((acc, key) => {
    if (filters[key]) {
      acc[key] = filters[key];
    }
    return acc;
  }, {});

  ADDITIONAL_FILTERS.forEach((item) => {
    if (filters[item.globalKey]) {
      filterMap[item.localKey] = filters[item.globalKey];
    }
  });

  const issuesFilterStr = issuesFilter.length ? issuesFilter.join(", ") : "";

  const payload = {
    filters: {
      ...filterMap,
      searchFilter: searchText || "",
      ...(issuesFilterStr && { issuesFilter: issuesFilterStr }),
      pageNumber,
      pageSize,
      ...(sortBy && { sortBy }),
      ...(sortBy && { sortOrder }),
    },
  };

  return {
    queryKey: [
      widgetId,
      filters,
      searchText,
      issuesFilterStr,
      pageNumber,
      pageSize,
      sortBy,
      sortOrder,
    ],
    payload,
    apiIdentifier: widgetId,
    enabled: !!enabled && !!filters?.[GLOBAL_FILTER_KEYS.ACCOUNT_ID],
    productId,
  };
};
