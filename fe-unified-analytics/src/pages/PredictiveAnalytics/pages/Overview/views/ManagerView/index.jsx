import React, { useMemo, useState } from "react";
import styled from "styled-components";

import { useShallow } from "zustand/react/shallow";
import { isAfter, isSameDay, startOfMonth, subMonths } from "date-fns";

import { useGlobalDataStore, useGlobalFiltersStore } from "../../../../../../stores/global";
import {
  GLOBAL_FILTER_KEYS,
  PREDICTIVE_ANALYTICS_IDENTIFIERS,
} from "../../../../../../constants/AppConstants";
import { parseDateToCurrentTimezone } from "../../../../../../utils/dateHelpers";
import { useFetchPredictiveAnalyticsSuggestionsV2 } from "../../../../../../api/predictiveAnalytics";
import WidgetLoader from "../../../../../../components/common/WidgetLoader";

import { buildPayload, getOrderedWidgets, WIDGETS_CONFIG_MAP } from "../../helpers";
import { useFetchWidgetsData, useFetchWidgetsForDashboard } from "../../../../../../api/common";
import { getDashboardIdForProduct } from "../../../../../../utils/helpers";
import V3FirstRow from "./components/v3/V3FirstRow";

// V3 widget identifiers (base IDs the v3 first row owns)
const V3_WIDGET_IDS = [
  "predictive_analytics_orders_overview",
  "predictive_analytics_manager_overview",
  "predictive_analytics_time_n_probability_trend",
];

// Old widget identifiers v3 replaces — must be removed from the regular grid so they don't double-render
const REPLACED_LEGACY_WIDGET_IDS = [
  "predictive_analytics_manager_orders_overview",
  "predictive_analytics_manager_performance_overview",
];

// Widgets the backend includes in the manager dashboard payload that
// belong to other tabs (Analytics / Recruiters-Benchmark) and must NOT
// render in the Manager Overview grid. Without this filter they collide
// into the same row as `manager_order_breakdowns` and break the layout.
const NON_MANAGER_OVERVIEW_WIDGET_IDS = [
  "predictive_analytics_hiring_funnel",
  "predictive_analytics_breakdown_by",
  "predictive_analytics_source_performance",
  "predictive_analytics_performance_analysis_by",
  "predictive_analytics_total_active_jobs",
  "predictive_analytics_risky_positions",
  "predictive_analytics_avg_time_to_fill",
  "predictive_analytics_fill_probability",
  "predictive_analytics_job_performance_table",
  "predictive_analytics_reallocation_table",
  "predictive_analytics_redeployment_table",
  "predictive_analytics_active_recruiter",
  "predictive_analytics_average_orders_trend",
  "predictive_analytics_overloaded_recruiters_trend",
  "predictive_analytics_overloaded_recruiter_by",
  "predictive_analytics_recruiters_comparison",
  "predictive_analytics_recruiter_bandwidth_distribution",
  "predictive_analytics_all_recruiters_in_the_team",
];

// Match a backend widgetId to a base id by prefix only — no suffix manipulation.
// Backend widgetIds always start with the base id (e.g. "predictive_analytics_orders_overview" or
// "predictive_analytics_orders_overview_pre_prod"), so an exact-or-startsWith check is sufficient.
const matchesId = (widgetId, baseId) => {
  if (!widgetId) return false;
  return widgetId === baseId || widgetId.startsWith(baseId + "_");
};

const isV3Widget = (widgetId) => V3_WIDGET_IDS.some((id) => matchesId(widgetId, id));
const isReplacedLegacyWidget = (widgetId) =>
  REPLACED_LEGACY_WIDGET_IDS.some((id) => matchesId(widgetId, id));
// Exact-match check so e.g. `predictive_analytics_hiring_funnel_pre_prod` is
// excluded but `predictive_analytics_manager_hiring_funnel_pre_prod` is kept.
const isNonManagerOverviewWidget = (widgetId) =>
  NON_MANAGER_OVERVIEW_WIDGET_IDS.some((id) => matchesId(widgetId, id));

const ManagerViewContainer = styled.div`
  display: flex;
  flex-direction: column;
  gap: 1.5rem;
  flex: 1;
  width: 100%;
`;

const Row = styled.div`
  display: flex;
  gap: 1.5rem;
  width: 100%;
`;

const WidgetWrapper = styled.div`
  flex: ${(props) => props.flex || 1};
  min-height: ${(props) => (props.$noMinHeight ? "auto" : "300px")};
  height: ${(props) => (props.fixedHeight ? `${props.fixedHeight}px` : "auto")};
  display: flex;
  flex-direction: column;
  overflow: hidden;
`;

const LoadingContainer = styled.div`
  display: flex;
  align-items: center;
  justify-content: center;
  height: 100%;
  min-height: 200px;
  background: white;
  border-radius: 12px;
  box-shadow: 0 1px 3px rgba(0, 0, 0, 0.1);
  flex: ${(props) => props.flex || 1};
`;

const ManagerView = ({ selectedPersona, onDetailedInsights, recruiters = [] }) => {
  const { hierarchy, products, dashboards, weekStart } = useGlobalDataStore(
    useShallow((state) => ({
      hierarchy: state.hierarchy,
      products: state.products,
      dashboards: state.dashboards,
      weekStart: state.weekStart,
    }))
  );

  const { globalFilters } = useGlobalFiltersStore(
    useShallow((state) => ({
      globalFilters: state.globalFilters,
    }))
  );

  const [localFilters, setLocalFilters] = useState(null);

  // A persona change (incl. Manager 1 -> Manager 2) remounts this view via the `key` on <Overview>
  // (PredictiveAnalytics/index.jsx), so localFilters restarts at null — dropping the Hiring Funnel's
  // `hiringFunnelRecruiterId` and every other widget-level dropdown selection. No reset hook needed.

  const {
    data: { data: { managerDashboard = [] } = {} } = {},
    isPending: isWidgetsForDashboardLoading,
  } = useFetchWidgetsForDashboard({
    productId: PREDICTIVE_ANALYTICS_IDENTIFIERS.productKey,
    dashboardId: getDashboardIdForProduct({
      dashboards,
      filters: globalFilters,
      productId: PREDICTIVE_ANALYTICS_IDENTIFIERS.productKey,
    }),
  });

  // Build combined filters with selected persona
  const combinedFilters = useMemo(() => {
    let useOldNewTable = "OLD";
    const date = globalFilters[GLOBAL_FILTER_KEYS.DATE];
    const startDate = parseDateToCurrentTimezone(date?.split(" ")?.[0] || "");
    if (!!startDate) {
      const threeMonthsAgo = startOfMonth(subMonths(new Date(), 3));
      if (isSameDay(startDate, threeMonthsAgo) || isAfter(startDate, threeMonthsAgo)) {
        useOldNewTable = "NEW";
      }
    }
    const {
      [GLOBAL_FILTER_KEYS.DATE]: dateGlobal,
      [GLOBAL_FILTER_KEYS.DATE_PROJECTED_SPEND]: dateProjectedSpendGlobal,
      ...filters
    } = globalFilters;

    return {
      ...filters,
      useOldNewTable,
      weekStartDay: String(weekStart),
      managerId: selectedPersona?.id || "",
      entity: selectedPersona?.email || "",
      ...localFilters,
    };
  }, [globalFilters, localFilters, weekStart, selectedPersona]);

  const isLoading = !products?.length || !hierarchy;

  // Helper function to build suggestions payload
  // Exclude second filter keys (clientId, costCenter, etc.) to ensure suggestions return ALL options
  // Suggestions should only depend on hierarchy filters, not the second dropdown filter
  const buildSuggestionsPayload = ({ filters }) => {
    if (!filters?.[GLOBAL_FILTER_KEYS.CLIENT_ID]) return null;
    // Extract only hierarchy filters, exclude second filter keys
    const secondFilterKeys = [
      "costCenter",
      "jobCategory",
      "jobType",
      "region",
      "branch",
      "recruiterId",
    ];
    const filteredFilters = { ...filters };

    // Remove second filter keys from the filters object
    secondFilterKeys.forEach((key) => {
      delete filteredFilters[key];
    });

    return {
      filters: {
        [GLOBAL_FILTER_KEYS.ACCOUNT_ID]: filteredFilters?.[GLOBAL_FILTER_KEYS.ACCOUNT_ID],
        [GLOBAL_FILTER_KEYS.SUB_ACCOUNT_ID]: filteredFilters?.[GLOBAL_FILTER_KEYS.SUB_ACCOUNT_ID],
        [GLOBAL_FILTER_KEYS.CLIENT_ID]: filteredFilters?.[GLOBAL_FILTER_KEYS.CLIENT_ID],
        [GLOBAL_FILTER_KEYS.MANAGER_ID]: filteredFilters?.[GLOBAL_FILTER_KEYS.MANAGER_ID],
      },
    };
  };

  // Fetch suggestions for dropdown options
  const { data: { data: suggestions = {} } = {} } = useFetchPredictiveAnalyticsSuggestionsV2(
    buildSuggestionsPayload({ filters: combinedFilters }),
    {
      widgetId: managerDashboard?.find((widget) =>
        widget.widgetId?.startsWith("predictive_analytics_filter_value_catalog")
      )?.widgetId,
    }
  );

  // V3 first-row widgets (Orders / Performance / Time & Probability).
  // Sourced exclusively from managerDashboard — we use whatever widgetId the backend ships,
  // never fabricate or modify the suffix. The matching v3 component is attached via
  // WIDGETS_CONFIG_MAP[baseId] keyed off the prefix.
  const v3RowWidgets = useMemo(() => {
    const widgetList = managerDashboard || [];
    return V3_WIDGET_IDS.map((baseId) => {
      const existing = widgetList.find((w) => matchesId(w.widgetId, baseId));
      if (!existing) return null;
      const config = WIDGETS_CONFIG_MAP[baseId];
      if (!config) return null;
      return {
        ...existing,
        ...config,
        widgetId: existing.widgetId,
      };
    }).filter(Boolean);
  }, [managerDashboard]);

  // Get widgets dynamically from apiDashboards
  const widgets = useMemo(() => {
    const widgetList = managerDashboard || [];
    // Filter out data-only widgets (row < 0), but keep assignment_end_tracker for API calls.
    // Also exclude v3 widgets — they render in the dedicated V3FirstRow above this grid.
    // Also exclude legacy widgets that v3 replaces (old Orders Overview, old Performance Overview).
    const renderableWidgets = widgetList.filter(
      (widget) =>
        !isV3Widget(widget.widgetId) &&
        !isReplacedLegacyWidget(widget.widgetId) &&
        !isNonManagerOverviewWidget(widget.widgetId) &&
        (widget.widgetPosition?.row >= 0 || widget.widgetId?.includes("assignment_end_tracker"))
    );

    // Find and reposition quick insights widget to row 1 (below overview)
    const quickInsightsWidget = renderableWidgets.find((w) =>
      w.widgetId?.includes("quick_insights")
    );

    let repositionedWidgets = renderableWidgets;
    if (quickInsightsWidget) {
      repositionedWidgets = renderableWidgets.map((widget) => {
        if (widget.widgetId === quickInsightsWidget.widgetId) {
          return {
            ...widget,
            widgetPosition: { ...widget.widgetPosition, row: 1, column: 0 },
          };
        }
        if (widget.widgetPosition.row >= 1) {
          return {
            ...widget,
            widgetPosition: { ...widget.widgetPosition, row: widget.widgetPosition.row + 1 },
          };
        }
        return widget;
      });
    }

    // Find the recruiter performance widget (recruiter bandwidth)
    const recruiterPerformanceWidget = repositionedWidgets.find((w) =>
      w.widgetId?.includes("recruiters_performance")
    );

    const hiringFunnelWidget = repositionedWidgets.find((w) =>
      w.widgetId?.includes("manager_hiring_funnel")
    );
    const redeploymentRadarWidget = repositionedWidgets.find((w) =>
      w.widgetId?.includes("redeployment_radar")
    );
    const assignmentEndTrackerWidget = repositionedWidgets.find((w) =>
      w.widgetId?.includes("assignment_end_tracker")
    );
    const reallocationWidget = repositionedWidgets.find((w) =>
      w.widgetId?.includes("reallocation_recommendations")
    );
    const orderBreakdownsWidget = repositionedWidgets.find((w) =>
      w.widgetId?.includes("order_breakdowns")
    );
    const managerInsightsWidget = repositionedWidgets.find((w) =>
      w.widgetId?.includes("manager_insights")
    );

    if (hiringFunnelWidget && redeploymentRadarWidget && recruiterPerformanceWidget) {
      // New layout (top → bottom, after Recruiter Bandwidth on its own row):
      //   row M     : Manager insights (full width)
      //   row M + 1 : Recommended reallocations (width 2) + Redeployment radar (width 3)
      //   row M + 2 : Order performance breakdown (full width)
      //   row M + 3 : Hiring funnel (full width)
      // Assignment end tracker is hidden (row -1) — its data feeds Redeployment radar.
      const FULL_WIDTH = 5;
      const baseRow = recruiterPerformanceWidget.widgetPosition.row + 1;
      const insightsRow = baseRow;
      const reallocationRow = baseRow + 1;
      const breakdownRow = baseRow + 2;
      const hiringFunnelRow = baseRow + 3;

      const reallocationWidth = 2;
      const redeploymentRadarWidth = 3;

      const reposition = (widget) => {
        if (widget.widgetId === managerInsightsWidget?.widgetId) {
          return {
            ...widget,
            widgetPosition: {
              ...widget.widgetPosition,
              row: insightsRow,
              column: 0,
              width: FULL_WIDTH,
            },
          };
        }
        if (widget.widgetId === reallocationWidget?.widgetId) {
          return {
            ...widget,
            widgetPosition: {
              ...widget.widgetPosition,
              row: reallocationRow,
              column: 0,
              width: reallocationWidth,
            },
          };
        }
        if (widget.widgetId === redeploymentRadarWidget.widgetId) {
          return {
            ...widget,
            widgetPosition: {
              ...widget.widgetPosition,
              row: reallocationRow,
              column: reallocationWidth,
              width: redeploymentRadarWidth,
            },
          };
        }
        if (widget.widgetId === orderBreakdownsWidget?.widgetId) {
          return {
            ...widget,
            widgetPosition: {
              ...widget.widgetPosition,
              row: breakdownRow,
              column: 0,
              width: FULL_WIDTH,
            },
          };
        }
        if (widget.widgetId === hiringFunnelWidget.widgetId) {
          return {
            ...widget,
            widgetPosition: {
              ...widget.widgetPosition,
              row: hiringFunnelRow,
              column: 0,
              width: FULL_WIDTH,
            },
          };
        }
        if (widget.widgetId === assignmentEndTrackerWidget?.widgetId) {
          return {
            ...widget,
            widgetPosition: {
              ...widget.widgetPosition,
              row: -1,
              column: -1,
            },
          };
        }
        return widget;
      };

      const updatedWidgets = repositionedWidgets.map(reposition);

      const widgetMap = getOrderedWidgets(updatedWidgets);
      return widgetMap.filter((row) => row.length > 0 && row[0]?.widgetPosition?.row >= 0);
    }

    const widgetMap = getOrderedWidgets(repositionedWidgets);
    // Filter out rows with row < 0 (like assignment_end_tracker) from rendering
    return widgetMap.filter((row) => row.length > 0 && row[0]?.widgetPosition?.row >= 0);
  }, [managerDashboard]);

  // Build configs map
  const configs = useMemo(() => {
    if (!widgets?.length) return {};
    const widgetsConfig = widgets
      ?.flatMap((row) => row)
      ?.reduce((acc, widget) => ({ ...acc, [widget.widgetId]: widget.config }), {});
    return widgetsConfig;
  }, [widgets]);

  // Include assignment_end_tracker in API calls even though it's hidden from rendering
  // Get all widgets from apiDashboards and process them to get configs
  const widgetsForApi = useMemo(() => {
    const widgetList = managerDashboard || [];
    const allWidgets = widgets?.flatMap((row) => row) || [];

    // Find assignment_end_tracker from original widgetList
    const assignmentEndTrackerWidget = widgetList.find((w) =>
      w.widgetId?.includes("assignment_end_tracker")
    );

    // Include all renderable widgets
    const apiWidgets = [...allWidgets];

    // Add assignment_end_tracker if it exists and is not already in apiWidgets
    // (it might have row=-1 and be filtered out from widgets)
    if (
      assignmentEndTrackerWidget &&
      !apiWidgets.find((w) => w.widgetId === assignmentEndTrackerWidget.widgetId)
    ) {
      // Get widget config using getOrderedWidgets (which handles config mapping)
      const widgetsWithConfig = getOrderedWidgets([assignmentEndTrackerWidget]);
      if (widgetsWithConfig?.length > 0 && widgetsWithConfig[0]?.length > 0) {
        apiWidgets.push(widgetsWithConfig[0][0]);
      }
    }

    // Add v3 first-row widgets so their data is fetched (they render in V3FirstRow, not the grid)
    v3RowWidgets.forEach((w) => {
      if (!apiWidgets.find((existing) => existing.widgetId === w.widgetId)) {
        apiWidgets.push(w);
      }
    });

    return apiWidgets;
  }, [widgets, managerDashboard, v3RowWidgets]);

  // Fetch widget data from API (including assignment_end_tracker)
  const apiResponse = useFetchWidgetsData(
    buildPayload({
      filters: combinedFilters,
      widgets: widgetsForApi,
      enabled: !isLoading && !!selectedPersona,
    })
  );

  // Build loaders map (use findIndex to map widgets to API responses)
  const loaders = useMemo(() => {
    const allWidgets = [...(widgets?.flatMap((row) => row) || []), ...v3RowWidgets];
    if (!allWidgets.length) return {};
    const widgetLoaders = allWidgets.reduce((acc, { widgetId }) => {
      // Find the corresponding index in widgetsForApi
      const apiIndex = widgetsForApi.findIndex((w) => w.widgetId === widgetId);
      if (apiIndex >= 0) {
        const isWidgetLoading = apiResponse[apiIndex]?.isPending || apiResponse[apiIndex]?.isIdle;
        return { ...acc, [widgetId]: !!isWidgetLoading };
      }
      return { ...acc, [widgetId]: false };
    }, {});

    // For redeployment_radar, show loading if either redeployment_radar or assignment_end_tracker is loading
    const redeploymentRadarWidgetId = allWidgets.find((w) =>
      w.widgetId?.includes("redeployment_radar")
    )?.widgetId;
    const assignmentEndTrackerWidgetId = widgetsForApi.find((w) =>
      w.widgetId?.includes("assignment_end_tracker")
    )?.widgetId;

    if (redeploymentRadarWidgetId) {
      const redeploymentIndex = widgetsForApi.findIndex((w) =>
        w.widgetId?.includes("redeployment_radar")
      );
      const assignmentEndIndex = assignmentEndTrackerWidgetId
        ? widgetsForApi.findIndex((w) => w.widgetId === assignmentEndTrackerWidgetId)
        : -1;

      const isRedeploymentLoading =
        redeploymentIndex >= 0
          ? apiResponse[redeploymentIndex]?.isPending || apiResponse[redeploymentIndex]?.isIdle
          : false;
      const isAssignmentEndLoading =
        assignmentEndIndex >= 0
          ? apiResponse[assignmentEndIndex]?.isPending || apiResponse[assignmentEndIndex]?.isIdle
          : false;

      widgetLoaders[redeploymentRadarWidgetId] = isRedeploymentLoading || isAssignmentEndLoading;
    }

    return widgetLoaders;
  }, [apiResponse, widgets, widgetsForApi, v3RowWidgets]);

  // Build widget data map (combine redeployment_radar and assignment_end_tracker data)
  const widgetDataMap = useMemo(() => {
    const allWidgets = [...(widgets?.flatMap((row) => row) || []), ...v3RowWidgets];
    if (!allWidgets.length) return {};
    const widgetData = allWidgets.reduce((acc, { widgetId }) => {
      // Find the corresponding index in widgetsForApi
      const apiIndex = widgetsForApi.findIndex((w) => w.widgetId === widgetId);

      // Special handling for redeployment_radar - combine data from both widgets
      if (widgetId?.includes("redeployment_radar")) {
        const redeploymentIndex = widgetsForApi.findIndex((w) =>
          w.widgetId?.includes("redeployment_radar")
        );
        const assignmentEndIndex = widgetsForApi.findIndex((w) =>
          w.widgetId?.includes("assignment_end_tracker")
        );

        // Get data, use undefined instead of empty array so widget falls back to dummy data
        const redeploymentData =
          redeploymentIndex >= 0 && apiResponse[redeploymentIndex]?.data
            ? apiResponse[redeploymentIndex]?.data?.data?.data || undefined
            : undefined;

        const assignmentEndData =
          assignmentEndIndex >= 0 && apiResponse[assignmentEndIndex]?.data
            ? apiResponse[assignmentEndIndex]?.data?.data?.data || undefined
            : undefined;

        return {
          ...acc,
          [widgetId]: {
            redeployment: redeploymentData,
            assignmentEnd: assignmentEndData,
          },
        };
      }

      // For other widgets, use standard mapping
      if (apiIndex >= 0) {
        const data = apiResponse[apiIndex]?.data;
        if (!data) return { ...acc, [widgetId]: [] };
        return { ...acc, [widgetId]: data?.data?.data || [] };
      }
      return { ...acc, [widgetId]: [] };
    }, {});
    return widgetData;
  }, [apiResponse, widgets, widgetsForApi, v3RowWidgets]);

  // Handle local filter changes
  const handleFilterChange = (filters) => {
    if (Array.isArray(filters)) {
      const final = filters.reduce((acc, { field, value }) => ({ ...acc, [field]: value }), {});
      setLocalFilters((lf) => ({ ...lf, ...final }));
    } else {
      setLocalFilters((lf) => ({
        ...lf,
        [filters.field]: filters.value,
      }));
    }
  };

  if (!selectedPersona) {
    return (
      <ManagerViewContainer>
        <div style={{ textAlign: "center", color: "#666", padding: "2rem" }}>
          Please select a manager.
        </div>
      </ManagerViewContainer>
    );
  }

  // Dynamically render widgets by row
  return (
    <ManagerViewContainer>
      <V3FirstRow
        widgetDataMap={widgetDataMap}
        loaders={loaders}
        filters={combinedFilters}
        onFilterChange={handleFilterChange}
      />
      {widgets.map((row, rowIndex) => (
        <Row key={`row-${rowIndex}`}>
          {row.map((widget) => {
            const widgetWidth = widget.widgetPosition?.width || 1;

            // Show loader if widget is loading
            if (loaders[widget.widgetId]) {
              return (
                <LoadingContainer key={widget.widgetId} flex={widgetWidth}>
                  <WidgetLoader />
                </LoadingContainer>
              );
            }

            // Render widget component dynamically
            // Reallocations + Redeployment radar share a row — give them matching 700px height.
            // Hiring funnel is now horizontal + full-width and sizes to its content — no fixed height.
            const isHiringFunnel = widget.widgetId?.includes("hiring_funnel");
            const isRedeploymentRadar = widget.widgetId?.includes("redeployment_radar");
            const isReallocation = widget.widgetId?.includes("reallocation_recommendations");
            const isQuickInsights = widget.widgetId?.includes("quick_insights");
            const fixedHeight = isRedeploymentRadar || isReallocation ? 700 : null;
            // Suppress the 300px min-height for hiring funnel and quick insights so they hug their content.
            const noMinHeight = isQuickInsights || isHiringFunnel;

            return (
              <WidgetWrapper
                key={widget.widgetId}
                flex={widgetWidth}
                fixedHeight={fixedHeight}
                $noMinHeight={noMinHeight}
              >
                {widget.Component && (
                  <widget.Component
                    data={widgetDataMap[widget.widgetId]}
                    config={configs[widget.widgetId]}
                    filters={
                      widget?.buildFilterProps
                        ? widget.buildFilterProps({
                            filters: combinedFilters,
                            config: configs[widget.widgetId],
                          })
                        : null
                    }
                    widgetId={widget.widgetId}
                    selectedPersona={selectedPersona}
                    onFilterChange={handleFilterChange}
                    onDetailedInsights={onDetailedInsights}
                    suggestions={suggestions?.data?.[0]}
                    recruiters={recruiters}
                  />
                )}
              </WidgetWrapper>
            );
          })}
        </Row>
      ))}
    </ManagerViewContainer>
  );
};

export default ManagerView;
