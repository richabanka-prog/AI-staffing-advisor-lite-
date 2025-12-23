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
import { LOOKER_FILTER_KEYS } from "../../../../../../constants/AppConstants";
import { parseDateToCurrentTimezone } from "../../../../../../utils/dateHelpers";
import { useFetchPredictiveAnalyticsWidgetsData } from "../../../../../../api/predictiveAnalytics";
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
      recruiterId: "LTAYLOR", // selectedPersona?.email || selectedPersona?.id || "",
      entity: selectedPersona?.email || "",
      ...localFilters,
    };
  }, [globalFilters, localFilters, weekStart, selectedPersona]);

  const isLoading = !products?.length || !hierarchy;

  // Get widgets dynamically from apiDashboards
  const widgets = useMemo(() => {
    const widgetList = apiDashboards?.predictiveAnalytics?.recruiterDashboard || [];
    // Filter out data-only widgets (row < 0) before ordering
    const renderableWidgets = widgetList.filter(
      widget => widget.widgetPosition?.row >= 0
    );
    const widgetMap = getOrderedWidgets(renderableWidgets);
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

  // Fetch widget data from API
  const apiResponse = useFetchPredictiveAnalyticsWidgetsData(buildPayload({
    filters: combinedFilters,
    widgets: widgets?.flatMap(row => row),
    enabled: !isLoading && !!selectedPersona,
  }));

  // Build loaders map
  const loaders = useMemo(() => {
    if (!widgets?.length) return {};
    const allWidgets = widgets?.flatMap(row => row);
    const widgetLoaders = allWidgets.reduce((acc, { widgetId }, index) => {
      const isWidgetLoading = apiResponse[index]?.isLoading || apiResponse[index]?.isIdle;
      return { ...acc, [widgetId]: !!isWidgetLoading };
    }, {});
    return widgetLoaders;
  }, [apiResponse, widgets]);

  // Build widget data map
  const widgetDataMap = useMemo(() => {
    if (!widgets?.length) return {};
    const allWidgets = widgets?.flatMap(row => row);
    const widgetData = allWidgets.reduce((acc, { widgetId }, index) => {
      const data = apiResponse[index]?.data;
      if (!data) return { ...acc, [widgetId]: [] };
      return { ...acc, [widgetId]: data?.data?.data || [] };
    }, {});
    return widgetData;
  }, [apiResponse, widgets]);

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
            return (
              <WidgetWrapper key={widget.widgetId} flex={widgetWidth}>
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
                    selectedPersona={selectedPersona}
                    onFilterChange={handleFilterChange}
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