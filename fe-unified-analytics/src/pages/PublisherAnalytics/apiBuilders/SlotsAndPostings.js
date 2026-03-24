import StatListWithBreakupChartWidget from "../../../widgets/common/StatListWithBreakupChartWidget";
import { GLOBAL_FILTER_KEYS } from "../../../constants/AppConstants";

const ADDITIONAL_FILTERS = [{ globalKey: "useOldNewTable", localKey: "useOldNewTable" }];

const WIDGET_IDENTIFIER = "sales_demo_slots_and_postings_utilisation";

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

const slotsAndPostingsConfig = {
  showTitle: true,
  title: "Slots and posting utilization",
  orientation: "horizontal",
  dataType: "flat",
  dataMap: [
    {
      label: "Total Slots",
      key: "Total Slots",
      breakup: [
        { label: "Utilized", key: "Utilised Slots" },
        { label: "Vacant", key: "Vacant Slots" },
      ],
    },
    {
      label: "Total Postings",
      key: "Total Postings",
      breakup: [
        { label: "Utilized", key: "Utilised Postings" },
        { label: "Vacant", key: "Vacant Postings" },
      ],
    },
  ],
  colors: ["#525DC2", "#A0AEC0"],
};

export const SLOTS_AND_POSTINGS_CONFIG_MAP = {
  buildFilterProps,
  buildPayload,
  buildQueryKey,
  identifierKey: WIDGET_IDENTIFIER,
  Component: StatListWithBreakupChartWidget,
  downloadedFileName: "Slots and Posting Utilization",
  config: slotsAndPostingsConfig,
};
