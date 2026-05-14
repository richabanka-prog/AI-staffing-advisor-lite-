import StatListWidget from "../../../widgets/common/StatListWidget";
import { GLOBAL_FILTER_KEYS } from "../../../constants/AppConstants";

const ADDITIONAL_FILTERS = [{ globalKey: "useOldNewTable", localKey: "useOldNewTable" }];

const WIDGET_IDENTIFIER = "crm_conversion_summary";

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
  title: "Conversion summary",
  titleAtTop: true,
  iconHeight: 24,
  iconWidth: 24,
  parseDiffFromPrevious: true,
  prevCurrentKey: "Prev Current",
  metrics: [
    {
      title: "Outreach to apply",
      icon: "CRM__outreachToApply",
      key: "Outreach To Apply",
      diffKey: "Outreach to apply diff from last month",
      infoText:
        "Applications ÷ Delivered Messages. Measures how effectively your campaign turns outreach into applications.",
    },
    {
      title: "Apply to hire",
      key: "Apply To Hire",
      icon: "CRM__applyToHire",
      diffKey: "Apply to hire diff from last month",
      infoText:
        "Hires ÷ Applications. Measures how well your pipeline converts applicants into hires.",
    },
    {
      title: "Applies",
      key: "Apply",
      icon: "CRM__apply",
      diffKey: "Apply diff from last month",
    },
    {
      title: "Hires",
      key: "Hire",
      icon: "CRM__hire",
      diffKey: "Hire diff from last month",
    },
  ],
};

export const CONVERSION_SUMMARY_CONFIG_MAP = {
  buildFilterProps,
  buildPayload,
  buildQueryKey,
  identifierKey: WIDGET_IDENTIFIER,
  Component: StatListWidget,
  downloadedFileName: "Conversion Summary",
  config: CONFIG,
};
