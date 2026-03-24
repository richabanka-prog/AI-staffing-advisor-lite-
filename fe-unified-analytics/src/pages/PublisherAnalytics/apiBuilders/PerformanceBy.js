import CompareWidget from "../../../widgets/SocialAnalytics/CompareWidget";
import { GLOBAL_FILTER_KEYS } from "../../../constants/AppConstants";

const ADDITIONAL_FILTERS = [{ globalKey: "useOldNewTable", localKey: "useOldNewTable" }];

const WIDGET_IDENTIFIER = "sales_demo_performance_by";

export const buildQueryKey = ({ advancedFilterOptions = [], filters }) => {
  const keys = [
    ...Object.values(GLOBAL_FILTER_KEYS),
    ...(advancedFilterOptions?.map((item) => item.filter) || []),
    "date",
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
    ...(advancedFilterOptions?.map((item) => item.filter) || []),
    "date",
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

const performanceByConfig = {
  showTitle: true,
  title: "Performance by",
  height: 200,
  optionSelection: true,
  plotRatio: true,
  legends: false,
  multiColor: false,
  xAxisKey: "Publisher Name",
  plotRatio: true,
  filters: [
    {
      name: "metrics",
      selectionType: "multi",
      options: [
        {
          display: "Applies",
          key: "Applies",
        },
        {
          display: "CPA",
          key: "CPA",
        },
        {
          display: "CPC",
          key: "CPC",
        },
        {
          display: "CPH",
          key: "CPH",
        },
        {
          display: "Clicks",
          key: "Clicks",
        },
        {
          display: "Hires",
          key: "Hires",
        },
        {
          display: "Spend",
          key: "Spend",
        },
      ],
    },
  ],
};

export const PERFORMANCE_BY_CONFIG_MAP = {
  buildFilterProps,
  buildPayload,
  buildQueryKey,
  identifierKey: WIDGET_IDENTIFIER,
  Component: CompareWidget,
  downloadedFileName: "Performance by",
  config: performanceByConfig,
};
