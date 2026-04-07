import {
  GLOBAL_FILTER_KEYS,
  PREDICTIVE_ANALYTICS_IDENTIFIERS,
} from "../../../../constants/AppConstants";

const DETAILED_INSIGHTS_TABLE_WIDGET_IDENTIFIER = "predictive_analytics_table_nested";
const DETAILED_INSIGHTS_TABLE_REPORTS_WIDGET_IDENTIFIER =
  "predictive_analytics_table_nested_reports";
const FUNNEL_BOTTLENECK_WIDGET_IDENTIFIER = "predictive_analytics_funnel_bottleneck_nested";
const RECRUITER_HIRING_FUNNEL_WIDGET_IDENTIFIER = "predictive_analytics_recruiter_hiring_funnel";
const RECRUITER_PERFORMANCE_OVERVIEW_WIDGET_IDENTIFIER =
  "predictive_analytics_recruiter_performance_overview";
const TIME_PROBABILITY_TREND_WIDGET_IDENTIFIER = "predictive_analytics_time_n_probability_trend";
const REALLOCATION_RECOMMENDATIONS_WIDGET_IDENTIFIER =
  "predictive_analytics_manager_reallocation_recommendations";

export const getDetailedInsightsTableWidgetId = (widgets) => {
  return (
    widgets?.find(
      (item) =>
        item?.widgetId.startsWith(DETAILED_INSIGHTS_TABLE_WIDGET_IDENTIFIER) &&
        !item?.widgetId.startsWith(DETAILED_INSIGHTS_TABLE_REPORTS_WIDGET_IDENTIFIER)
    )?.widgetId || ""
  );
};

export const getDetailedInsightsTableReportsWidgetId = (widgets) => {
  return (
    widgets?.find((item) =>
      item?.widgetId?.startsWith(DETAILED_INSIGHTS_TABLE_REPORTS_WIDGET_IDENTIFIER)
    )?.widgetId || ""
  );
};

export const getFunnelBottleneckWidgetId = (widgets) => {
  return (
    widgets?.find((item) => item?.widgetId.startsWith(FUNNEL_BOTTLENECK_WIDGET_IDENTIFIER))
      ?.widgetId || ""
  );
};

export const getRecruiterHiringFunnelWidgetId = (widgets) => {
  console.log({ widgets });
  return (
    widgets?.find((item) => item?.widgetId?.startsWith(RECRUITER_HIRING_FUNNEL_WIDGET_IDENTIFIER))
      ?.widgetId || ""
  );
};

export const getRecruiterPerformanceOverviewWidgetId = (widgets) => {
  return (
    widgets?.find((item) =>
      item?.widgetId?.startsWith(RECRUITER_PERFORMANCE_OVERVIEW_WIDGET_IDENTIFIER)
    )?.widgetId || ""
  );
};

export const getTimeProbabilityTrendWidgetId = (widgets) => {
  return (
    widgets?.find((item) => item?.widgetId?.startsWith(TIME_PROBABILITY_TREND_WIDGET_IDENTIFIER))
      ?.widgetId || ""
  );
};

export const getReallocationRecommendationsWidgetId = (widgets) => {
  return (
    widgets?.find((item) =>
      item?.widgetId?.startsWith(REALLOCATION_RECOMMENDATIONS_WIDGET_IDENTIFIER)
    )?.widgetId || ""
  );
};

export const FUNNEL_BOTTLENECK_CONFIG = {
  showTitle: true,
  title: "Order Funnel Analysis",
  labelKey: "Funnel Metric",
  valueKey: "Funnel Value",
  dropKey: "Drop from previous state",
  overallValueKey: "Healthy Funnel Value",
  overallDropKey: "Healthy Drop from previous state",
};

/** Config for recruiter hiring funnel API (Original Values, Total Values, Sort By, Funnel Stage). */
export const RECRUITER_HIRING_FUNNEL_CONFIG = {
  showTitle: true,
  title: "Hiring funnel",
  labelKey: "Funnel Stage",
  valueKey: "Original Values",
  dropKey: "Original Drop From Prev State",
  totalValueKey: "Total Values",
};

export const buildPayload = ({ filters, widgetId, sortBy = "", sortOrder = "DESC" }) => {
  const filtersWithSort = {
    ...filters,
    ...(sortBy && { sortBy }),
    ...(sortBy && { sortOrder }),
  };
  const queryKey = [widgetId, filtersWithSort];
  const productId = PREDICTIVE_ANALYTICS_IDENTIFIERS.apiIdentifierKey;
  const payload = { filters: filtersWithSort };
  return {
    queryKey,
    payload,
    apiIdentifier: widgetId,
    enabled: !!filters?.insightId && !!filters?.[GLOBAL_FILTER_KEYS.ACCOUNT_ID],
    productId,
  };
};

// ── Why Happened V2: why_key → widget mapping (TA Lead / Manager) ──

export const WHY_KEY_WIDGET_MAP = {
  low_pipeline_density: "predictive_analytics_low_pipeline_plot",
  missing_salaries: "predictive_analytics_missing_salaries_plot",
  stale_orders: "predictive_analytics_stale_orders_plot",
  low_salaries: "predictive_analytics_low_salary_plot",
  untouched_orders: "predictive_analytics_untouched_orders_plot",
};

export const WHY_KEY_CHART_TYPE = {
  low_pipeline_density: "scatter",
  missing_salaries: "pie",
  stale_orders: "scatter",
  low_salaries: "scatter",
  untouched_orders: "stacked_bar",
};

// ── Why Happened V2: Recruiter-specific widget mapping ──

export const RECRUITER_WHY_KEY_WIDGET_MAP = {
  high_withdrawal: "predictive_analytics_recruiter_high_withdrawal_plot",
  low_salary: "predictive_analytics_low_salary_plot",
  low_pipeline: "predictive_analytics_low_pipeline_plot",
  untouched_order: "predictive_analytics_recruiter_untouched_orders_plot",
};

export const RECRUITER_WHY_KEY_CHART_TYPE = {
  high_withdrawal: "bar",
  low_salary: "scatter",
  low_pipeline: "scatter",
  untouched_order: "scatter",
};

export const resolveWhyKeyWidgetId = ({ whyKey, personaType, widgets }) => {
  const widgetMap = personaType === "recruiter" ? RECRUITER_WHY_KEY_WIDGET_MAP : WHY_KEY_WIDGET_MAP;
  const baseIdentifier = widgetMap[whyKey];
  if (!baseIdentifier) return "";
  return widgets?.find((w) => w?.widgetId?.startsWith(baseIdentifier))?.widgetId || "";
};

export const buildWhyKeyPlotPayload = ({
  whyKey,
  insightId,
  globalFilters,
  personaType,
  widgets,
}) => {
  const widgetMap = personaType === "recruiter" ? RECRUITER_WHY_KEY_WIDGET_MAP : WHY_KEY_WIDGET_MAP;
  const baseIdentifier = widgetMap[whyKey];
  if (!baseIdentifier) return null;
  const widgetId = widgets?.find((w) => w?.widgetId?.startsWith(baseIdentifier))?.widgetId;
  if (!widgetId) return null;
  const filters = {
    insightId,
    [GLOBAL_FILTER_KEYS.ACCOUNT_ID]: globalFilters[GLOBAL_FILTER_KEYS.ACCOUNT_ID],
    [GLOBAL_FILTER_KEYS.SUB_ACCOUNT_ID]: globalFilters[GLOBAL_FILTER_KEYS.SUB_ACCOUNT_ID],
    [GLOBAL_FILTER_KEYS.CLIENT_ID]: globalFilters[GLOBAL_FILTER_KEYS.CLIENT_ID],
  };
  return {
    queryKey: [widgetId, filters],
    payload: { filters },
    apiIdentifier: widgetId,
    enabled: !!insightId && !!filters[GLOBAL_FILTER_KEYS.ACCOUNT_ID],
    productId: PREDICTIVE_ANALYTICS_IDENTIFIERS.apiIdentifierKey,
  };
};
