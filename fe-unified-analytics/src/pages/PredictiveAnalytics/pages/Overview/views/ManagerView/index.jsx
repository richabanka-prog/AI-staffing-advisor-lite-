import React, { useMemo, useState } from "react";
import styled from "styled-components";

import { useShallow } from "zustand/react/shallow";
import {
  isAfter,
  isSameDay,
  startOfMonth,
  subMonths
} from "date-fns";

import { useGlobalDataStore, useGlobalFiltersStore } from "../../../../../../stores/global";
import { GLOBAL_FILTER_KEYS, PREDICTIVE_ANALYTICS_IDENTIFIERS } from "../../../../../../constants/AppConstants";
import { parseDateToCurrentTimezone } from "../../../../../../utils/dateHelpers";
import { useFetchPredictiveAnalyticsSuggestionsV2 } from "../../../../../../api/predictiveAnalytics";
import WidgetLoader from "../../../../../../components/common/WidgetLoader";

import {
  buildPayload,
  getOrderedWidgets,
} from "../../helpers";
import { useFetchWidgetsData, useFetchWidgetsForDashboard } from "../../../../../../api/common";
import { getDashboardIdForProduct } from "../../../../../../utils/helpers";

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
  flex: ${props => props.flex || 1};
  min-height: ${props => props.$noMinHeight ? 'auto' : '300px'};
  height: ${props => props.fixedHeight ? `${props.fixedHeight}px` : 'auto'};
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
  flex: ${props => props.flex || 1};
`;

const ManagerView = ({ selectedPersona }) => {
  const {
    hierarchy,
    products,
    dashboards,
    weekStart,
  } = useGlobalDataStore(
    useShallow((state) => ({
      hierarchy: state.hierarchy,
      products: state.products,
      dashboards: state.dashboards,
      weekStart: state.weekStart,
    }))
  );

  const {
    globalFilters,
  } = useGlobalFiltersStore(
    useShallow((state) => ({
      globalFilters: state.globalFilters,
    }))
  );

  const [localFilters, setLocalFilters] = useState(null);

  const {
    data: { data: { managerDashboard = [] } = {} } = {},
    isPending: isWidgetsForDashboardLoading,
  } = useFetchWidgetsForDashboard({
    productId: PREDICTIVE_ANALYTICS_IDENTIFIERS.productKey,
    dashboardId: getDashboardIdForProduct({ dashboards, filters: globalFilters, productId: PREDICTIVE_ANALYTICS_IDENTIFIERS.productKey })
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
    const secondFilterKeys = ['costCenter', 'jobCategory', 'jobType', 'region', 'branch', 'recruiterId'];
    const filteredFilters = { ...filters };

    // Remove second filter keys from the filters object
    secondFilterKeys.forEach(key => {
      delete filteredFilters[key];
    });

    return {
      filters: {
        [GLOBAL_FILTER_KEYS.ACCOUNT_ID]: filteredFilters?.[GLOBAL_FILTER_KEYS.ACCOUNT_ID],
        [GLOBAL_FILTER_KEYS.SUB_ACCOUNT_ID]: filteredFilters?.[GLOBAL_FILTER_KEYS.SUB_ACCOUNT_ID],
        [GLOBAL_FILTER_KEYS.CLIENT_ID]: filteredFilters?.[GLOBAL_FILTER_KEYS.CLIENT_ID],
        [GLOBAL_FILTER_KEYS.MANAGER_ID]: filteredFilters?.[GLOBAL_FILTER_KEYS.MANAGER_ID],
      }
    };
  };

  // Fetch suggestions for dropdown options
  const {
    data: { data: suggestions = {} } = {},
  } = useFetchPredictiveAnalyticsSuggestionsV2(
    buildSuggestionsPayload({ filters: combinedFilters }),
    { widgetId: managerDashboard?.find(widget => widget.widgetId?.startsWith('predictive_analytics_filter_value_catalog'))?.widgetId }
  );

  // Get widgets dynamically from apiDashboards
  const widgets = useMemo(() => {
    const widgetList = managerDashboard || [];
    // Filter out data-only widgets (row < 0), but keep assignment_end_tracker for API calls
    const renderableWidgets = widgetList.filter(
      widget => widget.widgetPosition?.row >= 0 || widget.widgetId?.includes('assignment_end_tracker')
    );

    // Find and reposition quick insights widget to row 1 (below overview)
    const quickInsightsWidget = renderableWidgets.find(w =>
      w.widgetId?.includes('quick_insights')
    );

    let repositionedWidgets = renderableWidgets;
    if (quickInsightsWidget) {
      repositionedWidgets = renderableWidgets.map(widget => {
        if (widget.widgetId === quickInsightsWidget.widgetId) {
          return {
            ...widget,
            widgetPosition: { ...widget.widgetPosition, row: 1, column: 0 }
          };
        }
        if (widget.widgetPosition.row >= 1) {
          return {
            ...widget,
            widgetPosition: { ...widget.widgetPosition, row: widget.widgetPosition.row + 1 }
          };
        }
        return widget;
      });
    }

    // Find the recruiter performance widget (recruiter bandwidth)
    const recruiterPerformanceWidget = repositionedWidgets.find(w =>
      w.widgetId?.includes('recruiters_performance')
    );

    // Find the insights widget (quick wins) - use specific match to avoid matching quick_insights
    const insightsWidget = repositionedWidgets.find(w =>
      w.widgetId?.startsWith('predictive_analytics_manager_insights')
    );

    // Find the widgets that should be in the same row between recruiter bandwidth and quick wins
    const hiringFunnelWidget = repositionedWidgets.find(w =>
      w.widgetId?.includes('hiring_funnel')
    );
    const redeploymentRadarWidget = repositionedWidgets.find(w =>
      w.widgetId?.includes('redeployment_radar')
    );
    const assignmentEndTrackerWidget = repositionedWidgets.find(w =>
      w.widgetId?.includes('assignment_end_tracker')
    );

    // If recruiter performance and insights exist, place hiring_funnel and redeployment_radar between them
    if (hiringFunnelWidget && redeploymentRadarWidget && recruiterPerformanceWidget && insightsWidget) {
      // Target row: below recruiter performance (row 1), above insights (row 2)
      const targetRow = recruiterPerformanceWidget.widgetPosition.row + 1;
      const insightsRow = insightsWidget.widgetPosition.row;

      // Set widths to 40% (hiring_funnel) and 60% (redeployment_radar) - 2:3 ratio
      const hiringFunnelWidth = 2; // 40% of total width
      const redeploymentRadarWidth = 3; // 60% of total width

      // Update widget positions
      const updatedWidgets = repositionedWidgets.map(widget => {
        // Place hiring_funnel and redeployment_radar at target row (row 2)
        if (widget.widgetId === hiringFunnelWidget.widgetId) {
          return {
            ...widget,
            widgetPosition: {
              ...widget.widgetPosition,
              row: targetRow,
              column: 0,
              width: hiringFunnelWidth
            }
          };
        }
        if (widget.widgetId === redeploymentRadarWidget.widgetId) {
          return {
            ...widget,
            widgetPosition: {
              ...widget.widgetPosition,
              row: targetRow,
              column: hiringFunnelWidth,
              width: redeploymentRadarWidth
            }
          };
        }
        // Hide assignment_end_tracker if it exists (it's combined in redeployment_radar widget)
        if (widget.widgetId === assignmentEndTrackerWidget?.widgetId) {
          return {
            ...widget,
            widgetPosition: {
              ...widget.widgetPosition,
              row: -1, // Hide it by moving to negative row
              column: -1
            }
          };
        }
        // Shift insights and all widgets at or below insights row down by 1
        // But don't shift hiring_funnel or redeployment_radar (they're being moved to targetRow)
        if (widget.widgetPosition.row >= insightsRow &&
          widget.widgetId !== hiringFunnelWidget.widgetId &&
          widget.widgetId !== redeploymentRadarWidget.widgetId &&
          widget.widgetId !== assignmentEndTrackerWidget?.widgetId) {
          return {
            ...widget,
            widgetPosition: {
              ...widget.widgetPosition,
              row: widget.widgetPosition.row + 1
            }
          };
        }
        return widget;
      });

      const widgetMap = getOrderedWidgets(updatedWidgets);
      // Filter out rows with row < 0 (like assignment_end_tracker) from rendering
      return widgetMap.filter(row =>
        row.length > 0 && row[0]?.widgetPosition?.row >= 0
      );
    }

    const widgetMap = getOrderedWidgets(repositionedWidgets);
    // Filter out rows with row < 0 (like assignment_end_tracker) from rendering
    return widgetMap.filter(row =>
      row.length > 0 && row[0]?.widgetPosition?.row >= 0
    );
  }, [managerDashboard]);

  // Build configs map
  const configs = useMemo(() => {
    if (!widgets?.length) return {};
    const widgetsConfig = widgets
      ?.flatMap(row => row)
      ?.reduce((acc, widget) => ({ ...acc, [widget.widgetId]: widget.config }), {});
    return widgetsConfig;
  }, [widgets]);

  // Include assignment_end_tracker in API calls even though it's hidden from rendering
  // Get all widgets from apiDashboards and process them to get configs
  const widgetsForApi = useMemo(() => {
    const widgetList = managerDashboard || [];
    const allWidgets = widgets?.flatMap(row => row) || [];

    // Find assignment_end_tracker from original widgetList
    const assignmentEndTrackerWidget = widgetList.find(w =>
      w.widgetId?.includes('assignment_end_tracker')
    );

    // Include all renderable widgets
    const apiWidgets = [...allWidgets];

    // Add assignment_end_tracker if it exists and is not already in apiWidgets
    // (it might have row=-1 and be filtered out from widgets)
    if (assignmentEndTrackerWidget && !apiWidgets.find(w => w.widgetId === assignmentEndTrackerWidget.widgetId)) {
      // Get widget config using getOrderedWidgets (which handles config mapping)
      const widgetsWithConfig = getOrderedWidgets([assignmentEndTrackerWidget]);
      if (widgetsWithConfig?.length > 0 && widgetsWithConfig[0]?.length > 0) {
        apiWidgets.push(widgetsWithConfig[0][0]);
      }
    }

    return apiWidgets;
  }, [widgets, managerDashboard]);

  // Fetch widget data from API (including assignment_end_tracker)
  const apiResponse = useFetchWidgetsData(buildPayload({
    filters: combinedFilters,
    widgets: widgetsForApi,
    enabled: !isLoading && !!selectedPersona,
  }));

  // Build loaders map (use findIndex to map widgets to API responses)
  const loaders = useMemo(() => {
    if (!widgets?.length) return {};
    const allWidgets = widgets?.flatMap(row => row);
    const widgetLoaders = allWidgets.reduce((acc, { widgetId }) => {
      // Find the corresponding index in widgetsForApi
      const apiIndex = widgetsForApi.findIndex(w => w.widgetId === widgetId);
      if (apiIndex >= 0) {
        const isWidgetLoading = apiResponse[apiIndex]?.isPending || apiResponse[apiIndex]?.isIdle;
        return { ...acc, [widgetId]: !!isWidgetLoading };
      }
      return { ...acc, [widgetId]: false };
    }, {});

    // For redeployment_radar, show loading if either redeployment_radar or assignment_end_tracker is loading
    const redeploymentRadarWidgetId = allWidgets.find(w => w.widgetId?.includes('redeployment_radar'))?.widgetId;
    const assignmentEndTrackerWidgetId = widgetsForApi.find(w => w.widgetId?.includes('assignment_end_tracker'))?.widgetId;

    if (redeploymentRadarWidgetId) {
      const redeploymentIndex = widgetsForApi.findIndex(w => w.widgetId?.includes('redeployment_radar'));
      const assignmentEndIndex = assignmentEndTrackerWidgetId
        ? widgetsForApi.findIndex(w => w.widgetId === assignmentEndTrackerWidgetId)
        : -1;

      const isRedeploymentLoading = redeploymentIndex >= 0
        ? (apiResponse[redeploymentIndex]?.isPending || apiResponse[redeploymentIndex]?.isIdle)
        : false;
      const isAssignmentEndLoading = assignmentEndIndex >= 0
        ? (apiResponse[assignmentEndIndex]?.isPending || apiResponse[assignmentEndIndex]?.isIdle)
        : false;

      widgetLoaders[redeploymentRadarWidgetId] = isRedeploymentLoading || isAssignmentEndLoading;
    }

    return widgetLoaders;
  }, [apiResponse, widgets, widgetsForApi]);

  // Build widget data map (combine redeployment_radar and assignment_end_tracker data)
  const widgetDataMap = useMemo(() => {
    if (!widgets?.length) return {};
    const allWidgets = widgets?.flatMap(row => row);
    const widgetData = allWidgets.reduce((acc, { widgetId }) => {
      // Find the corresponding index in widgetsForApi
      const apiIndex = widgetsForApi.findIndex(w => w.widgetId === widgetId);

      // Special handling for redeployment_radar - combine data from both widgets
      if (widgetId?.includes('redeployment_radar')) {
        const redeploymentIndex = widgetsForApi.findIndex(w => w.widgetId?.includes('redeployment_radar'));
        const assignmentEndIndex = widgetsForApi.findIndex(w => w.widgetId?.includes('assignment_end_tracker'));

        // Get data, use undefined instead of empty array so widget falls back to dummy data
        const redeploymentData = redeploymentIndex >= 0 && apiResponse[redeploymentIndex]?.data
          ? (apiResponse[redeploymentIndex]?.data?.data?.data || undefined)
          : undefined;

        const assignmentEndData = assignmentEndIndex >= 0 && apiResponse[assignmentEndIndex]?.data
          ? (apiResponse[assignmentEndIndex]?.data?.data?.data || undefined)
          : undefined;

        return {
          ...acc,
          [widgetId]: {
            redeployment: redeploymentData,
            assignmentEnd: assignmentEndData,
          }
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
  }, [apiResponse, widgets, widgetsForApi]);

  // Handle local filter changes
  const handleFilterChange = (filters) => {
    if (Array.isArray(filters)) {
      const final = filters.reduce((acc, { field, value }) => ({ ...acc, [field]: value }), {});
      setLocalFilters(lf => ({ ...lf, ...final }));
    } else {
      setLocalFilters(lf => ({
        ...lf,
        [filters.field]: filters.value
      }));
    }
  };

  if (!selectedPersona) {
    return (
      <ManagerViewContainer>
        <div style={{ textAlign: 'center', color: '#666', padding: '2rem' }}>
          Please select a manager.
        </div>
      </ManagerViewContainer>
    );
  }

  // Dynamically render widgets by row
  return (
    <ManagerViewContainer>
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
            // Set fixed height of 700px for hiring funnel and redeployment radar widgets
            const isHiringFunnel = widget.widgetId?.includes('hiring_funnel');
            const isRedeploymentRadar = widget.widgetId?.includes('redeployment_radar');
            const isQuickInsights = widget.widgetId?.includes('quick_insights');
            const fixedHeight = (isHiringFunnel || isRedeploymentRadar) ? 700 : null;

            return (
              <WidgetWrapper
                key={widget.widgetId}
                flex={widgetWidth}
                fixedHeight={fixedHeight}
                $noMinHeight={isQuickInsights}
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
                    suggestions={suggestions?.data?.[0]}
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