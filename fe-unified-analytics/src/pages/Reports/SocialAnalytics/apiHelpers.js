import { GLOBAL_FILTER_KEYS } from "../../../constants/AppConstants";
import {
  SOCIAL_ANALYTICS_REPORT_TITLE,
  REPORTS_CONFIG_MAP,
} from "../../../constants/ReportsConstants";
import { parseColumnsForFields, parseColumnsForFilters } from "../apiHelpers";

export const REPORT_API_IDENTIFIER = "social_analytics_overview";

const ADDITIONAL_FILTERS = [{ globalKey: "useOldNewTable", localKey: "useOldNewTable" }];

const buildQueryKey = ({ reportId, advancedFilterOptions, filters, columns, dateFormat }) => {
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

  const cols = columns.order.flatMap((item) => item.options.map((opt) => opt.key)).sort();

  return [reportId, filterMap, cols, dateFormat];
};

const buildPayload = ({ filters, advancedFilterOptions, columns, dateFormat }) => {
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
  const doesHaveGeography =
    !!filters?.state ||
    !!filters?.country ||
    [...columns.dimensions, ...columns.metrics]
      .flatMap((item) => item.options)
      .some((item) => item.key === "State" || item.key === "Country");

  const doesHaveAdgroup = [...columns.dimensions, ...columns.metrics]
    .flatMap((item) => item.options)
    .some((item) => item.key === "Ad group name");
  const doesHaveKeywords = [...columns.dimensions, ...columns.metrics]
    .flatMap((item) => item.options)
    .some((item) => item.key === "Keywords");

  if (doesHaveGeography) {
    filterMap["reportType"] = "geo";
  }

  if (doesHaveAdgroup) {
    filterMap["reportType"] = "adgroup";
  }
  if (doesHaveKeywords) {
    filterMap["reportType"] = "keyword";
  }
  if (doesHaveAdgroup && doesHaveKeywords) {
    filterMap["reportType"] = "keyword";
  }

  const fields = parseColumnsForFields(
    columns,
    REPORTS_CONFIG_MAP[SOCIAL_ANALYTICS_REPORT_TITLE].ADDITIONAL_FIELDS_IN_API
  );
  const columnFilters = parseColumnsForFilters(columns);

  return {
    filters: { ...filterMap, ...columnFilters, dateFormat },
    fields,
  };
};

export const buildApi = ({ filters, columns, advancedFilterOptions, reportId, dateFormat }) => {
  const doesFiltersExist = !!Object.entries(filters || {})?.length;
  const doesColumnsExist = !!(columns?.dimensions?.length && columns?.metrics?.length);

  if (!doesFiltersExist || !doesColumnsExist) {
    return {
      queryKey: [reportId, filters, columns],
      payload: null,
      enabled: false,
    };
  }
  const { dashboardId, filterId, ...filtersWithoutDb } = filters;

  const payload = buildPayload({
    filters: filtersWithoutDb,
    advancedFilterOptions,
    columns,
    dateFormat,
  });
  const queryKey = buildQueryKey({
    filters: filtersWithoutDb,
    advancedFilterOptions,
    columns,
    reportId,
    dateFormat,
  });

  return {
    queryKey,
    apiIdentifier: reportId,
    enabled: true,
    payload,
  };
};

export const SOCIAL_ANALYTICS_API_CONFIG = {
  buildApi,
  buildPayload,
  REPORT_API_IDENTIFIER,
};
