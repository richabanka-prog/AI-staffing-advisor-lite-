import {
  LOOKER_FILTER_KEYS,
  UNIFIED_ANALYTICS_ORIGIN,
  JOB_SPONSORSHIP_REPORT_ADVANCED_FILTERS,
} from "../../../constants/AppConstants";
import {
  JOB_SPONSORSHIP_GLOBAL_FILTERS,
  UNIFIED_ANALYTICS_REPORT_MODEL,
  JOB_SPONSORSHIP_VIEW,
} from "../../../constants/ReportsConstants";

const ADDITIONAL_FIELDS = [
  "job_count_at_entity_level.sponsored_jobs_count",
  "job_count_at_entity_level.total_jobs_count",
  "job_count_at_entity_level.event_date",
];

export const getModel = () => {
  const model =
    UNIFIED_ANALYTICS_REPORT_MODEL[window.location.origin] ||
    UNIFIED_ANALYTICS_REPORT_MODEL[UNIFIED_ANALYTICS_ORIGIN.PRE_PROD];
  return model;
};

const parseAdvancedFilters = (filters, advancedFilters) => {
  const payload = {};
  JOB_SPONSORSHIP_REPORT_ADVANCED_FILTERS.forEach((item) => {
    if (!!filters?.[item.filter]) {
      payload[item.filter] = filters[item.filter];
    }
  });
  return payload;
};

const parseColumnsForFields = () => ADDITIONAL_FIELDS;

export const parseLookerFilters = (filters, advancedFilters) => {
  if (!filters) return filters;
  if (Object.keys(filters)[0].startsWith("entity_performance")) return null
  if (Object.keys(filters)[0].startsWith("job_performance")) return null
  const payload = {
    [LOOKER_FILTER_KEYS.AGENCY_ID]:
      filters?.[JOB_SPONSORSHIP_GLOBAL_FILTERS.AGENCY_ID] || "",
    [LOOKER_FILTER_KEYS.CLIENT_ID]:
      filters?.[JOB_SPONSORSHIP_GLOBAL_FILTERS.CLIENT_ID] || "",
    [LOOKER_FILTER_KEYS.CAMPAIGN_ID]:
      filters?.[JOB_SPONSORSHIP_GLOBAL_FILTERS.CAMPAIGN_ID] || "",
    [LOOKER_FILTER_KEYS.JOB_GROUP_ID]:
      filters?.[JOB_SPONSORSHIP_GLOBAL_FILTERS.JOB_GROUP_ID] || "",
    [LOOKER_FILTER_KEYS.DATE]:
      filters?.[JOB_SPONSORSHIP_GLOBAL_FILTERS.DATE] || "this month",
    [LOOKER_FILTER_KEYS.CURRENCY_RATE]:
      filters?.[JOB_SPONSORSHIP_GLOBAL_FILTERS.CURRENCY_RATE] || "",
    // advanced filters
    ...parseAdvancedFilters(filters),
  };
  return payload;
};

export const buildPayload = (filters, advancedFilters) => {
  if (!filters) return filters;
  const advancedFiltersSelected = parseAdvancedFilters(
    filters,
    advancedFilters
  );
  const fields = parseColumnsForFields();

  const payload = {
    model: getModel(),
    view: JOB_SPONSORSHIP_VIEW,
    pivots: null,
    filters: {
      [JOB_SPONSORSHIP_GLOBAL_FILTERS.AGENCY_ID]:
        filters?.[JOB_SPONSORSHIP_GLOBAL_FILTERS.AGENCY_ID] || "",
      [JOB_SPONSORSHIP_GLOBAL_FILTERS.CLIENT_ID]:
        filters?.[JOB_SPONSORSHIP_GLOBAL_FILTERS.CLIENT_ID] || "",
      [JOB_SPONSORSHIP_GLOBAL_FILTERS.CAMPAIGN_ID]:
        filters?.[JOB_SPONSORSHIP_GLOBAL_FILTERS.CAMPAIGN_ID] || "",
      [JOB_SPONSORSHIP_GLOBAL_FILTERS.JOB_GROUP_ID]:
        filters?.[JOB_SPONSORSHIP_GLOBAL_FILTERS.JOB_GROUP_ID] || "",
      [JOB_SPONSORSHIP_GLOBAL_FILTERS.CURRENCY_RATE]:
        filters?.[JOB_SPONSORSHIP_GLOBAL_FILTERS.CURRENCY_RATE] || "",
      [JOB_SPONSORSHIP_GLOBAL_FILTERS.DATE]:
        filters?.[JOB_SPONSORSHIP_GLOBAL_FILTERS.DATE] || "this month",
      ...advancedFiltersSelected,
    },
    fill_fields: null,
    sorts: ["job_count_at_entity_level.event_date asc"],
    limit: "100",
    column_limit: "100",
    total: false,
    row_total: null,
    subtotals: null,
    fields: fields,
    cache: true,
  };
  return payload;
};
