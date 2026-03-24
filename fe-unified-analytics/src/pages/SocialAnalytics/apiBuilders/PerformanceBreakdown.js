import TableWidget from "../../../widgets/common/TableWidget";
import { GLOBAL_FILTER_KEYS } from "../../../constants/AppConstants";

const ADDITIONAL_FILTERS = [
  { globalKey: "performanceBreakdownBy", localKey: "performanceBreakdownParam" },
  { globalKey: "performanceBreakdownSegment", localKey: "performanceBreakdownSegmentParam" },
  { globalKey: "useOldNewTable", localKey: "useOldNewTable" },
];

const WIDGET_IDENTIFIER = "social_performance_breakdown_by";

export const buildQueryKey = ({ advancedFilterOptions, filters }) => {
  const keys = [
    ...Object.values(GLOBAL_FILTER_KEYS),
    ...advancedFilterOptions?.map((item) => item.filter),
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

  return [WIDGET_IDENTIFIER, filterMap];
};

export const buildPayload = ({ filters, advancedFilterOptions }) => {
  const keys = [
    ...Object.values(GLOBAL_FILTER_KEYS),
    ...advancedFilterOptions?.map((item) => item.filter),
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

  return {
    filters: filterMap,
  };
};

export const buildFilterProps = ({ filters, config }) => {
  const filterTargets = config?.filterTargets || [];

  const filterProps = filterTargets.reduce((acc, item) => {
    if (filters[item.globalKey]) {
      acc[item.localKey] = filters[item.globalKey];
    }
    return acc;
  }, {});

  return filterProps;
};

export const CONFIG = {
  "showTitle": true,
  "title": "Performance breakdown by",
  "optionSelection": true,
  "tableHeight": "50vh",
  "enableInfiniteScroll": true,
  "enableResizing": true,
  "searchEnabled": true,
  "showTotalRow": true,
  "searchPlaceholder": "Search across all columns...",
  "columns": [
    {
      "title": "$$1",
      "key": "$$1",
      size: 500,
      isTotalLabelMetric: true,
    },
    {
      title: "Impressions",
      key: "Impressions",
      type: "number",
    },
    {
      title: "Clicks",
      key: "Clicks",
      type: "number",
    },
    {
      title: "CPC",
      key: "CPC",
      type: "currency",
    },
    {
      title: "CTR",
      key: "CTR (%)",
      alignRight: true,
    },
    {
      title: "Conversions",
      key: "Conversions",
      type: "number",
    },
    {
      title: "Cost per conversion",
      key: "Cost per Conversion",
      type: "currency",
    },
    {
      title: "CPM",
      key: "CPM",
      type: "currency",
    },
    {
      title: "Total spend",
      key: "Total Spend",
      type: "currency",
    },
  ],
  filterTargets: [
    {
      globalKey: "performanceBreakdownBy",
      localKey: "entity",
    },
    {
      globalKey: "campaigns",
      localKey: "campaigns",
    },
  ],
  filters: [
    {
      name: "entity",
      type: "trigger",
      updateKey: "performanceBreakdownBy",
      segmentUpdateKey: "performanceBreakdownSegment",
      optionIdKey: "key",
      optionValueKey: "value",
      getOptionsFromFilters: true,
      optionsKey: "campaigns",
      defaultOption: {
        value: "Campaign",
        key: "campaign",
      },
    },
  ],
};

export const PERFORMANCE_METRICS_CONFIG_MAP = {
  buildFilterProps,
  buildPayload,
  buildQueryKey,
  identifierKey: WIDGET_IDENTIFIER,
  Component: TableWidget,
  downloadedFileName: "Performance Breakdown by",
  config: CONFIG,
};
