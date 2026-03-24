import { CHATBOT_ANALYTICS_IDENTIFIERS } from "../../constants/AppConstants";
import {
  ENGAGEMENT_OVERVIEW_CONFIG_MAP,
  CHATBOT_ACTIVITIES_CONFIG_MAP,
  CONVERSION_FUNNEL_CONFIG_MAP,
  ENGAGEMENT_COMPARISION_CONFIG_MAP,
  EFFICIENCY_OVERVIEW_CONFIG_MAP,
  PERFORMANCE_OVERVIEW_CONFIG_MAP,
  PERFORMANCE_JOB_CATEGORY_CONFIG_MAP,
  QUALITY_CONFIG_MAP,
  CANDIDATE_EXPERIENCE_QUALITY_CONFIG_MAP,
  KNOWLEDGE_BASE_CONFIDENCE_ANALYSIS_CONFIG_MAP,
} from "./apiBuilders";

const WIDGET_LOCAL_FILTERS = {
  performanceTrend: "day",
  engagementComparisonPeriod: "day",
  candidateExperienceQualityPeriod: "day",
};

export const WIDGETS_CONFIG_MAP = {
  [ENGAGEMENT_OVERVIEW_CONFIG_MAP.identifierKey]: ENGAGEMENT_OVERVIEW_CONFIG_MAP,
  [CHATBOT_ACTIVITIES_CONFIG_MAP.identifierKey]: CHATBOT_ACTIVITIES_CONFIG_MAP,
  [CONVERSION_FUNNEL_CONFIG_MAP.identifierKey]: CONVERSION_FUNNEL_CONFIG_MAP,
  [ENGAGEMENT_COMPARISION_CONFIG_MAP.identifierKey]: ENGAGEMENT_COMPARISION_CONFIG_MAP,
  [EFFICIENCY_OVERVIEW_CONFIG_MAP.identifierKey]: EFFICIENCY_OVERVIEW_CONFIG_MAP,
  [PERFORMANCE_OVERVIEW_CONFIG_MAP.identifierKey]: PERFORMANCE_OVERVIEW_CONFIG_MAP,
  [PERFORMANCE_JOB_CATEGORY_CONFIG_MAP.identifierKey]: PERFORMANCE_JOB_CATEGORY_CONFIG_MAP,
  [QUALITY_CONFIG_MAP.identifierKey]: QUALITY_CONFIG_MAP,
  [CANDIDATE_EXPERIENCE_QUALITY_CONFIG_MAP.identifierKey]: CANDIDATE_EXPERIENCE_QUALITY_CONFIG_MAP,
  [KNOWLEDGE_BASE_CONFIDENCE_ANALYSIS_CONFIG_MAP.identifierKey]:
    KNOWLEDGE_BASE_CONFIDENCE_ANALYSIS_CONFIG_MAP,
};

export const getConfig = (dashboardId) => {
  if (!dashboardId) return null;
  const config = Object.keys(WIDGETS_CONFIG_MAP).find((key) => dashboardId?.startsWith(key));
  return WIDGETS_CONFIG_MAP[config] || null;
};

export const getAdvancedFilterOptions = (campaigns) => {
  if (!campaigns?.length) return [];
  const options = campaigns.map((item) => ({
    id: item.key,
    name: item.value,
    enabled: true,
    field: item.key,
    key: item.key,
    filter: item.key,
  }));
  return options;
};

export const getLocalFilters = () => {
  return {
    ...WIDGET_LOCAL_FILTERS,
  };
};

export const getOrderedWidgets = (widgets) => {
  if (!widgets?.length) return [];
  const filteredWidgets = widgets.filter((widget) => {
    const map = Object.keys(WIDGETS_CONFIG_MAP).find((key) => widget.widgetId.startsWith(key));
    return !!map;
  });
  const orderedWidgets = [...new Set(filteredWidgets.map((widget) => widget.widgetPosition.row))]
    .sort((a, b) => a - b)
    .map((row) => {
      const columns = filteredWidgets
        .filter((widget) => widget.widgetPosition.row === row)
        .map((widget) => {
          const map = Object.keys(WIDGETS_CONFIG_MAP).find((key) =>
            widget.widgetId.startsWith(key)
          );
          return {
            ...widget,
            ...WIDGETS_CONFIG_MAP[map],
            widgetId: widget.widgetId,
          };
        });
      return columns.sort((a, b) => a.widgetPosition.column - b.widgetPosition.column);
    });
  return orderedWidgets;
};

export const buildPayload = ({ filters, widgets = [], enabled = true, suffix = "" }) => {
  const { dashboardId, filterId, ...filtersWithoutDb } = filters;
  const productId = CHATBOT_ANALYTICS_IDENTIFIERS.apiIdentifierKey;
  const payload = Object.values(widgets).map((widget) => {
    const payload = widget?.buildPayload({ filters: filtersWithoutDb });
    const queryKey = widget?.buildQueryKey({ filters: filtersWithoutDb, suffix });

    return {
      queryKey,
      payload,
      apiIdentifier: widget?.widgetId,
      enabled,
      suffix,
      productId,
    };
  });

  return payload;
};

export const parseDownloadedFile = ({ response, format: fileFormat, name }) => {
  const href = window.URL.createObjectURL(response.data);
  const link = document.createElement("a");
  link.href = href;
  link.setAttribute("download", `${name}.${fileFormat}`);
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
};
