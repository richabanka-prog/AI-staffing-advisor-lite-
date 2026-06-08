import { useState, useMemo, useEffect } from "react";
import { useShallow } from "zustand/react/shallow";
import { isAfter, isSameDay, startOfMonth, subMonths } from "date-fns";

import { OverviewContainer, ContentContainer } from "./styles";

import TALeadView from "./views/TALeadView";
import RecruiterView from "./views/RecruiterView";
import ManagerView from "./views/ManagerView";
import PALoadingSkeleton from "../../components/PALoadingSkeleton";

import { buildPayload, getLocalFilters, getOrderedWidgets } from "./helpers";
import { RECRUITER_CAPACITY_CONFIG_MAP } from "./apiBuilders/RecruiterCapacity";

import { useGlobalDataStore, useGlobalFiltersStore } from "../../../../stores/global";
import {
  GLOBAL_FILTER_KEYS,
  LOCAL_STORAGE_KEYS,
  PREDICTIVE_ANALYTICS_IDENTIFIERS,
} from "../../../../constants/AppConstants";
import { parseDateToCurrentTimezone } from "../../../../utils/dateHelpers";
import Mixpanel from "../../../../services/MixPanel";
import { getItemFromLocalStorage } from "../../../../helpers/localStorageHelpers";
import { useFetchWidgetsData, useFetchWidgetsForDashboard } from "../../../../api/common";
import { getDashboardIdForProduct } from "../../../../utils/helpers";

const Overview = ({
  onDetailedInsights,
  onFilterChange,
  selectedPersonaType,
  selectedPersona,
  recruiters = [],
}) => {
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

  // Initialize with defaults so filters work on first load and when navigating back
  const [localFilters, setLocalFilters] = useState(() => getLocalFilters());

  const {
    data: { data: { overview: widgetList = [] } = {} } = {},
    isPending: isWidgetsForDashboardLoading,
  } = useFetchWidgetsForDashboard({
    productId: PREDICTIVE_ANALYTICS_IDENTIFIERS.productKey,
    dashboardId: getDashboardIdForProduct({
      dashboards,
      filters: globalFilters,
      productId: PREDICTIVE_ANALYTICS_IDENTIFIERS.productKey,
    }),
  });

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

    // For TA Lead view, use current user's email from localStorage
    // For Recruiter/Manager views, use selectedPersona?.email
    const entityEmail =
      selectedPersona?.email || getItemFromLocalStorage(LOCAL_STORAGE_KEYS.EMAIL) || "";

    return {
      ...filters,
      useOldNewTable,
      weekStartDay: String(weekStart),
      entity: entityEmail,
      ...localFilters,
    };
  }, [globalFilters, localFilters, weekStart, selectedPersona]);

  // Include the dashboard widget-LIST fetch: without it the TA Lead branch of renderView()
  // falls through to `return null` while the list is in flight (widgets === []), producing a
  // blank body before the per-widget skeletons can lay out. Only the LIST call belongs here —
  // never the per-widget useFetchWidgetsData state, or the grid would never render.
  const isLoading = !products?.length || !hierarchy || isWidgetsForDashboardLoading;

  const widgets = useMemo(() => {
    if (!widgetList?.length) return [];
    // Check if Recruiter Capacity widget exists (with or without _pre_prod suffix)
    const hasRecruiterCapacity = widgetList.some((w) => w.widgetId?.includes("recruiter_capacity"));

    // Manually add Recruiter Capacity widget for TA Lead view if not present
    // TA Lead view is the default when selectedPersonaType is not 'recruiter' or 'manager'
    const isTALeadView = selectedPersonaType !== "recruiter" && selectedPersonaType !== "manager";
    // if (!hasRecruiterCapacity && isTALeadView) {
    //   const recruiterCapacityWidget = {
    //     widgetId: "predictive_analytics_region_recruiter_capacity",
    //     widgetPosition: {
    //       row: 0,
    //       column: 0,
    //       width: "1"
    //     },
    //     ...RECRUITER_CAPACITY_CONFIG_MAP
    //   }
    //   widgetList.push(recruiterCapacityWidget)
    // }

    // Defensive filter — `predictive_analytics_manager_overview` is a Manager-only widget;
    // even if BE accidentally ships it in `overview[]`, it shouldn't render in TA Lead.
    // Note: `predictive_analytics_orders_overview` is now rendered by TA Lead too (in the
    // V3 first-row carousel), so we no longer exclude it.
    const TA_LEAD_EXCLUDED_PREFIXES = ["predictive_analytics_manager_overview"];
    const filteredWidgetList = widgetList.filter(
      (w) =>
        !TA_LEAD_EXCLUDED_PREFIXES.some(
          (id) => w.widgetId === id || w.widgetId?.startsWith(id + "_")
        )
    );

    const widgetMap = getOrderedWidgets(filteredWidgetList);
    return widgetMap;
  }, [JSON.stringify(widgetList), selectedPersonaType]);

  const configs = useMemo(() => {
    if (!widgets?.length) return [];
    const widgetsConfig = widgets
      ?.flatMap((row) => row)
      ?.reduce((acc, widget) => ({ ...acc, [widget.widgetId]: widget.config }), {});

    return widgetsConfig;
  }, [widgets]);

  const apiResponse = useFetchWidgetsData(
    buildPayload({
      filters: combinedFilters,
      widgets: widgets?.flatMap((row) => row),
      enabled: !isLoading,
    })
  );

  const loaders = useMemo(() => {
    if (!widgets?.length) return {};
    const allWidgets = widgets?.flatMap((row) => row);
    const widgetLoaders = allWidgets.reduce((acc, { widgetId }, index) => {
      const isLoading = apiResponse[index]?.isPending || apiResponse[index]?.isIdle;
      return { ...acc, [widgetId]: !!isLoading };
    }, {});
    return widgetLoaders;
  }, [apiResponse, widgets]);

  const widgetDataMap = useMemo(() => {
    if (!widgets?.length) return [];
    const allWidgets = widgets?.flatMap((row) => row);
    const widgetData = allWidgets.reduce((acc, { widgetId }, index) => {
      const data = apiResponse[index]?.data;
      if (!data) return { ...acc, [widgetId]: [] };
      return { ...acc, [widgetId]: data?.data?.data || [] };
    }, {});
    return widgetData;
  }, [apiResponse, widgets]);

  // Cleared filters (value null/undefined/"") must be REMOVED from localFilters,
  // not stored as `field: null`. A lingering null gets spread into every Overview
  // widget payload via combinedFilters (e.g. selecting "All recruiters" in the
  // Hiring Funnel) and fragments the React Query cache. Deleting the key keeps
  // the filter out of the payload entirely.
  const applyFilterEntry = (lf, field, value) => {
    const base = lf || {};
    if (value === null || value === undefined || value === "") {
      if (!(field in base)) return base;
      const next = { ...base };
      delete next[field];
      return next;
    }
    return { ...base, [field]: value };
  };

  const handleFilterChange = (filters) => {
    if (Array.isArray(filters)) {
      setLocalFilters((lf) =>
        filters.reduce((acc, { field, value }) => applyFilterEntry(acc, field, value), lf || {})
      );
    } else {
      setLocalFilters((lf) => applyFilterEntry(lf, filters.field, filters.value));
    }
  };

  useEffect(() => {
    if (!!widgets?.length) {
      setLocalFilters((lf) => (!lf ? getLocalFilters() : lf));
    }
  }, [JSON.stringify(widgets)]);

  // Persona-change filter reset is handled by remounting this whole subtree via a `key` on
  // <Overview> in PredictiveAnalytics/index.jsx — a fresh mount gives default localFilters, so no
  // stale persona-scoped filter survives. (Replaces the former useResetFiltersOnPersonaChange hook.)

  useEffect(() => {
    Mixpanel.trackEvent("PA Overview Page Opened");
  }, []);

  const renderView = () => {
    // Skeleton grid while global data OR the dashboard widget-list is still loading. Mirrors the
    // persona's real layout and reuses the same WidgetLoader shimmer the widgets show during their
    // data fetch, so the transition list-loading -> per-widget-loading is a seamless continuation.
    if (isLoading) {
      return <PALoadingSkeleton variant={selectedPersonaType} />;
    }

    // Render based on selected persona type
    if (selectedPersonaType === "recruiter") {
      return (
        <RecruiterView selectedPersona={selectedPersona} onDetailedInsights={onDetailedInsights} />
      );
    }

    if (selectedPersonaType === "manager") {
      return (
        <ManagerView
          selectedPersona={selectedPersona}
          onDetailedInsights={onDetailedInsights}
          recruiters={recruiters}
        />
      );
    }

    // Default: TA Lead View
    if (!isLoading && !!widgets?.length) {
      // Filter out negative rows for rendering (those are data-only widgets)
      const renderableWidgets = widgets.filter((row) => row?.[0]?.widgetPosition?.row >= 0);
      return (
        <TALeadView
          widgets={renderableWidgets}
          loaders={loaders}
          widgetDataMap={widgetDataMap}
          configs={configs}
          combinedFilters={combinedFilters}
          handleFilterChange={handleFilterChange}
          onFilterChange={onFilterChange}
          onDetailedInsights={onDetailedInsights}
        />
      );
    }

    return null;
  };

  return (
    <OverviewContainer>
      <ContentContainer>{renderView()}</ContentContainer>
    </OverviewContainer>
  );
};

export default Overview;
