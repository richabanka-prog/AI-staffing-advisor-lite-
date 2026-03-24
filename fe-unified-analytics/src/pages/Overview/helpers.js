import { OVERVIEW_IDENTIFIERS } from "../../constants/AppConstants";
import {
  OVERVIEW_CONFIG_MAP,
  OPEN_JOBS_OVERVIEW_CONFIG_MAP,
  HIRING_OVERVIEW_CONFIG_MAP,
  SPEND_OVERVIEW_CONFIG_MAP,
  VISITORS_ENGAGEMENT_CONFIG_MAP,
  SOURCE_BREAKDOWN_CONFIG_MAP,
  SOURCING_EFFICIENCY_CONFIG_MAP,
  APPLY_HIRES_CONFIG_MAP,
  DIVERSITY_CONFIG_MAP,
  CURRENT_HIRING_PIPELINE_CONFIG_MAP,
} from "./apiBuilders";

const WIDGET_LOCAL_FILTERS = {
  diversity: "gender",
};

export const WIDGETS_CONFIG_MAP = {
  [OVERVIEW_CONFIG_MAP.identifierKey]: OVERVIEW_CONFIG_MAP,
  [OPEN_JOBS_OVERVIEW_CONFIG_MAP.identifierKey]: OPEN_JOBS_OVERVIEW_CONFIG_MAP,
  [HIRING_OVERVIEW_CONFIG_MAP.identifierKey]: HIRING_OVERVIEW_CONFIG_MAP,
  [SPEND_OVERVIEW_CONFIG_MAP.identifierKey]: SPEND_OVERVIEW_CONFIG_MAP,
  [VISITORS_ENGAGEMENT_CONFIG_MAP.identifierKey]: VISITORS_ENGAGEMENT_CONFIG_MAP,
  [SOURCE_BREAKDOWN_CONFIG_MAP.identifierKey]: SOURCE_BREAKDOWN_CONFIG_MAP,
  [SOURCING_EFFICIENCY_CONFIG_MAP.identifierKey]: SOURCING_EFFICIENCY_CONFIG_MAP,
  [APPLY_HIRES_CONFIG_MAP.identifierKey]: APPLY_HIRES_CONFIG_MAP,
  [DIVERSITY_CONFIG_MAP.identifierKey]: DIVERSITY_CONFIG_MAP,
  [CURRENT_HIRING_PIPELINE_CONFIG_MAP.identifierKey]: CURRENT_HIRING_PIPELINE_CONFIG_MAP,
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
  const payload = Object.values(widgets).map((widget, index) => {
    const payload = widget?.buildPayload({ filters: filtersWithoutDb });
    const queryKey = widget?.buildQueryKey({ filters: filtersWithoutDb, suffix });

    return {
      queryKey,
      payload,
      apiIdentifier: widget?.widgetId,
      enabled,
      suffix,
      productId: OVERVIEW_IDENTIFIERS.apiIdentifierKey,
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
