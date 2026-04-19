import TableWidget from "../../../widgets/common/TableWidget";
import { GLOBAL_FILTER_KEYS } from "../../../constants/AppConstants";

const ADDITIONAL_FILTERS = [
  { globalKey: "campaignBreakdownSort", localKey: "sortBy" },
  { globalKey: "useOldNewTable", localKey: "useOldNewTable" },
];

const WIDGET_IDENTIFIER = "crm_campaign_breakdown";

export const buildQueryKey = ({ advancedFilterOptions = [], filters }) => {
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

export const buildPayload = ({ filters, advancedFilterOptions = [] }) => {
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
  showTitle: true,
  title: "Campaign breakdown",
  sortSelection: true,
  sortFilterKey: "campaignBreakdownSort",
  tableHeight: "50vh",
  enableInfiniteScroll: true,
  showTotalRow: true,
  enableResizing: true,
  searchEnabled: true,
  searchPlaceholder: "Search across all columns...",
  columns: [
    {
      title: "Campaign",
      key: "Campaign",
      size: 250,
      isTotalLabelMetric: true,
    },
    {
      title: "Campaign type",
      key: "Campaign type",
    },
    {
      title: "Delivery rate",
      key: "Delivery Rate",
      type: "ratio",
    },
    {
      title: "Open rate",
      key: "Open Rate",
      type: "ratio",
    },
    {
      title: "Click rate",
      key: "Click Rate",
      type: "ratio",
    },
    {
      title: "Audience",
      key: "Audience",
      type: "number",
    },
    {
      title: "Delivery",
      key: "Delivered",
      type: "number",
    },
    {
      title: "Opens",
      key: "Opens",
      type: "number",
    },
  ],
  filterTargets: [
    {
      globalKey: "campaignBreakdownSort",
      localKey: "sort",
    },
  ],
};

export const CAMPAIGN_BREAKDOWN_CONFIG_MAP = {
  buildFilterProps,
  buildPayload,
  buildQueryKey,
  identifierKey: WIDGET_IDENTIFIER,
  Component: TableWidget,
  downloadedFileName: "Campaign Breakdown",
  config: CONFIG,
};
