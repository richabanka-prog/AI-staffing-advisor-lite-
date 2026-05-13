import LineChartWidget from "../../../widgets/common/LineChartWidget";
import { GLOBAL_FILTER_KEYS } from "../../../constants/AppConstants";

const ADDITIONAL_FILTERS = [
  { globalKey: "talentPoolTrendMetric", localKey: "talentPoolCandidates" },
  { globalKey: "talentPoolTrendLocation", localKey: "talentPoolLocation" },
  { globalKey: "useOldNewTable", localKey: "useOldNewTable" },
];

const WIDGET_IDENTIFIER = "crm_talent_pool_trend";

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
  title: "Talent pool trend",
  infoText:
    "This widget shows unique candidates per day. A candidate may be counted on multiple days if they engaged multiple times during the selected period, so these numbers may not match with the Talent Pool widget.",
  xAxisKey: "Date",
  yAxisKey: "Candidates",
  color: "#525DC2",
  xAxisLabel: "Dates",
  yAxisLabel: "Candidates in pool",
  filters: [
    {
      name: "location",
      type: "trigger",
      updateKey: "talentPoolTrendLocation",
      optionIdKey: "key",
      optionValueKey: "display",
      getOptionsFromFilters: true,
      optionsKey: "locations",
      defaultOption: {
        key: "",
        display: "All Locations",
      },
    },
    {
      name: "metric",
      type: "trigger",
      updateKey: "talentPoolTrendMetric",
      optionIdKey: "key",
      optionValueKey: "display",
      options: [
        {
          key: "total^_candidates",
          display: "Total candidates",
        },
        {
          key: "new^_candidates",
          display: "New candidates",
        },
        {
          key: "engaged^_candidates",
          display: "Engaged candidates",
        },
        {
          key: "applicants",
          display: "Applicants",
        },
        {
          key: "outreached^_candidates",
          display: "Outreached candidates",
        },
      ],
    },
  ],
  filterTargets: [
    {
      globalKey: "locations",
      localKey: "locations",
    },
    {
      globalKey: "talentPoolTrendLocation",
      localKey: "location",
    },
    {
      globalKey: "talentPoolTrendMetric",
      localKey: "metric",
    },
  ],
  chartHeight: 280,
};

export const TALENT_POOL_TREND_CONFIG_MAP = {
  buildFilterProps,
  buildPayload,
  buildQueryKey,
  identifierKey: WIDGET_IDENTIFIER,
  Component: LineChartWidget,
  downloadedFileName: "Talent Pool Trend",
  config: CONFIG,
};
