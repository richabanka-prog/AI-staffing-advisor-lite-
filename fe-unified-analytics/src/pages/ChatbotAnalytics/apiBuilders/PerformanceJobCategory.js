import TableWidget from "../../../widgets/common/TableWidget";
import { GLOBAL_FILTER_KEYS } from "../../../constants/AppConstants";

const ADDITIONAL_FILTERS = [{ globalKey: "useOldNewTable", localKey: "useOldNewTable" }];

const WIDGET_IDENTIFIER = "chatbot_analytics_performance_by_job_category";

export const buildQueryKey = ({ advancedFilterOptions, filters }) => {
  const keys = [
    ...Object.values(GLOBAL_FILTER_KEYS),
    ...(advancedFilterOptions?.map((item) => item.filter) || []),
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
    ...(advancedFilterOptions?.map((item) => item.filter) || []),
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

const config = {
  showTitle: true,
  title: "Performance by job category",
  subtitle: "Detailed breakdown of chatbot effectiveness across different categories",
  infoText: "Metrics are shown only for job categories with completed applications.",
  searchEnabled: true,
  showTotalRow: true,
  "searchPlaceholder": "Search by job category",
  "tableHeight": "50vh",
  "enableInfiniteScroll": true,
  "enableResizing": true,
  "columns": [
    {
      "title": "Job category",
      "key": "Job Category",
      "isTotalLabelMetric": true,
    },
    {
      title: "Conversations",
      key: "Conversations",
      type: "number",
      size: 200,
    },
    {
      title: "Apply start",
      key: "Apply Start",
      type: "number",
      size: 200,
    },
    {
      title: "Apply finish",
      key: "Apply Finish",
      type: "number",
      size: 200,
    },
  ],
};

export const PERFORMANCE_JOB_CATEGORY_CONFIG_MAP = {
  buildFilterProps,
  buildPayload,
  buildQueryKey,
  identifierKey: WIDGET_IDENTIFIER,
  Component: TableWidget,
  downloadedFileName: "Performance by job category",
  config,
};
