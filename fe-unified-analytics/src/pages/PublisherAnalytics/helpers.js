import { PROGRAMMATIC_IDENTIFIERS } from "../../constants/AppConstants";
import {
  PERFORMANCE_BY_CONFIG_MAP,
  BREAKDOWN_BY_CONFIG_MAP,
  SLOTS_AND_POSTINGS_CONFIG_MAP,
  PERFORMANCE_BREAKDOWN_BY_CONFIG_MAP,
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
];

export const PUBLISHER_ANALYSIS_DASHBOARD_ID = "publisher_analysis";

const WIDGET_LOCAL_FILTERS = {};

export const WIDGETS_CONFIG_MAP = {
  [PERFORMANCE_BY_CONFIG_MAP.identifierKey]: PERFORMANCE_BY_CONFIG_MAP,
  [BREAKDOWN_BY_CONFIG_MAP.identifierKey]: BREAKDOWN_BY_CONFIG_MAP,
  [SLOTS_AND_POSTINGS_CONFIG_MAP.identifierKey]: SLOTS_AND_POSTINGS_CONFIG_MAP,
  [PERFORMANCE_BREAKDOWN_BY_CONFIG_MAP.identifierKey]: PERFORMANCE_BREAKDOWN_BY_CONFIG_MAP,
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
  const orderedWidgets = [...new Set(widgets.map((widget) => widget.widgetPosition.row))]
    .sort((a, b) => a - b)
    .map((row) => {
      const columns = widgets
        .filter((widget) => widget.widgetPosition.row === row)
        .map((widget) => {
          const sortedKeys = Object.keys(WIDGETS_CONFIG_MAP).sort((a, b) => b.length - a.length);
          const map = sortedKeys.find((key) => widget.widgetId.startsWith(key));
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
  advancedFilterOptions = [],
  widgets = [],
  enabled = true,
  suffix = "",
}) => {
  const { dashboardId, filterId, ...filtersWithoutDb } = filters;
  const productId = PROGRAMMATIC_IDENTIFIERS.apiIdentifierKey;
  const payload = Object.values(widgets).map((widget) => {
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
