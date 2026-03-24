import FunnelWidget from "../../../../widgets/common/FunnelWidget";
import { GLOBAL_FILTER_KEYS } from "../../../../constants/AppConstants";

const ADDITIONAL_FILTERS = [
  { globalKey: "conversionFunnelSource", localKey: "utmSource" },
  { globalKey: "useOldNewTable", localKey: "useOldNewTable" },
];

const WIDGET_IDENTIFIER = "cs_conversion_funnel";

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
  title: "Conversion funnel",
  viewMore: false,
  dataConfig: {
    titleKey: "Metric",
    statKey: "Values",
    dropKey: "Drop from previous state",
  },
  filters: [
    {
      name: "source",
      type: "trigger",
      updateKey: "conversionFunnelSource",
      optionIdKey: "key",
      optionValueKey: "display",
      getOptionsFromFilters: true,
      optionsKey: "sources",
      defaultOption: {
        key: "-NULL",
        display: "All sources",
      },
    },
  ],
  filterTargets: [
    {
      globalKey: "sources",
      localKey: "sources",
    },
    {
      globalKey: "conversionFunnelSource",
      localKey: "source",
    },
  ],
  chartHeight: 220,
  showLogScale: false,
};

export const CONVERSION_FUNNEL_CONFIG_MAP = {
  buildFilterProps,
  buildPayload,
  buildQueryKey,
  identifierKey: WIDGET_IDENTIFIER,
  Component: FunnelWidget,
  downloadedFileName: "Conversion Funnel",
  config: CONFIG,
};
