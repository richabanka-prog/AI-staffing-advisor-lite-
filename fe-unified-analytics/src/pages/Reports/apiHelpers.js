import { subMonths } from "date-fns";

import { EXCHANGE_VISIBILITY_VALUES, GLOBAL_FILTER_KEYS } from "../../constants/AppConstants";
import {
  CAMPAIGN_REPORT_TITLE,
  CAREER_SITE_REPORT_TITLE,
  CRM_REPORT_TITLE,
  REPORTS_CONFIG_MAP,
  TOTAL_STATS_REPORT_TITLE,
  JOB_PERFORMANCE_REPORT_TITLE,
  EXPANSIONS_REPORT_TITLE,
  JOB_SPONSORSHIP_REPORT_TITLE,
  EVENT_REPORT_TITLE,
  SOCIAL_ANALYTICS_REPORT_TITLE,
} from "../../constants/ReportsConstants";
import { CAMPAIGN_PERFORMANCE_API_CONFIG } from "./CampaignPerformance/apiHelpers";
import { CAREER_SITE_API_CONFIG, buildApi } from "./CareerSite/apiHelpers";
import { JOB_PERFORMANCE_API_CONFIG } from "./JobPerformance/apiHelpers";
import { EXPANSIONS_API_CONFIG } from "./Expansions/apiHelpers";
import { JOB_SPONSORSHIP_API_CONFIG } from "./JobSponsorship/apiHelpers";
import { EVENT_API_CONFIG } from "./Event/apiHelpers";
import { TOTAL_STATS_API_CONFIG } from "./TotalStats/apiHelpers";
import { CRM_API_CONFIG } from "./CRM/apiHelpers";
import { SOCIAL_ANALYTICS_API_CONFIG } from "./SocialAnalytics/apiHelpers";
import { formatDate } from "../../utils/dateHelpers";

export const REPORTS_API_CONFIG_MAP = {
  [CAMPAIGN_REPORT_TITLE]: CAMPAIGN_PERFORMANCE_API_CONFIG,
  [JOB_PERFORMANCE_REPORT_TITLE]: JOB_PERFORMANCE_API_CONFIG,
  [EXPANSIONS_REPORT_TITLE]: EXPANSIONS_API_CONFIG,
  [JOB_SPONSORSHIP_REPORT_TITLE]: JOB_SPONSORSHIP_API_CONFIG,
  [EVENT_REPORT_TITLE]: EVENT_API_CONFIG,
  [TOTAL_STATS_REPORT_TITLE]: TOTAL_STATS_API_CONFIG,
  [CAREER_SITE_REPORT_TITLE]: CAREER_SITE_API_CONFIG,
  [CRM_REPORT_TITLE]: CRM_API_CONFIG,
  [SOCIAL_ANALYTICS_REPORT_TITLE]: SOCIAL_ANALYTICS_API_CONFIG,
};

const CONVERSION_METRICS_API_IDENTIFIER = "conversion-type";
const CONVERSION_METRICS_ADDITIONAL_FILTERS = [
  { globalKey: "useOldNewTable", localKey: "useOldNewTable" },
];

export const buildConversionMetricsPayload = ({ filters, enabled = true }) => {
  const doesFiltersExist = Object.keys(filters || {})?.length;
  if (!doesFiltersExist || !filters?.[GLOBAL_FILTER_KEYS.ACCOUNT_ID]) {
    return {
      queryKey: null,
      payload: null,
    };
  }
  const keys = Object.values(GLOBAL_FILTER_KEYS).filter(
    (key) => ![GLOBAL_FILTER_KEYS.DATE, GLOBAL_FILTER_KEYS.DATE_PROJECTED_SPEND].includes(key)
  );

  const filterMap = keys.reduce((acc, key) => {
    if (filters[key]) {
      acc[key] = filters[key];
    }
    return acc;
  }, {});

  const startDate = subMonths(new Date(), 6);
  const endDate = new Date();

  filterMap[GLOBAL_FILTER_KEYS.DATE] =
    `${formatDate(startDate, "start")} to ${formatDate(endDate, "end")}`;

  CONVERSION_METRICS_ADDITIONAL_FILTERS.forEach((item) => {
    if (filters[item.globalKey]) {
      filterMap[item.localKey] = filters[item.globalKey];
    }
  });

  const queryKey = [CONVERSION_METRICS_API_IDENTIFIER, { ...filterMap }];
  const payload = {
    filters: filterMap,
  };

  return {
    queryKey,
    apiIdentifier: CONVERSION_METRICS_API_IDENTIFIER,
    enabled,
    payload,
  };
};

export const parseColumnsForFields = (columns, additionalFields) => {
  if (!columns?.order?.length) return [];
  const dimensions = columns.order[0]?.options?.map((item) => item.key);
  const metrics = columns.order[1]?.options?.map((item) => item.key);
  const combined = [...dimensions, ...metrics, ...additionalFields];
  return combined;
};

export const parseColumnsForFilters = (columns) => {
  const dimensions = [...columns.dimensions]
    .flatMap((item) => item.options)
    .filter((item) => !!item.columnFilterKey)
    .reduce((acc, item) => ({ ...acc, [item.columnFilterKey]: item.name }), {});
  const metrics = [...columns.metrics]
    .flatMap((item) => item.options)
    .filter((item) => !!item.columnFilterKey)
    .reduce((acc, item) => ({ ...acc, [item.columnFilterKey]: item.name }), {});

  const filters = { ...metrics, ...dimensions };
  return filters;
};

export const buildPayloadForDownload = ({
  filters,
  columns,
  advancedFilterOptions,
  type = CAMPAIGN_REPORT_TITLE,
  dateFormat,
}) => {
  const apiConfig = REPORTS_API_CONFIG_MAP[type];
  const payload = apiConfig?.buildPayload({ filters, advancedFilterOptions, columns, dateFormat });
  return payload;
};

export const parseColumnsForTable = (columns) => {
  if (!columns?.dimensions?.length || !columns?.metrics?.length) return [];
  return {
    dimensions: columns.dimensions.flatMap((item) =>
      item.options.map((opt) => ({
        ...opt,
        label: opt.name,
        dataTargetKey: !!opt.columnFilterKey ? opt.name : opt.key,
      }))
    ),
    metrics: columns.metrics.flatMap((item) =>
      item.options.map((opt) => ({
        ...opt,
        label: opt.name,
        dataTargetKey: !!opt.columnFilterKey ? opt.name : opt.key,
      }))
    ),
  };
};

export const parsePinnedColumns = (columns) => {
  if (!columns?.order?.length) return [];
  return columns.order?.[0].options
    .map((item) => ({
      ...item,
      label: item.name,
      dataTargetKey: !!item.columnFilterKey ? item.name : item.key,
    }))
    .map((item) => `${JSON.stringify(item)}`);
};
