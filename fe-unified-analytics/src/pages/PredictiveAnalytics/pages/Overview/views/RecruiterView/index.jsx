import React, { useMemo, useState, useRef } from "react";
import styled from "styled-components";

import { useShallow } from "zustand/react/shallow";
import {
  isAfter,
  isSameDay,
  startOfMonth,
  subMonths
} from "date-fns";

import { useGlobalDataStore, useGlobalFiltersStore } from "../../../../../../stores/global";
import { LOOKER_FILTER_KEYS } from "../../../../../../constants/AppConstants";
import { parseDateToCurrentTimezone } from "../../../../../../utils/dateHelpers";
import { useFetchPredictiveAnalyticsWidgetsData, useFetchPredictiveAnalyticsSuggestionsV2 } from "../../../../../../api/predictiveAnalytics";
import WidgetLoader from "../../../../../../components/common/WidgetLoader";

import {
  buildPayload,
  getOrderedWidgets,
} from "../../helpers";

const RecruiterViewContainer = styled.div`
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
  min-height: 300px;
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

const RecruiterView = ({ selectedPersona }) => {
  const {
    hierarchy,
    products,
    apiDashboards,
    weekStart,
  } = useGlobalDataStore(
    useShallow((state) => ({
      hierarchy: state.hierarchy,
      products: state.products,
      apiDashboards: state.apiDashboards,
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
  const insightsWidgetRef = useRef(null);

  // Build combined filters with selected persona
  const combinedFilters = useMemo(() => {
    let useOldNewTable = "OLD";
    const date = globalFilters[LOOKER_FILTER_KEYS.DATE];
    const startDate = parseDateToCurrentTimezone(date?.split(" ")?.[0] || "");
    if (!!startDate) {
      const threeMonthsAgo = startOfMonth(subMonths(new Date(), 3));
      if (isSameDay(startDate, threeMonthsAgo) || isAfter(startDate, threeMonthsAgo)) {
        useOldNewTable = "NEW";
      }
    }
    const {
      [LOOKER_FILTER_KEYS.DATE]: dateGlobal,
      [LOOKER_FILTER_KEYS.DATE_PROJECTED_SPEND]: dateProjectedSpendGlobal,
      ...filters
    } = globalFilters;

    return {
      ...filters,
      useOldNewTable,
      weekStartDay: String(weekStart),
      recruiterId: selectedPersona?.id || "",
      entity: selectedPersona?.email || "",
      ...localFilters,
    };
  }, [globalFilters, localFilters, weekStart, selectedPersona]);

  const isLoading = !products?.length || !hierarchy;

  // Helper function to build suggestions payload
  // Exclude second filter keys (clientId, costCenter, etc.) to ensure suggestions return ALL options
  // Suggestions should only depend on hierarchy filters, not the second dropdown filter
  const buildSuggestionsPayload = ({ filters }) => {
    if (!filters?.[LOOKER_FILTER_KEYS.CLIENT_ID]) return null;
    // Extract only hierarchy filters, exclude second filter keys
    const secondFilterKeys = ['costCenter', 'jobCategory', 'jobType', 'region', 'branch', 'recruiterId'];
    const filteredFilters = { ...filters };
    // Remove second filter keys from the filters object
    secondFilterKeys.forEach(key => {
      delete filteredFilters[key];
    });
    
    return {
      filters: {
        [LOOKER_FILTER_KEYS.ACCOUNT_ID]: filteredFilters?.[LOOKER_FILTER_KEYS.ACCOUNT_ID],
        [LOOKER_FILTER_KEYS.SUB_ACCOUNT_ID]: filteredFilters?.[LOOKER_FILTER_KEYS.SUB_ACCOUNT_ID],
        [LOOKER_FILTER_KEYS.CLIENT_ID]: filteredFilters?.[LOOKER_FILTER_KEYS.CLIENT_ID],
        [LOOKER_FILTER_KEYS.RECRUITER]: filteredFilters?.[LOOKER_FILTER_KEYS.ENTITY],
      }
    };
  };

  // Fetch suggestions for dropdown options
  const {
    data: { data: suggestions = {} } = {},
  } = useFetchPredictiveAnalyticsSuggestionsV2(
    buildSuggestionsPayload({ filters: combinedFilters }) ,
    {widgetId: apiDashboards.predictiveAnalytics.recruiterDashboard.find(widget=>widget.widgetId?.startsWith('predictive_analytics_filter_value_catalog'))?.widgetId}
  );
  // Get widgets dynamically from apiDashboards
  const widgets = useMemo(() => {
    const widgetList = apiDashboards?.predictiveAnalytics?.recruiterDashboard || [];
    // Filter out data-only widgets (row < 0) and hiring funnel from row 3
    console.log("nishantMishra" ,widgetList)
    const renderableWidgets = widgetList.filter(
      widget => widget.widgetPosition?.row >= 0 && 
      !(widget.widgetId?.startsWith("predictive_analytics_recruiter_hiring_funnel") && widget.widgetPosition?.row === 3)
    );
    const hiringFunnelWidgetId = widgetList?.find(w=>w.widgetId?.startsWith("predictive_analytics_recruiter_hiring_funnel"))?.widgetId
    // Add Hiring Funnel and Priority Actions at row 1 (above Quick Wins/Insights)
    const hiringFunnelWidget = {
      widgetId: hiringFunnelWidgetId,
      widgetConfig: "string",
      widgetPosition: {
        height: 0,
        width: 2,
        row: 1,
        column: 0
      }
    };
    
    const priorityActionsWidget = {
      widgetId: "predictive_analytics_recruiter_priority_actions",
      widgetConfig: "string",
      widgetPosition: {
        height: 0,
        width: 2,
        row: 1,
        column: 2
      }
    };
    
    // Insert at row 1, and shift widgets at row 1 and above down by 1
    const widgetsWithNewRow = renderableWidgets.map(widget => {
      if (widget.widgetPosition.row >= 1) {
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
    
    // Add the new widgets at row 1
    widgetsWithNewRow.push(hiringFunnelWidget, priorityActionsWidget);
    const widgetMap = getOrderedWidgets(widgetsWithNewRow);
    console.log("renderableWidgets" ,{widgetList ,renderableWidgets ,widgetsWithNewRow,widgetMap} )
    return widgetMap;
  }, [apiDashboards]);

  // Build configs map
  const configs = useMemo(() => {
    if (!widgets?.length) return {};
    const widgetsConfig = widgets
      ?.flatMap(row => row)
      ?.reduce((acc, widget) => ({ ...acc, [widget.widgetId]: widget.config }), {});
    return widgetsConfig;
  }, [widgets]);

  // Filter out priority actions widget from API call (it's not in apiDashboards, keeping it in frontend only)
  const widgetsForApi = useMemo(() => {
    const allWidgets = widgets?.flatMap(row => row) || [];
    return allWidgets.filter(widget => 
      !widget.widgetId?.includes('priority_actions')
    );
  }, [widgets]);

  // Fetch widget data from API (excluding priority actions)
  const apiResponse = useFetchPredictiveAnalyticsWidgetsData(buildPayload({
    filters: combinedFilters,
    widgets: widgetsForApi,
    enabled: !isLoading && !!selectedPersona,
  }));

  // Build loaders map (priority actions widget uses insights widget loading state)
  const loaders = useMemo(() => {
    if (!widgets?.length) return {};
    const allWidgets = widgets?.flatMap(row => row);
    
    // Find insights widget loading state
    const insightsWidgetId = allWidgets.find(w => w.widgetId?.includes('recruiter_insights'))?.widgetId;
    const insightsApiIndex = insightsWidgetId ? widgetsForApi.findIndex(w => w.widgetId === insightsWidgetId) : -1;
    const isInsightsLoading = insightsApiIndex >= 0 
      ? (apiResponse[insightsApiIndex]?.isLoading || apiResponse[insightsApiIndex]?.isIdle)
      : false;
    
    const widgetLoaders = allWidgets.reduce((acc, { widgetId }, index) => {
      // Priority actions widget uses insights widget loading state
      if (widgetId?.includes('priority_actions')) {
        return { ...acc, [widgetId]: !!isInsightsLoading };
      }
      
      // Find the corresponding index in widgetsForApi
      const apiIndex = widgetsForApi.findIndex(w => w.widgetId === widgetId);
      if (apiIndex >= 0) {
        const isWidgetLoading = apiResponse[apiIndex]?.isLoading || apiResponse[apiIndex]?.isIdle;
        return { ...acc, [widgetId]: !!isWidgetLoading };
      }
      return { ...acc, [widgetId]: false };
    }, {});
    return widgetLoaders;
  }, [apiResponse, widgets, widgetsForApi]);

  // Build widget data map (priority actions widget won't have data since it's not in API call)
  const widgetDataMap = useMemo(() => {
    if (!widgets?.length) return {};
    const allWidgets = widgets?.flatMap(row => row);
    const widgetData = allWidgets.reduce((acc, { widgetId }, index) => {
      // Skip priority actions widget - it doesn't have an API call, uses insights data instead
      if (widgetId?.includes('priority_actions')) {
        return { ...acc, [widgetId]: [] }; // Empty array, widget will use insightsData prop
      }
      
      // Find the corresponding index in widgetsForApi
      const apiIndex = widgetsForApi.findIndex(w => w.widgetId === widgetId);
      if (apiIndex >= 0) {
        const data = apiResponse[apiIndex]?.data;
        if (!data) return { ...acc, [widgetId]: [] };
        return { ...acc, [widgetId]: data?.data?.data || [] };
      }
      return { ...acc, [widgetId]: [] };
    }, {});
    return widgetData;
  }, [apiResponse, widgets, widgetsForApi]);

  // Extract insights data for PriorityActions widget
  const insightsData = useMemo(() => {
    const insightsWidgetId = widgets?.flatMap(row => row)
      .find(w => w.widgetId?.includes('recruiter_insights'))?.widgetId;
    
    if (insightsWidgetId) {
      return widgetDataMap[insightsWidgetId] || [];
    }
    return [];
  }, [widgetDataMap, widgets]);

  // Handle view details from PriorityActions - scroll to and expand insight in InsightsWidget
  const handleViewDetailsFromPriorityActions = (action) => {
    if (insightsWidgetRef.current && action?.originalTitle) {
      // Scroll to widget first
      insightsWidgetRef.current.scrollToWidget();
      insightsWidgetRef.current?.expandInsightByTitle(action.originalTitle);
    }
  };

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
      <RecruiterViewContainer>
        <div style={{ 
          display: 'flex', 
          alignItems: 'center', 
          justifyContent: 'center', 
          height: '100%',
          color: '#666'
        }}>
          Please select a recruiter from the dropdown
        </div>
      </RecruiterViewContainer>
    );
  }

  // Dynamically render widgets by row
  return (
    <RecruiterViewContainer>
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
            // Set fixed height of 700px for hiring funnel widget
            const isHiringFunnel = widget.widgetId?.includes('hiring_funnel');
            const fixedHeight = isHiringFunnel ? 700 : null;
            
            // Check if this is the Insights widget to pass ref
            const isInsightsWidget = widget.widgetId?.includes('recruiter_insights');
            // Check if this is PriorityActions widget to pass insights data
            const isPriorityActionsWidget = widget.widgetId?.includes('priority_actions');
            
            return (
              <WidgetWrapper 
                key={widget.widgetId} 
                flex={widgetWidth}
                fixedHeight={fixedHeight}
              >
                {widget.Component && (
                  <widget.Component
                    ref={isInsightsWidget ? insightsWidgetRef : undefined}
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
                    insightsData={isPriorityActionsWidget ? insightsData : undefined}
                    onViewDetails={isPriorityActionsWidget ? handleViewDetailsFromPriorityActions : undefined}
                    isLoading={isPriorityActionsWidget ? loaders[widget.widgetId] : undefined}
                  />
                )}
              </WidgetWrapper>
            );
          })}
        </Row>
      ))}
    </RecruiterViewContainer>
  );
};

export default RecruiterView;