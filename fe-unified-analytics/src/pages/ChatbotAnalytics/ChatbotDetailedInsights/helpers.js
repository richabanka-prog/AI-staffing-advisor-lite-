import { CHATBOT_ANALYTICS_IDENTIFIERS } from "../../../constants/AppConstants";
import { RESPONSE_CONFIG_DETAILED_INSIGHT_CONFIG_MAP } from "./apiBuilders/ResponseConfigDetailedInsight";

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

export const WIDGET_LOCAL_FILTERS = {
  qualityTrend: "day",
};

export const getLocalFilters = () => {
  return {
    ...WIDGET_LOCAL_FILTERS,
  };
};

// Helper function to find matching widget type from nested identifierKey
const findWidgetType = (widgetId, configMap) => {
  const { identifierKey } = configMap;
  const widgetTypes = Object.keys(identifierKey);

  const sortedTypes = widgetTypes.sort((a, b) => identifierKey[b].length - identifierKey[a].length);

  return sortedTypes.find((type) => widgetId.startsWith(identifierKey[type]));
};

export const getOrderedWidgets = (widgets) => {
  const configMap = RESPONSE_CONFIG_DETAILED_INSIGHT_CONFIG_MAP;

  const orderedWidgets = [...new Set(widgets.map((widget) => widget.widgetPosition.row))]
    .sort((a, b) => a - b)
    .map((row) => {
      const columns = widgets
        .filter((widget) => widget.widgetPosition.row === row)
        .map((widget) => {
          const widgetType = findWidgetType(widget.widgetId, configMap);

          if (!widgetType || !configMap.Component?.[widgetType]) {
            console.warn(`No config found for widget: ${widget.widgetId}`);
            return null;
          }

          return {
            ...widget,
            Component: configMap.Component[widgetType],
            config: configMap.config[widgetType],
            buildPayload: configMap.buildPayload,
            buildQueryKey: configMap.buildQueryKey,
            buildFilterProps: configMap.buildFilterProps,
            downloadedFileName: configMap.downloadedFileName,
            widgetId: widget.widgetId,
            widgetType,
          };
        })
        .filter(Boolean);
      return columns.sort((a, b) => a.widgetPosition.column - b.widgetPosition.column);
    })
    .filter((row) => row.length > 0);
  return orderedWidgets;
};

export const buildPayload = ({
  filters,
  advancedFilterOptions = [],
  widgets = [],
  enabled = true,
  suffix = "",
}) => {
  if (!filters || !widgets?.length) return [];
  const { dashboardId, filterId, ...filtersWithoutDb } = filters;
  const productId = CHATBOT_ANALYTICS_IDENTIFIERS.apiIdentifierKey;
  const payload = Object.values(widgets).map((widget) => {
    const widgetPayload = widget?.buildPayload({
      filters: filtersWithoutDb,
      advancedFilterOptions,
      widgetId: widget?.widgetId,
    });
    const queryKey = widget?.buildQueryKey({
      filters: filtersWithoutDb,
      advancedFilterOptions,
      suffix,
      widgetId: widget?.widgetId,
    });

    return {
      queryKey,
      payload: widgetPayload,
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
