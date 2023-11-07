import {
  LOOKER_FILTER_KEYS,
  UNIFIED_ANALYTICS_ORIGIN,
} from "../../../constants/AppConstants";
import {
  EVENT_GLOBAL_FILTERS,
  UNIFIED_ANALYTICS_REPORT_MODEL,
  EVENT_VIEW,
} from "../../../constants/ReportsConstants";

const ADDITIONAL_FIELDS = ["ip_report.job_id"];

export const getModel = () => {
  const model =
    UNIFIED_ANALYTICS_REPORT_MODEL[window.location.origin] ||
    UNIFIED_ANALYTICS_REPORT_MODEL[UNIFIED_ANALYTICS_ORIGIN.STAGING];
  return model;
};

const parseAdvancedFilters = (filters, advancedFilters) => {
  const payload = {};
  if (!advancedFilters) return payload;
  advancedFilters.forEach((item) => {
    if (!!filters?.[item?.filterKey]) {
      payload[item.filterKey] = filters[item.filterKey];
    } else {
      if (!!filters?.[item.field]) {
        payload[item.field] = filters[item.field];
      }
    }
  });
  return payload;
};

const parseColumnsForFields = (columns) => {
  const dimensions = [...columns.dimensions].flatMap((item) =>
    item.options.map((opt) => opt.key)
  );
  const metrics = [...columns.metrics].map((item) => item.key);
  const combined = [...dimensions, ...metrics, ...ADDITIONAL_FIELDS];
  return combined;
};

const parseColumnsForFilters = (columns) => {
  const dimensions = [...columns.dimensions]
    .flatMap((item) =>
      item.options.map((opt) => ({ key: opt.name, filterKey: opt.filterKey }))
    )
    .filter((item) => !!item.filterKey);
  const metrics = [...columns.metrics]
    .filter((item) => !!item.filterKey)
    .reduce((acc, item) => ({ ...acc, [item.filterKey]: item.name }), {});
  const filters = {
    ...metrics,
    ...dimensions.reduce(
      (acc, item) => ({ ...acc, [item.filterKey]: item.key }),
      {}
    ),
  };
  return filters;
};

export const parseLookerFilters = (filters, columns, advancedFilters) => {
  if (!filters) return filters;
  if (Object.keys(filters)[0].startsWith("entity_performance")) return null;
  if (Object.keys(filters)[0].startsWith("job_count_at_entity_level"))
    return null;
  if (Object.keys(filters)[0].startsWith("job_performance")) return null;
  if (!columns?.dimensions?.length || !columns?.metrics?.length) return null;
  const payload = {
    [LOOKER_FILTER_KEYS.AGENCY_ID]:
      filters?.[EVENT_GLOBAL_FILTERS.AGENCY_ID] || "",
    [LOOKER_FILTER_KEYS.CLIENT_ID]:
      filters?.[EVENT_GLOBAL_FILTERS.CLIENT_ID] || "",
    [LOOKER_FILTER_KEYS.CAMPAIGN_ID]:
      filters?.[EVENT_GLOBAL_FILTERS.CAMPAIGN_ID] || "",
    [LOOKER_FILTER_KEYS.JOB_GROUP_ID]:
      filters?.[EVENT_GLOBAL_FILTERS.JOB_GROUP_ID] || "",
    [LOOKER_FILTER_KEYS.DATE]:
      filters?.[EVENT_GLOBAL_FILTERS.DATE] || "this month",
    [LOOKER_FILTER_KEYS.CURRENCY_RATE]:
      filters?.[EVENT_GLOBAL_FILTERS.CURRENCY_RATE] || "",
    // advanced filters
    ...parseAdvancedFilters(filters, advancedFilters),
    ...parseColumnsForFields(columns),
    ...parseColumnsForFilters(columns),
  };
  return payload;
};

export const buildPayload = (filters, columns, advancedFilters) => {
  if (!filters) return filters;
  if (Object.keys(filters)[0].startsWith("entity_performance")) return null;
  if (Object.keys(filters)[0].startsWith("job_count_at_entity_level"))
    return null;
  if (Object.keys(filters)[0].startsWith("job_performance")) return null;
  if (!columns?.dimensions?.length || !columns?.metrics?.length) return null;
  const advancedFiltersSelected = parseAdvancedFilters(
    filters,
    advancedFilters
  );
  const fields = parseColumnsForFields(columns);
  const customFilters = parseColumnsForFilters(columns);

  const payload = {
    model: getModel(),
    view: EVENT_VIEW,
    pivots: null,
    filters: {
      [EVENT_GLOBAL_FILTERS.AGENCY_ID]:
        filters?.[EVENT_GLOBAL_FILTERS.AGENCY_ID] || "",
      [EVENT_GLOBAL_FILTERS.CLIENT_ID]:
        filters?.[EVENT_GLOBAL_FILTERS.CLIENT_ID] || "",
      [EVENT_GLOBAL_FILTERS.CAMPAIGN_ID]:
        filters?.[EVENT_GLOBAL_FILTERS.CAMPAIGN_ID] || "",
      [EVENT_GLOBAL_FILTERS.JOB_GROUP_ID]:
        filters?.[EVENT_GLOBAL_FILTERS.JOB_GROUP_ID] || "",
      [EVENT_GLOBAL_FILTERS.CURRENCY_RATE]:
        filters?.[EVENT_GLOBAL_FILTERS.CURRENCY_RATE] || "",
      [EVENT_GLOBAL_FILTERS.DATE]:
        filters?.[EVENT_GLOBAL_FILTERS.DATE] || "this month",
      ...advancedFiltersSelected,
      ...customFilters,
    },
    fill_fields: null,
    limit: "100",
    sorts: ["ip_report.event_timestamp_time desc"],
    column_limit: "100",
    total: false,
    row_total: null,
    subtotals: null,
    fields: fields,
    cache: true,
  };
  return payload;
};
