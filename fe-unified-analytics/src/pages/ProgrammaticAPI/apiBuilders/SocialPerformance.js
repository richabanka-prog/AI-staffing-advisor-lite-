import { GLOBAL_FILTER_KEYS } from "../../../constants/AppConstants";
import PieChartWidget from "../../../widgets/common/PieChartWidget";

const ADDITIONAL_FILTERS = ["useOldNewTable"];

const WIDGET_IDENTIFIER = "sales_demo_social_performance";

export const buildQueryKey = ({ advancedFilterOptions, filters }) => {
  const keys = [
    ...Object.values(GLOBAL_FILTER_KEYS),
    ...advancedFilterOptions.map((item) => item.filter),
    ...ADDITIONAL_FILTERS,
  ];

  const filterMap = keys.reduce((acc, key) => {
    if (filters[key]) {
      acc[key] = filters[key];
    }
    return acc;
  }, {});

  return [WIDGET_IDENTIFIER, filterMap];
};

export const buildPayload = ({ filters, advancedFilterOptions }) => {
  const keys = [
    ...Object.values(GLOBAL_FILTER_KEYS),
    ...advancedFilterOptions.map((item) => item.filter),
    ...ADDITIONAL_FILTERS,
  ];

  const filterMap = keys.reduce((acc, key) => {
    if (filters[key]) {
      acc[key] = filters[key];
    }
    return acc;
  }, {});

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

  const isViewMoreDisabled = (() => {
    const clientId = filters[GLOBAL_FILTER_KEYS.CLIENT_ID];
    if (!clientId) {
      return true;
    }
    return false;
  })();

  return { ...filterProps, isViewMoreDisabled };
};

export const config = {
  showTitle: true,
  title: "Social performance",
  optionSelection: true,
  colors: ["#525DC2", "#649EF5", "#59CEE0", "#85CB8B"],
  viewMore: true,
  labelKey: "Platform",
  viewMoreDisabledText: "Kindly choose a specific client to access detailed analytics.",
  filters: [
    {
      name: "metric",
      optionIdKey: "key",
      optionValueKey: "display",
      options: [
        {
          display: "Clicks",
          key: "Clicks",
        },
        {
          display: "Applies",
          key: "Applies",
        },
        {
          display: "Hires",
          key: "Hires",
        },
        {
          display: "Spend",
          key: "Spend",
          type: "currency",
        },
        {
          display: "Apply Starts",
          key: "Apply Starts",
        },
      ],
    },
  ],
  orientation: "vertical",
  chartHeight: 180,
  chartWidth: 180,
};

export const SOCIAL_PERFORMANCE_CONFIG_MAP = {
  buildFilterProps,
  buildPayload,
  buildQueryKey,
  identifierKey: WIDGET_IDENTIFIER,
  Component: PieChartWidget,
  downloadedFileName: "Social performance",
  config,
};
