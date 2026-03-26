import { GLOBAL_FILTER_KEYS, SOCIAL_ANALYTICS_IDENTIFIERS } from "../../constants/AppConstants";
import {
  CAMPAIGN_OVERVIEW_CONFIG_MAP,
  COMPARISON_CONFIG_MAP,
  COST_OVERVIEW_CONFIG_MAP,
  OVERVIEW_CONFIG_MAP,
  PERFORMANCE_CONFIG_MAP,
  GEOGRAPHICAL_DISTRIBUTION_CONFIG_MAP,
  PERFORMANCE_METRICS_CONFIG_MAP,
} from "./apiBuilders";

const WIDGET_LOCAL_FILTERS = {
  campaignOverviewBy: "Segment 1",
  campaignOverviewSegment: "Segment 1",
  compareBy: "campaign",
  performanceBy: "campaign",
  performancePeriod: "day",
  performanceBreakdownBy: "",
  performanceBreakdownSegment: "",
};

export const WIDGETS_CONFIG_MAP = {
  [OVERVIEW_CONFIG_MAP.identifierKey]: OVERVIEW_CONFIG_MAP,
  [COST_OVERVIEW_CONFIG_MAP.identifierKey]: COST_OVERVIEW_CONFIG_MAP,
  [CAMPAIGN_OVERVIEW_CONFIG_MAP.identifierKey]: CAMPAIGN_OVERVIEW_CONFIG_MAP,
  [COMPARISON_CONFIG_MAP.identifierKey]: COMPARISON_CONFIG_MAP,
  [PERFORMANCE_CONFIG_MAP.identifierKey]: PERFORMANCE_CONFIG_MAP,
  [GEOGRAPHICAL_DISTRIBUTION_CONFIG_MAP.identifierKey]: GEOGRAPHICAL_DISTRIBUTION_CONFIG_MAP,
  [PERFORMANCE_METRICS_CONFIG_MAP.identifierKey]: PERFORMANCE_METRICS_CONFIG_MAP,
};

export const getLocalFilters = (campaigns) => {
  return {
    ...WIDGET_LOCAL_FILTERS,
    campaigns,
    campaignOverviewBy: campaigns?.length ? campaigns[0]?.key : "",
    campaignOverviewSegment: campaigns?.length ? campaigns[0]?.value : "",
    performanceBreakdownBy: "campaign",
    performanceBreakdownSegment: "Campaign",
  };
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

export const buildPayload = ({
  filters,
  advancedFilterOptions,
  widgets = [],
  enabled = true,
  suffix = "",
}) => {
  const { dashboardId, filterId, ...filtersWithoutDb } = filters;
  const productId = SOCIAL_ANALYTICS_IDENTIFIERS.apiIdentifierKey;
  const payload = Object.values(widgets).map((widget, index) => {
    const payload = widget?.buildPayload({ filters: filtersWithoutDb, advancedFilterOptions });
    const queryKey = widget?.buildQueryKey({
      filters: filtersWithoutDb,
      advancedFilterOptions,
      suffix,
    });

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
