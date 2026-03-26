import { GLOBAL_FILTER_KEYS } from "../../../constants/AppConstants";
import {
  JOB_PERFORMANCE_REPORT_TITLE,
  REPORTS_CONFIG_MAP,
} from "../../../constants/ReportsConstants";
import { parseColumnsForFields, parseColumnsForFilters } from "../apiHelpers";

export const REPORT_API_IDENTIFIER = "job_performance";

const ADDITIONAL_FILTERS = [{ globalKey: "useOldNewTable", localKey: "useOldNewTable" }];

const buildQueryKey = ({ advancedFilterOptions, filters, columns }) => {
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

  return [REPORT_API_IDENTIFIER, filterMap, cols];
};

const buildPayload = ({ filters, advancedFilterOptions, columns }) => {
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

  const fields = parseColumnsForFields(
    columns,
    REPORTS_CONFIG_MAP[JOB_PERFORMANCE_REPORT_TITLE].ADDITIONAL_FIELDS_IN_API
  );
  const columnFilters = parseColumnsForFilters(columns);

  return {
    filters: { ...filterMap, ...columnFilters },
    fields,
  };
};

export const buildApi = ({ filters, columns, advancedFilterOptions, reportId }) => {
  const doesFiltersExist = Object.entries(filters || {})?.length;
  const doesColumnsExist = columns?.dimensions?.length && columns?.metrics?.length;
  if (!doesFiltersExist || !doesColumnsExist) {
    return {
      queryKey: null,
      payload: null,
    };
  }
  const { dashboardId, filterId, ...filtersWithoutDb } = filters;

  const payload = buildPayload({ filters: filtersWithoutDb, advancedFilterOptions, columns });
  const queryKey = buildQueryKey({ filters: filtersWithoutDb, advancedFilterOptions, columns });

  return {
    queryKey,
    apiIdentifier: reportId,
    enabled: true,
    payload,
  };
};

export const JOB_PERFORMANCE_API_CONFIG = {
  buildApi,
  buildPayload,
  REPORT_API_IDENTIFIER,
};
