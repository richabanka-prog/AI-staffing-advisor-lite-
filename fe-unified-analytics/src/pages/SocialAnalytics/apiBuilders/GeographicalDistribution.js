import GeographicalDistributionWidget from "../../../widgets/common/GeographicDistributionWidget";
import { GLOBAL_FILTER_KEYS } from "../../../constants/AppConstants";

const ADDITIONAL_FILTERS = [{ globalKey: "useOldNewTable", localKey: "useOldNewTable" }];

const WIDGET_IDENTIFIER = "social_geographical_distribution";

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

export const geographicDistributionConfig = {
  chartHeight: 120,
  showTitle: true,
  title: "Geographic distribution",
  optionSelection: true,
  countrySelection: true,
  countryKey: "Country",
  stateKey: "State",
  hcKey: "Hc Key",
  viewMore: false,
  showLegends: true,
  parseFromPrevious: true,
  prevCurrentKey: "Prev Current",
  progressBarColor: "#3F51B5",
  showBanner: true,
  legendsTableColumns: [
    {
      display: "State",
      key: "State",
      filterType: "normal",
      type: "string",
      columnWidth: "40%",
      textAlign: "left",
    },
    {
      "display": "dynamicTitle",
      "filterType": "metricFilter",
      "key": "key",
      "isProgressValue": true,
      "type": "dynamic",
      "columnWidth": "30%",
      "textAlign": "right"
    },
    {
      "display": "Trend",
      "filterType": "metricFilter",
      "key": "diffKey",
      "diffType": "percentage",
      "type": "diff",
      "isProgressValue": true,
      "columnWidth": "30%",
      "textAlign": "right"
    }
  ],
  "options": [
    {
      "key": "Impressions",
      "display": "Impressions",
      "diffKey": "Impressions Diff",
      "type": "number"
    },
    {
      "key": "Clicks",
      "display": "Clicks",
      "diffKey": "Clicks Diff",
      "type": "number"
    },
    {
      "key": "Conversions",
      "display": "Conversions",
      "diffKey": "Conversions Diff",
      "type": "number"
    },
    {
      "key": "Total Spend",
      "display": "Spend",
      "diffKey": "Spend Diff",
      "type": "currency"
    },
  ],
  options: [
    {
      key: "Impressions",
      display: "Impressions",
      diffKey: "Impressions Diff",
      type: "number",
    },
    {
      key: "Clicks",
      display: "Clicks",
      diffKey: "Clicks Diff",
      type: "number",
    },
    {
      key: "Conversions",
      display: "Conversions",
      diffKey: "Conversions Diff",
      type: "number",
    },
    {
      key: "Total Spend",
      display: "Spend",
      diffKey: "Spend Diff",
      type: "currency",
    },
  ],
  filterTargets: [
    {
      globalKey: "defaultCountry",
      localKey: "defaultCountry",
    },
  ],
  chartHeight: 280,
};

export const GEOGRAPHICAL_DISTRIBUTION_CONFIG_MAP = {
  buildFilterProps,
  buildPayload,
  buildQueryKey,
  identifierKey: WIDGET_IDENTIFIER,
  Component: GeographicalDistributionWidget,
  downloadedFileName: "Geographical Distribution",
  config: geographicDistributionConfig,
};
