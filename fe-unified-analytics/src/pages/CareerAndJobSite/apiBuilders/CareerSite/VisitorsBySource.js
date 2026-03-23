import PieChartWidget from "../../../../widgets/common/PieChartWidget";
import { GLOBAL_FILTER_KEYS } from "../../../../constants/AppConstants";

const ADDITIONAL_FILTERS = [{ globalKey: "useOldNewTable", localKey: "useOldNewTable" }];

const WIDGET_IDENTIFIER = "cs_total_visitors_by_source";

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
  "title": "Total visitors by source",
  "optionSelection": false,
  "colors": [
    "#7681E8",
    "#649EF5",
    "#59CEE0",
    "#C5E08C",
    "#9FA6B2"
  ],
  "labelKey": "Event Source",
  "valueKey": "Total Visitors",
  "options": [
    {
      key: "Total Applies",
      display: "Total Applies",
    },
    {
      key: "Total Hires",
      display: "Total Hires",
    },
  ],
  orientation: "horizontal",
  chartHeight: 200,
  chartWidth: 200,
};

export const VISITORS_BY_SOURCE_CONFIG_MAP = {
  buildFilterProps,
  buildPayload,
  buildQueryKey,
  identifierKey: WIDGET_IDENTIFIER,
  Component: PieChartWidget,
  downloadedFileName: "Total Visitors by Source",
  config: CONFIG,
};
