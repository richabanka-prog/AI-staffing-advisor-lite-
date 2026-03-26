import StatListWidget from "../../../../widgets/common/StatListWidget";
import { GLOBAL_FILTER_KEYS } from "../../../../constants/AppConstants";

const ADDITIONAL_FILTERS = [
  { globalKey: "category", localKey: "category" },
  { globalKey: "location", localKey: "location" },
  { globalKey: "useOldNewTable", localKey: "useOldNewTable" },
];

const WIDGET_IDENTIFIER = "market_insights_hiring_difficulty_breakdown";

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
  title: "Hiring difficulty breakdown",
  titleAtTop: true,
  iconHeight: 24,
  iconWidth: 24,
  titleKey: "Title",
  valueKey: "Value",
  descriptionKey: "Description",
  iconKey: "Icon",
  orientation: "horizontal",
};

export const HIRING_DIFFICULTY_BREAKDOWN_CONFIG_MAP = {
  buildFilterProps,
  buildPayload,
  buildQueryKey,
  identifierKey: WIDGET_IDENTIFIER,
  Component: StatListWidget,
  downloadedFileName: "Hiring Difficulty Breakdown",
  config: CONFIG,
};
