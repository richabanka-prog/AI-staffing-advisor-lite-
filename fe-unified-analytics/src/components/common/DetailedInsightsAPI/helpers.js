import { GLOBAL_FILTER_KEYS, PROGRAMMATIC_IDENTIFIERS } from "../../../constants/AppConstants";
import {
  COMPARISON_CONFIG_MAP,
  HIRING_FUNNEL_CONFIG_MAP,
  PUBLISHER_ANALYSIS_CONFIG_MAP,
  TIME_DISTRIBUTION_CONFIG_MAP,
  GEOGRAPHIC_DISTRIBUTION_CONFIG_MAP,
  SOURCE_WISE_CONFIG_MAP,
} from "./apiBuilders";

export const DOWNLOAD_FORMAT_OPTIONS = [
  {
    name: "Excel spreadsheet",
    value: "xlsx",
  },
  {
    name: "TXT (Tab Separated Values)",
    value: "txt",
  },
  {
    name: "CSV",
    value: "csv",
  },
  {
    name: "JSON",
    value: "json",
  },
  {
    name: "HTML",
    value: "html",
  },
  {
    name: "Markdown",
    value: "md",
  },
  // {
  //   name: "PNG (Image of visualisation)",
  //   value: "png"
  // },
];

export const DETAILED_INSIGHTS_CONFIG_MAP = {
  [HIRING_FUNNEL_CONFIG_MAP.identifierKey]: HIRING_FUNNEL_CONFIG_MAP,
  [COMPARISON_CONFIG_MAP.identifierKey]: COMPARISON_CONFIG_MAP,
  [TIME_DISTRIBUTION_CONFIG_MAP.identifierKey]: TIME_DISTRIBUTION_CONFIG_MAP,
  [GEOGRAPHIC_DISTRIBUTION_CONFIG_MAP.identifierKey]: GEOGRAPHIC_DISTRIBUTION_CONFIG_MAP,
  [SOURCE_WISE_CONFIG_MAP.identifierKey]: SOURCE_WISE_CONFIG_MAP,
  [PUBLISHER_ANALYSIS_CONFIG_MAP.identifierKey]: PUBLISHER_ANALYSIS_CONFIG_MAP,
};

export const LOCAL_FILTERS = {
  compareDatePeriod: "Daily",
  compareFilter1: "Clicks",
  compareFilter2: "CPA",
  sourceWiseDatePeriod: "Daily",
  periodOverPeriodDatePeriod: "Daily",
};

export const getLocalFilters = () => {
  return {
    hiringFunnelFilter: "",
    compareDatePeriod: "Daily",
    compareFilter1: "Clicks",
    compareFilter2: "CPA",
    timeDistributionFilter: "Spend",
    geographicDistributionFilter: "Spend",
    geographicDistributionCountryFilter: "",
    sourceWiseDatePeriod: "Daily",
    sourceWiseSourceFilter: "Joveo",
    sourceWiseCompareByFilter: "Campaign",
    sourceWiseMetricFilter: "Clicks",
    publisherFilter1: "Clicks",
    publisherFilter2: "CPA",
  };
};

export const getConfig = (dashboardId) => {
  if (!dashboardId) return null;
  const config = Object.keys(DETAILED_INSIGHTS_CONFIG_MAP).find((key) =>
    dashboardId?.startsWith(key)
  );
  return DETAILED_INSIGHTS_CONFIG_MAP[config] || null;
};

export const getOrderedWidgets = (widgets) => {
  if (!widgets?.length) return [];
  const filteredWidgets = widgets.filter((widget) => {
    const map = Object.keys(DETAILED_INSIGHTS_CONFIG_MAP).find((key) =>
      widget.widgetId.startsWith(key)
    );
    return !!map;
  });
  const orderedWidgets = [...new Set(filteredWidgets.map((widget) => widget.widgetPosition.row))]
    .sort((a, b) => a - b)
    .map((row) => {
      const columns = filteredWidgets
        .filter((widget) => widget.widgetPosition.row === row)
        .map((widget) => {
          const map = getConfig(widget.widgetId);
          const component =
            map?.components?.[widget.widgetId.includes("table") ? "table" : "graph"];
          const config = map?.config?.[widget.widgetId.includes("table") ? "table" : "graph"];
          return {
            ...widget,
            ...map,
            widgetId: widget.widgetId,
            component,
            config,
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
  enabled,
  dateFormat,
}) => {
  if (!filters) return [];
  const productId = PROGRAMMATIC_IDENTIFIERS.apiIdentifierKey;
  const { dashboardId, filterId, ...filtersWithoutDb } = filters;
  const payload = Object.values(widgets).map((widget) => {
    const payload = widget?.buildPayload({
      filters: filtersWithoutDb,
      advancedFilterOptions,
      type: widget.widgetId.includes("table") ? "table" : "graph",
    });
    payload.filters.dateFormat = dateFormat;
    const queryKey = widget?.buildQueryKey({
      filters: filtersWithoutDb,
      advancedFilterOptions,
      type: widget.widgetId.includes("table") ? "table" : "graph",
    });
    queryKey.push(dateFormat);

    return {
      queryKey,
      payload,
      apiIdentifier: widget?.widgetId,
      enabled,
      productId,
    };
  });

  return payload;
};

export const buildFilterPayload = ({ filters, widgetId, advancedFilterOptions }) => {
  if (!filters) {
    return {
      queryKey: null,
      payload: null,
    };
  }
  const { dashboardId, filterId, ...filtersWithoutDb } = filters;
  const config = getConfig(widgetId);
  const payload = config?.buildPayload({
    filters: filtersWithoutDb,
    advancedFilterOptions,
    type: "filter",
  });
  const queryKey = config?.buildQueryKey({
    filters: filtersWithoutDb,
    advancedFilterOptions,
    type: "filter",
  });

  return {
    queryKey,
    payload,
  };
};

export const processWidgetData = ({ data, filters, widget }) => {
  if (!data?.length || !widget) return [];
  if (!!widget?.processWidgetData) {
    return widget?.processWidgetData({
      data,
      config: widget.config,
      filters,
      type: widget.widgetId.includes("table") ? "table" : "graph",
    });
  }
  return data;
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
