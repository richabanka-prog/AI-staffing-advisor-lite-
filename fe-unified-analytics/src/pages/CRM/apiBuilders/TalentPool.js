import StatListWidget from "../../../widgets/common/StatListWidget";
import { GLOBAL_FILTER_KEYS } from "../../../constants/AppConstants";

const ADDITIONAL_FILTERS = [{ globalKey: "useOldNewTable", localKey: "useOldNewTable" }];

const WIDGET_IDENTIFIER = "crm_talent_pool_stats";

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
  title: "Talent pool",
  iconHeight: 24,
  iconWidth: 24,
  titleAtTop: true,
  infoText:
    "This widget shows unique candidates across the selected date range. Each candidate is counted only once regardless of activity on multiple days.",
  metrics: [
    {
      title: "Total candidates",
      key: "Total candidates",
      icon: "CRM__totalSize",
      infoText: "Total unique candidate records in your CRM pool. Not affected by the date filter.",
    },
    {
      title: "Engaged candidates",
      key: "Engaged candidates",
      icon: "CRM__active",
      diffKey: "Engaged Diff (%)",
      infoText:
        "Unique candidates who opened or clicked an outreach message in the selected period. Signals warm, interested talent.",
    },
    {
      title: "Applicants",
      key: "Applicants",
      icon: "CRM__relevant",
      diffKey: "Applicants Diff (%)",
      infoText:
        "Unique candidates who submitted an application in the selected period. Measures how well your outreach converts to action.",
    },
    {
      title: "Outreached candidates",
      key: "Outreach candidates",
      icon: "CRM__outreach",
      diffKey: "Outreach Diff (%)",
      infoText:
        "Unique candidates who received at least one delivered outreach message. Measures your campaign's active reach.",
    },
  ],
};

export const TALENT_POOL_CONFIG_MAP = {
  buildFilterProps,
  buildPayload,
  buildQueryKey,
  identifierKey: WIDGET_IDENTIFIER,
  Component: StatListWidget,
  downloadedFileName: "Talent Pool",
  config: CONFIG,
};
