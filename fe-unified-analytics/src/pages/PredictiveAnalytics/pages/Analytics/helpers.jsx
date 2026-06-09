import { isSameDay } from "date-fns";
import {
  GLOBAL_FILTER_KEYS,
  PREDICTIVE_ANALYTICS_IDENTIFIERS,
} from "../../../../constants/AppConstants";
import {
  ACTIVE_JOBS_CONFIG_MAP,
  RISKY_POSITIONS_CONFIG_MAP,
  TIME_TO_FILL_CONFIG_MAP,
  FILL_PROBABILITY_CONFIG_MAP,
  PERFORMANCE_ANALYSIS_CONFIG_MAP,
  SOURCE_PERFORMANCE_CONFIG_MAP,
  BREAKDOWN_BY_CONFIG_MAP,
  BREAKDOWN_TABLE_CONFIG_MAP,
  HIRING_FUNNEL_CONFIG_MAP,
} from "./apiBuilders";
import { parseDateToCurrentTimezone } from "../../../../utils/dateHelpers";

const WIDGET_LOCAL_FILTERS = {
  breakdownByDimension: "client",
  breakdownByMetric: "risk",
  performanceAnalysisDimension: "client",
  sourceAndFunnelSourceType: "",
  tableSourceType: "Sponsored",
};

export const WIDGETS_CONFIG_MAP = {
  [ACTIVE_JOBS_CONFIG_MAP.identifierKey]: ACTIVE_JOBS_CONFIG_MAP,
  [RISKY_POSITIONS_CONFIG_MAP.identifierKey]: RISKY_POSITIONS_CONFIG_MAP,
  [TIME_TO_FILL_CONFIG_MAP.identifierKey]: TIME_TO_FILL_CONFIG_MAP,
  [FILL_PROBABILITY_CONFIG_MAP.identifierKey]: FILL_PROBABILITY_CONFIG_MAP,
  [PERFORMANCE_ANALYSIS_CONFIG_MAP.identifierKey]: PERFORMANCE_ANALYSIS_CONFIG_MAP,
  [SOURCE_PERFORMANCE_CONFIG_MAP.identifierKey]: SOURCE_PERFORMANCE_CONFIG_MAP,
  [BREAKDOWN_BY_CONFIG_MAP.identifierKey]: BREAKDOWN_BY_CONFIG_MAP,
  [BREAKDOWN_TABLE_CONFIG_MAP.identifierKey]: BREAKDOWN_TABLE_CONFIG_MAP,
  [HIRING_FUNNEL_CONFIG_MAP.identifierKey]: HIRING_FUNNEL_CONFIG_MAP,
};

const getOptions = ({ field, parseField, suggestions, allSuggestions, advancedFilters }) => {
  const doesFilterExist = advancedFilters?.some((filter) => filter.field === field);
  const isFirstFilter = advancedFilters?.findIndex((filter) => filter.field === field) === 0;
  if (doesFilterExist && isFirstFilter) {
    return (
      [...new Set(allSuggestions?.[parseField || field])]?.map((item) => ({
        id: item,
        name: item,
        key: field,
        label: item.toLowerCase(),
      })) || []
    );
  }
  return (
    [...new Set(suggestions?.[parseField || field])]?.map((item) => ({
      id: item,
      name: item,
      key: field,
      label: item.toLowerCase(),
    })) || []
  );
};

// The Analytics top filter bar (global) is intentionally limited to three
// dimensions: Client, Cost center, Region. Any other filter a CTA redirect needs
// to pre-apply is seeded into the target sub-tab's LOCAL filter ("+ Add filters"),
// not this global bar.
export const getAdvancedFilterOptions = ({ suggestions, allSuggestions, advancedFilters }) => {
  if (!Object.keys(suggestions || {})?.length) return [];
  return [
    {
      id: 1,
      name: "Client",
      field: "client",
      options: getOptions({ field: "client", suggestions, allSuggestions, advancedFilters }),
    },
    {
      id: 2,
      name: "Cost center",
      field: "costCenter",
      options: getOptions({ field: "costCenter", suggestions, allSuggestions, advancedFilters }),
    },
    {
      id: 9,
      name: "Region",
      field: "region",
      options: getOptions({ field: "region", suggestions, allSuggestions, advancedFilters }),
    },
  ];
};

export const getAdvancedFilterSections = ({ advancedFilters }) => {
  // Global Analytics filter bar = Client / Cost center / Region only.
  const sections = [
    {
      title: "Client details",
      options: [
        {
          title: "Client",
          field: "client",
        },
      ],
    },
    {
      title: "Location",
      options: [
        {
          title: "Cost center",
          field: "costCenter",
        },
        {
          title: "Region",
          field: "region",
        },
      ],
    },
  ];
  if (!advancedFilters?.length) return sections;
  return sections
    .filter((section) => {
      const isFilterValid = section.options.every((option) =>
        advancedFilters.some((filter) => filter.field === option.field)
      );
      return !isFilterValid;
    })
    .map((filter) => {
      return {
        ...filter,
        options: filter.options.filter(
          (option) => !advancedFilters.some((filter) => filter.field === option.field)
        ),
      };
    });
};

export const getLocalFilters = (campaigns) => {
  return {
    ...WIDGET_LOCAL_FILTERS,
  };
};

export const getOrderedWidgets = (widgets) => {
  if (!widgets?.length) return [];
  const filteredWidgets = widgets.filter((widget) => {
    const map = Object.keys(WIDGETS_CONFIG_MAP).find((key) => widget.widgetId.startsWith(key));
    if (!map) return false;
    // Widgets with row/column -1 are not meant to be rendered (e.g. reports widgets)
    if (widget.widgetPosition?.row === -1 || widget.widgetPosition?.column === -1) return false;
    return true;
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
  const productId = PREDICTIVE_ANALYTICS_IDENTIFIERS.apiIdentifierKey;
  const payload = Object.values(widgets).map((widget) => {
    // Skip BreakdownTable from batch — it manages its own paginated API calls
    if (!enabled || widget?.widgetId?.startsWith("predictive_analytics_job_performance_table")) {
      return {
        queryKey: null,
        payload: null,
        apiIdentifier: widget?.widgetId,
        enabled: false,
        suffix,
      };
    }
    const { dashboardId, filterId, ...filtersWithoutDb } = filters;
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

export const buildSuggestionsPayload = ({ filters, advancedFilters }) => {
  if (!filters?.[GLOBAL_FILTER_KEYS.CLIENT_ID]) return null;
  const advFilters = advancedFilters?.reduce(
    (acc, item) => ({
      ...acc,
      [item.field]: item.value,
    }),
    {}
  );
  return {
    filters: {
      [GLOBAL_FILTER_KEYS.ACCOUNT_ID]: filters?.[GLOBAL_FILTER_KEYS.ACCOUNT_ID],
      [GLOBAL_FILTER_KEYS.SUB_ACCOUNT_ID]: filters?.[GLOBAL_FILTER_KEYS.SUB_ACCOUNT_ID],
      [GLOBAL_FILTER_KEYS.CLIENT_ID]: filters?.[GLOBAL_FILTER_KEYS.CLIENT_ID],
      ...advFilters,
    },
  };
};

export const buildDateRangePayload = ({ filters }) => {
  if (!filters?.[GLOBAL_FILTER_KEYS.CLIENT_ID]) return null;
  return {
    filters: {
      [GLOBAL_FILTER_KEYS.ACCOUNT_ID]: filters?.[GLOBAL_FILTER_KEYS.ACCOUNT_ID],
      [GLOBAL_FILTER_KEYS.SUB_ACCOUNT_ID]: filters?.[GLOBAL_FILTER_KEYS.SUB_ACCOUNT_ID],
      [GLOBAL_FILTER_KEYS.CLIENT_ID]: filters?.[GLOBAL_FILTER_KEYS.CLIENT_ID],
      [GLOBAL_FILTER_KEYS.AGENCY_ID]: filters?.[GLOBAL_FILTER_KEYS.AGENCY_ID],
    },
  };
};

export const getWidgetConfigBasedOnDate = (config, date, clientDateRange) => {
  if (!clientDateRange?.length || !date) return config || {};
  const maxDate = parseDateToCurrentTimezone(clientDateRange[0]?.["Max Date"]);

  const upToDateParam = isSameDay(maxDate, date[0]) && isSameDay(maxDate, date[1]);
  if (upToDateParam) {
    return {
      ...config,
      timelineView: true,
    };
  }
  return {
    ...config,
    title: config?.dynamicTitle ? `Average ${config?.title?.replace("Total", "")}` : config?.title,
  };
};
