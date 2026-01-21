import { useState, useMemo, useEffect } from "react";
import { useShallow } from "zustand/react/shallow";
import {
  isAfter,
  isSameDay,
  startOfMonth,
  subMonths
} from "date-fns";

import {
  OverviewContainer,
  Row,
  FirstRow,
  Col0,
  Col1,
  ContentContainer,
  EmptyContainer,
} from "./styles";

import WidgetLoader from "../../../../components/common/WidgetLoader";
import WidgetSkeleton from "../../../../components/common/WidgetSkeleton";
import Loader from "../../../../components/common/Loader";
import TALeadView from "./views/TALeadView";
import RecruiterView from "./views/RecruiterView";
import ManagerView from "./views/ManagerView";

import {
  buildPayload,
  getLocalFilters,
  getOrderedWidgets,
} from "./helpers";
import { RECRUITER_CAPACITY_CONFIG_MAP } from "./apiBuilders/RecruiterCapacity";

import { useGlobalDataStore, useGlobalFiltersStore } from "../../../../stores/global";
import { GLOBAL_FILTER_KEYS, LOCAL_STORAGE_KEYS } from "../../../../constants/AppConstants";
import { parseDateToCurrentTimezone } from "../../../../utils/dateHelpers";
import { useFetchPredictiveAnalyticsWidgetsData } from "../../../../api/predictiveAnalytics";
import Mixpanel from "../../../../services/MixPanel";
import { getItemFromLocalStorage } from "../../../../helpers/localStorageHelpers";

const Overview = ({
  onDetailedInsights,
  onFilterChange,
  selectedPersonaType,
  selectedPersona
}) => {
  const {
    hierarchy,
    products,
    metadata,
    weekStart,
  } = useGlobalDataStore(
    useShallow((state) => ({
      hierarchy: state.hierarchy,
      products: state.products,
      metadata: state.metadata,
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

  // Initialize with defaults so filters work on first load and when navigating back
  const [localFilters, setLocalFilters] = useState(() => getLocalFilters())

  const combinedFilters = useMemo(() => {
    let useOldNewTable = "OLD"
    const date = globalFilters[GLOBAL_FILTER_KEYS.DATE]
    const startDate = parseDateToCurrentTimezone(date?.split(" ")?.[0] || "")
    if (!!startDate) {
      const threeMonthsAgo = startOfMonth(subMonths(new Date(), 3))
      if (isSameDay(startDate, threeMonthsAgo) || isAfter(startDate, threeMonthsAgo)) {
        useOldNewTable = "NEW"
      }
    }
    const {
      [GLOBAL_FILTER_KEYS.DATE]: dateGlobal,
      [GLOBAL_FILTER_KEYS.DATE_PROJECTED_SPEND]: dateProjectedSpendGlobal,
      ...filters
    } = globalFilters

    // For TA Lead view, use current user's email from localStorage
    // For Recruiter/Manager views, use selectedPersona?.email
    const entityEmail = selectedPersona?.email || getItemFromLocalStorage(LOCAL_STORAGE_KEYS.EMAIL) || "";

    return {
      ...filters,
      useOldNewTable,
      weekStartDay: String(weekStart),
      entity: entityEmail,
      ...localFilters,
    };
  }, [
    globalFilters,
    localFilters,
    weekStart,
    selectedPersona,
  ]);

  const isLoading = !products?.length || !hierarchy;

  const widgets = useMemo(() => {
    const widgetList = [...(apiDashboards?.predictiveAnalytics?.overview || [])]
    // Check if Recruiter Capacity widget exists (with or without _pre_prod suffix)
    const hasRecruiterCapacity = widgetList.some(w =>
      w.widgetId?.includes('recruiter_capacity')
    )

    // Manually add Recruiter Capacity widget for TA Lead view if not present
    // TA Lead view is the default when selectedPersonaType is not 'recruiter' or 'manager'
    const isTALeadView = selectedPersonaType !== 'recruiter' && selectedPersonaType !== 'manager'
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

    const widgetMap = getOrderedWidgets(widgetList)
    return widgetMap
  }, [apiDashboards, selectedPersonaType])

  const configs = useMemo(() => {
    if (!widgets?.length) return []
    const widgetsConfig = widgets
      ?.flatMap(row => row)
      ?.reduce((acc, widget) => ({ ...acc, [widget.widgetId]: widget.config }), {})

    return widgetsConfig
  }, [widgets])

  const apiResponse = useFetchPredictiveAnalyticsWidgetsData(buildPayload({
    filters: combinedFilters,
    widgets: widgets?.flatMap(row => row),
    enabled: !isLoading,
  }));

  const loaders = useMemo(() => {
    if (!widgets?.length) return {}
    const allWidgets = widgets?.flatMap(row => row)
    const widgetLoaders = allWidgets
      .reduce((acc, { widgetId }, index) => {
        const isLoading = apiResponse[index]?.isLoading || apiResponse[index]?.isIdle
        return { ...acc, [widgetId]: !!isLoading }
      }, {})
    return widgetLoaders
  }, [apiResponse, widgets])

  const widgetDataMap = useMemo(() => {
    if (!widgets?.length) return []
    const allWidgets = widgets?.flatMap(row => row)
    const widgetData = allWidgets
      .reduce((acc, { widgetId }, index) => {
        const data = apiResponse[index]?.data
        if (!data) return { ...acc, [widgetId]: [] }
        return { ...acc, [widgetId]: data?.data?.data || [] }
      }, {})
    return widgetData
  }, [apiResponse, widgets])

  const handleFilterChange = (filters) => {
    if (Array.isArray(filters)) {
      const final = filters.reduce((acc, { field, value }) => ({ ...acc, [field]: value }), {})
      setLocalFilters(lf => ({ ...lf, ...final }))
    } else {
      setLocalFilters(lf => ({
        ...lf,
        [filters.field]: filters.value
      }))
    }
  }

  useEffect(() => {
    if (!!metadata?.apiDashboards?.predictiveAnalytics?.main?.length) {
      setLocalFilters(lf => !lf ? getLocalFilters(metadata?.apiDashboards) : lf)
    }
  }, [metadata?.apiDashboards])

  useEffect(() => {
    Mixpanel.trackEvent("PA Overview Page Opened");
  }, []);

  const Load = (flex = "1", key, styles = {}) => (
    <LoadingContainer style={{ flex, ...styles }} key={key}>
      <WidgetLoader />
    </LoadingContainer>
  )

  const renderView = () => {
    // Show loader while data is loading
    if (isLoading) {
      return (
        <EmptyContainer>
          <Loader size="medium" />
        </EmptyContainer>
      );
    }

    // Render based on selected persona type
    if (selectedPersonaType === 'recruiter') {
      return <RecruiterView selectedPersona={selectedPersona} />;
    }

    if (selectedPersonaType === 'manager') {
      return <ManagerView selectedPersona={selectedPersona} />;
    }

    // Default: TA Lead View
    if (!isLoading && !!widgets?.length) {
      return (
        <TALeadView
          widgets={widgets}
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
      <ContentContainer>
        {renderView()}
      </ContentContainer>
    </OverviewContainer>
  );
}

export default Overview;