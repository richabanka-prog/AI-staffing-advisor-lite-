import TableWidget from "../../../../widgets/common/TableWidget";
import { GLOBAL_FILTER_KEYS } from "../../../../constants/AppConstants";

const ADDITIONAL_FILTERS = [
  { globalKey: "pageWiseMetricsSort", localKey: "sortBy" },
  { globalKey: "useOldNewTable", localKey: "useOldNewTable" },
];

const WIDGET_IDENTIFIER = "cs_page_wise_metrics";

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
  "showTitle": true,
  "title": "Page wise metrics",
  "sortSelection": true,
  "sortFilterKey": "pageWiseMetricsSort",
  "tableHeight": "50vh",
  "enableInfiniteScroll": true,
  "enableResizing": true,
  "columns": [
    {
      title: "Page",
      key: "Page Name",
    },
    {
      title: "Bounce rate",
      key: "Bounce Rate",
      alignRight: true,
    },
    {
      title: "Average time spent",
      key: "Average Time Spent",
      alignRight: true,
      type: "time",
    },
    {
      title: "Unique visitors",
      key: "Unique Visitors",
      type: "number",
    },
    {
      title: "Total visitors",
      key: "Total Visitors",
      type: "number",
    },
    {
      title: "Page views",
      key: "Event Count",
      type: "number",
    },
    {
      title: "Scroll depth",
      key: "Average Scroll Depth",
      alignRight: true,
    },
  ],
  sortOptions: [
    {
      key: "All",
      display: "All",
    },
    {
      key: "High bounce rate",
      display: "High bounce rate",
    },
    {
      key: "Low bounce rate",
      display: "Low bounce rate",
    },
    {
      key: "High visitors",
      display: "High visitors",
    },
    {
      key: "Low visitors",
      display: "Low visitors",
    },
  ],
  filterTargets: [
    {
      globalKey: "pageWiseMetricsSort",
      localKey: "sort",
    },
  ],
};

export const PAGE_WISE_METRICS_CONFIG_MAP = {
  buildFilterProps,
  buildPayload,
  buildQueryKey,
  identifierKey: WIDGET_IDENTIFIER,
  Component: TableWidget,
  downloadedFileName: "Page Wise Metrics",
  config: CONFIG,
};
