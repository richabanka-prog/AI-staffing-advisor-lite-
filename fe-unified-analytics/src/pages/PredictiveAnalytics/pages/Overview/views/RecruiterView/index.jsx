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
import { RECRUITER_QUICK_INSIGHTS_CONFIG_MAP } from "../../apiBuilders/RecruiterBuilder/RecruiterQuickInsights";
import { getDashboardIdForProduct } from "../../../../../../utils/helpers";

import RecruiterV3FirstRow from "./components/v3/V3FirstRow";

// V3 widget identifiers consumed by the RecruiterV3FirstRow carousel.
const V3_FIRST_ROW_IDS = [
  "predictive_analytics_orders_overview",
  "predictive_analytics_time_n_probability_trend",
  "predictive_analytics_recruiter_overview",
];

// Bottom-row standalone widget (revamped from the old Recruiter Orders Overview).
const PRIMARY_OVERVIEW_ID = "predictive_analytics_recruiter_primary_overview";

// Old widgets the v3 layout replaces — must be excluded from the regular grid.
const REPLACED_LEGACY_WIDGET_IDS = [
  "predictive_analytics_recruiter_orders_overview",
  "predictive_analytics_recruiter_performance_overview",
];

// Widgets owned by v3 (rendered explicitly, not via the grid map).
const V3_OWNED_IDS = [...V3_FIRST_ROW_IDS, PRIMARY_OVERVIEW_ID];

const matchesId = (widgetId, baseId) => {
  if (!widgetId) return false;
  return widgetId === baseId || widgetId.startsWith(baseId + "_");
};

// Disambiguate when multiple base IDs share a stem (e.g. `_recruiter_overview` is a prefix of
// `_recruiter_orders_overview`). Match the longest base ID first.
const PRIORITIZED_BASE_IDS = [...V3_OWNED_IDS, ...REPLACED_LEGACY_WIDGET_IDS].sort(
  (a, b) => b.length - a.length
);

const widgetIdToBase = (widgetId) =>
  PRIORITIZED_BASE_IDS.find((baseId) => matchesId(widgetId, baseId));

const isV3OwnedWidget = (widgetId) => V3_OWNED_IDS.includes(widgetIdToBase(widgetId));
const isReplacedLegacyWidget = (widgetId) =>
  REPLACED_LEGACY_WIDGET_IDS.includes(widgetIdToBase(widgetId));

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

const RecruiterView = ({ selectedPersona, onDetailedInsights }) => {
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

  // A persona change (incl. Recruiter 1 -> Recruiter 2) remounts this view via the `key` on
  // <Overview> (PredictiveAnalytics/index.jsx), so localFilters restarts at null and no stale
  // widget-level dropdown selection can ride into the new recruiter's payload. No reset hook needed.

  const {
    data: { data: { recruiterDashboard = [] } = {} } = {},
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
        [GLOBAL_FILTER_KEYS.RECRUITER]: filteredFilters?.[GLOBAL_FILTER_KEYS.ENTITY],
      },
    };
  };

  // Fetch suggestions for dropdown options
  const { data: { data: suggestions = {} } = {} } = useFetchPredictiveAnalyticsSuggestionsV2(
    buildSuggestionsPayload({ filters: combinedFilters }),
    {
      widgetId: recruiterDashboard?.find((widget) =>
        widget.widgetId?.startsWith("predictive_analytics_filter_value_catalog")
      )?.widgetId,
    }
  );
  // V3 widgets owned by RecruiterV3FirstRow + the standalone Primary Overview row —
  // pulled out of the main grid so they don't double-render. They still need to be in
  // widgetsForApi (below) so React Query fetches their data.
  const v3RowWidgets = useMemo(() => {
    const widgetList = recruiterDashboard || [];
    return V3_FIRST_ROW_IDS.map((baseId) => {
      const existing = widgetList.find((w) => matchesId(w.widgetId, baseId));
      if (!existing) return null;
      const config = WIDGETS_CONFIG_MAP[baseId];
      if (!config) return null;
      return { ...existing, ...config, widgetId: existing.widgetId };
    }).filter(Boolean);
  }, [recruiterDashboard]);

  const primaryOverviewWidget = useMemo(() => {
    const widgetList = recruiterDashboard || [];
    const existing = widgetList.find((w) => matchesId(w.widgetId, PRIMARY_OVERVIEW_ID));
    if (!existing) return null;
    const config = WIDGETS_CONFIG_MAP[PRIMARY_OVERVIEW_ID];
    if (!config) return null;
    return { ...existing, ...config, widgetId: existing.widgetId };
  }, [recruiterDashboard]);

  // Get widgets dynamically from apiDashboards
  const widgets = useMemo(() => {
    const widgetList = recruiterDashboard || [];
    // Filter out data-only widgets (row < 0), v3-owned widgets (rendered explicitly above),
    // and legacy widgets that v3 replaces (Recruiter Orders Overview / Performance Overview).
    const renderableWidgets = widgetList.filter(
      (widget) =>
        widget.widgetPosition?.row >= 0 &&
        !isV3OwnedWidget(widget.widgetId) &&
        !isReplacedLegacyWidget(widget.widgetId) &&
        !(
          widget.widgetId?.startsWith("predictive_analytics_recruiter_hiring_funnel") &&
          widget.widgetPosition?.row === 3
        ) &&
        !widget.widgetId?.startsWith("predictive_analytics_recruiter_order_details") &&
        !widget.widgetId?.startsWith("predictive_analytics_recruiter_priority_actions")
    );

    // Find quick insights widget to reposition to row 1 (below overview)
    const quickInsightsWidget = renderableWidgets.find((w) =>
      w.widgetId?.includes("quick_insights")
    );
    const shiftAmount = quickInsightsWidget ? 2 : 1;
    const allOrdersRow = quickInsightsWidget ? 2 : 1;
    const hiringFunnelRow = allOrdersRow + 1;

    const hiringFunnelWidgetId = widgetList?.find((w) =>
      w.widgetId?.startsWith("predictive_analytics_recruiter_hiring_funnel")
    )?.widgetId;
    const allOrdersWidgetId =
      widgetList?.find((w) =>
        w.widgetId?.startsWith("predictive_analytics_recruiter_order_details")
      )?.widgetId || "predictive_analytics_recruiter_order_details_pre_prod";
    const priorityActionsWidgetId =
      widgetList?.find((w) =>
        w.widgetId?.startsWith("predictive_analytics_recruiter_priority_actions")
      )?.widgetId || "predictive_analytics_recruiter_priority_actions_pre_prod";

    const allOrdersWidget = {
      widgetId: allOrdersWidgetId,
      widgetConfig: "string",
      widgetPosition: {
        height: 0,
        width: 4,
        row: allOrdersRow,
        column: 0,
      },
    };

    const priorityActionsWidget = {
      widgetId: priorityActionsWidgetId,
      widgetConfig: "string",
      widgetPosition: {
        height: 0,
        width: 0,
        row: allOrdersRow,
        column: 1,
      },
    };

    const hiringFunnelWidget = {
      widgetId: hiringFunnelWidgetId,
      widgetConfig: "string",
      widgetPosition: {
        height: 0,
        width: 2,
        row: hiringFunnelRow,
        column: 0,
      },
    };

    const allOrdersShift = shiftAmount + 1;
    const widgetsWithNewRow = renderableWidgets.map((widget) => {
      if (quickInsightsWidget && widget.widgetId === quickInsightsWidget.widgetId) {
        return {
          ...widget,
          widgetPosition: {
            ...widget.widgetPosition,
            row: 1,
            column: 0,
          },
        };
      }
      if (widget.widgetPosition.row >= 1) {
        return {
          ...widget,
          widgetPosition: {
            ...widget.widgetPosition,
            row: widget.widgetPosition.row + allOrdersShift,
          },
        };
      }
      return widget;
    });

    // Add the new widgets: All Orders + Priority Actions first, then Hiring Funnel last
    widgetsWithNewRow.push(allOrdersWidget, priorityActionsWidget, hiringFunnelWidget);
    const widgetMap = getOrderedWidgets(widgetsWithNewRow);
    console.log("renderableWidgets", {
      widgetList,
      renderableWidgets,
      widgetsWithNewRow,
      widgetMap,
    });
    return widgetMap.map((row) =>
      row.map((widget) =>
        widget.widgetId?.includes("quick_insights")
          ? { ...widget, ...RECRUITER_QUICK_INSIGHTS_CONFIG_MAP }
          : widget
      )
    );
  }, [recruiterDashboard]);

  // Build configs map
  const configs = useMemo(() => {
    if (!widgets?.length) return {};
    const widgetsConfig = widgets
      ?.flatMap((row) => row)
      ?.reduce((acc, widget) => ({ ...acc, [widget.widgetId]: widget.config }), {});
    return widgetsConfig;
  }, [widgets]);

  const allWidgetsFlat = useMemo(() => {
    const grid = widgets?.flatMap((row) => row) || [];
    // Append v3 widgets + primary overview so React Query fetches their data.
    const extras = [...v3RowWidgets, primaryOverviewWidget].filter(Boolean);
    extras.forEach((w) => {
      if (!grid.find((existing) => existing.widgetId === w.widgetId)) {
        grid.push(w);
      }
    });
    return grid;
  }, [widgets, v3RowWidgets, primaryOverviewWidget]);

  const apiResponse = useFetchWidgetsData(
    buildPayload({
      filters: combinedFilters,
      widgets: allWidgetsFlat,
      enabled: !isLoading && !!selectedPersona,
    })
  );

  const loaders = useMemo(() => {
    if (!widgets?.length) return {};
    const widgetLoaders = allWidgetsFlat.reduce((acc, { widgetId }, apiIndex) => {
      const isWidgetLoading = apiResponse[apiIndex]?.isLoading || apiResponse[apiIndex]?.isIdle;
      return { ...acc, [widgetId]: !!isWidgetLoading };
    }, {});
    return widgetLoaders;
  }, [apiResponse, widgets, allWidgetsFlat]);

  const widgetDataMap = useMemo(() => {
    if (!widgets?.length) return {};
    const widgetData = allWidgetsFlat.reduce((acc, { widgetId }, apiIndex) => {
      const data = apiResponse[apiIndex]?.data;
      if (!data) return { ...acc, [widgetId]: [] };
      return { ...acc, [widgetId]: data?.data?.data || [] };
    }, {});
    return widgetData;
  }, [apiResponse, widgets, allWidgetsFlat]);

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
      <RecruiterViewContainer>
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            height: "100%",
            color: "#666",
          }}
        >
          Please select a recruiter from the dropdown
        </div>
      </RecruiterViewContainer>
    );
  }

  // Dynamically render widgets by row
  return (
    <RecruiterViewContainer>
      <RecruiterV3FirstRow
        widgetDataMap={widgetDataMap}
        loaders={loaders}
        filters={combinedFilters}
        onFilterChange={handleFilterChange}
      />
      {primaryOverviewWidget && !loaders[primaryOverviewWidget.widgetId] && (
        <Row>
          <primaryOverviewWidget.Component
            data={widgetDataMap[primaryOverviewWidget.widgetId]}
            config={configs[primaryOverviewWidget.widgetId]}
          />
        </Row>
      )}
      {widgets.map((row, rowIndex) => {
        const renderableRow = row.filter((w) => w.Component);
        if (!renderableRow.length) return null;
        return (
          <Row key={`row-${rowIndex}`}>
            {renderableRow.map((widget) => {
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
              const isQuickInsights = widget.widgetId?.includes("quick_insights");
              const fixedHeight = null;

              const isAllOrdersWidget = widget.widgetId?.startsWith(
                "predictive_analytics_recruiter_order_details"
              );
              const priorityActionsId = allWidgetsFlat.find((w) =>
                w.widgetId?.startsWith("predictive_analytics_recruiter_priority_actions")
              )?.widgetId;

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
                      onDetailedInsights={onDetailedInsights}
                      suggestions={suggestions?.data?.[0]}
                      {...(isAllOrdersWidget && priorityActionsId
                        ? { priorityActionsData: widgetDataMap[priorityActionsId] }
                        : {})}
                    />
                  )}
                </WidgetWrapper>
              );
            })}
          </Row>
        );
      })}
    </RecruiterViewContainer>
  );
};

export default RecruiterView;
