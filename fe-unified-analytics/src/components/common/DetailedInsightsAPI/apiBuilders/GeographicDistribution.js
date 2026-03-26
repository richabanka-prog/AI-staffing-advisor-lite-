import GeographicDistributionWidget from "../../../../widgets/common/GeographicDistributionWidget";
import TableWidget from "../../../../widgets/Programmatic/TableWidget";

import { GLOBAL_FILTER_KEYS } from "../../../../constants/AppConstants";

const TITLE = "Geographic distribution";
const MAIN_WIDGET_IDENTIFIER = "geographical_distribution";
const FILTER_WIDGET_IDENTIFIER = "geographic";
const WIDGET_IDENTIFIER_GRAPH = "geographical_distribution_detailed_insights_graph";
const WIDGET_IDENTIFIER_TABLE = "geographical_distribution_detailed_insights_table";

const ADDITIONAL_FILTERS = [
  { globalKey: "geographicDistributionFilter", localKey: "statsDisplayParameter" },
  { globalKey: "useOldNewTable", localKey: "useOldNewTable" },
];

export const buildQueryKey = ({ advancedFilterOptions, filters, type = "graph" }) => {
  if (!filters) return null;

  const keys = [
    ...Object.values(GLOBAL_FILTER_KEYS),
    ...advancedFilterOptions.map((item) => item.filter),
  ];

  const filterMap = keys.reduce((acc, key) => {
    if (filters[key]) {
      acc[key] = filters[key];
    }
    return acc;
  }, {});

  const identifier = (() => {
    let id = MAIN_WIDGET_IDENTIFIER;
    if (type === "graph") id = WIDGET_IDENTIFIER_GRAPH;
    if (type === "table") id = WIDGET_IDENTIFIER_TABLE;
    if (type === "filter") id = FILTER_WIDGET_IDENTIFIER;
    id = `${id}_${type}}`;
    return id;
  })();

  if (type === "filter") return [identifier, filterMap];

  ADDITIONAL_FILTERS.forEach((item) => {
    if (filters[item.globalKey]) {
      filterMap[item.localKey] = filters[item.globalKey];
    }
  });

  return [identifier, filterMap];
};

export const buildPayload = ({ filters, advancedFilterOptions, type = "graph" }) => {
  if (!filters) return null;

  const keys = [
    ...Object.values(GLOBAL_FILTER_KEYS),
    ...advancedFilterOptions.map((item) => item.filter),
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

  if (type === "filter") {
    filterMap["widgetFilter"] = FILTER_WIDGET_IDENTIFIER;
  }

  return {
    filters: filterMap,
  };
};

export const buildFilterProps = ({ filters, config }) => {
  if (!filters) return null;
  const filterTargets = config?.filterTargets || [];
  const metricFilters = ["geographicDistributionFilter"];

  const filterProps = filterTargets.reduce((acc, item) => {
    if (!!filters[item.globalKey]) {
      acc[item.localKey] = filters[item.globalKey];
    }
    if (item.localKey === "metrics") {
      acc.metric = filters?.[metricFilters[0]];
      acc.columns = [
        {
          key: filters?.[metricFilters[0]],
        },
      ];
    }
    return acc;
  }, {});

  return filterProps;
};

export const processWidgetData = ({ data, config, filters, type = "table" }) => {
  if (type !== "table") return data;

  const selectedCountry = filters?.geographicDistributionCountryFilter;
  const countryKey = "Joveo Country";
  return data.filter((item) => item[countryKey] === selectedCountry);
};

export const FILTER_CONFIG = {
  title: "Performance metrics",
  inputType: "radio",
  groupKey: "Attribute Group",
  labelKey: "Attribute Label",
  valueKey: "Attributes",
  filtersToUpdate: [
    {
      name: "geographicDistributionFilter",
    },
  ],
  defaultFilters: [
    {
      name: "Spend",
    },
  ],
};

export const WIDGET_CONFIG = {
  showTitle: false,
  viewMore: false,
  countryKey: "Joveo Country",
  stateKey: "Joveo State",
  hcKey: "Hc Key",
  countryFilter: true,
  filterTargets: [
    {
      globalKey: "geographicDistributionCountryFilter",
      localKey: "country",
    },
    {
      globalKey: "geographicDistributionFilter",
      localKey: "metric",
    },
  ],
  countryFilterUpdateKey: "geographicDistributionCountryFilter",
  chartHeight: 280,
};

export const TABLE_CONFIG = {
  pagination: false,
  fillEmptyRows: true,
  dynamicColumns: true,
  dynamicRows: false,
  currencyKey: "Currency",
  columns: [
    {
      title: "State",
      key: "Joveo State",
    },
    {
      title: "$$1",
      key: "$$1",
      type: "number",
    },
  ],
  filterTargets: [
    {
      localKey: "metrics",
    },
  ],
  units: [
    {
      name: "spend",
      type: "currency",
    },
    {
      name: "cta",
      type: "percentage",
    },
    {
      name: "cpc",
      type: "currency",
    },
    {
      name: "cpa",
      type: "currency",
    },
    {
      name: "cph",
      type: "currency",
    },
    {
      name: "ath",
      type: "percentage",
    },
  ],
};

export const GEOGRAPHIC_DISTRIBUTION_CONFIG_MAP = {
  title: TITLE,
  filterConfig: FILTER_CONFIG,
  config: {
    graph: WIDGET_CONFIG,
    table: TABLE_CONFIG,
  },
  components: {
    graph: GeographicDistributionWidget,
    table: TableWidget,
  },
  buildQueryKey,
  buildPayload,
  buildFilterProps,
  processWidgetData,
  identifierKey: MAIN_WIDGET_IDENTIFIER,
  downloadedFileName: "Geographic distribution",
};
