import GeographicDistributionWidget from "../../../widgets/common/GeographicDistributionWidget";
import { GLOBAL_FILTER_KEYS } from "../../../constants/AppConstants";

const ADDITIONAL_FILTERS = [{ globalKey: "useOldNewTable", localKey: "useOldNewTable" }];

const WIDGET_IDENTIFIER = "crm_geographic_distribution";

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
  "title": "Talent geographic distribution",
  "optionSelection": false,
  "countrySelection": true,
  "filterType": "trigger",
  "countryKey": "Country",
  "stateKey": "State",
  "hcKey": "Hc Key",
  "metricKey": "Candidates",
  "diffKey": "Candidates diff",
  "metric": "Candidates",
  "viewMore": false,
  "checkNoLocation": true,
  "checkNoLocationSuffixText": " profiles with no location data",
  "screenName": "CRM Analytics",
  "chartHeight": 300,
  "infoText": "Based on campaigns providing location data",
  "parseFromPrevious": true,
  "prevCurrentKey": "Prev Current",
  showLegends: true,
  "progressBarColor": "#3F51B5",
  legendsTableColumns: [
    {
      "display": "State",
      "filterType": "normal",
      "key": "State",
      "type": "string",
      "columnWidth": "50%",
      "textAlign": "left"
    },
    {
      "display": "Candidates",
      key: "Candidates",
      "type": "number",
      "isProgressValue": true,
      "columnWidth": "20%",
      "textAlign": "right"
    },
    {
      "display": "Trend",
      // "filterType": "metricFilter",
      "key": "Candidates diff",
      "type": "diff",
      "diffType": "percentage",
      "columnWidth": "30%",
      "textAlign": "right"
    }
  ],
}

export const GEOGRAPHIC_DISTRIBUTION_CONFIG_MAP = {
  buildFilterProps,
  buildPayload,
  buildQueryKey,
  identifierKey: WIDGET_IDENTIFIER,
  Component: GeographicDistributionWidget,
  downloadedFileName: "Talent Geographic distribution",
  config: CONFIG,
};
