import { createContext, useContext, useMemo, useState, useCallback, useEffect } from "react";
import { useShallow } from "zustand/react/shallow";
import { useFetchPredictiveAnalyticsSuggestions } from "../../../api/predictiveAnalytics";
import { useGlobalFiltersStore, useGlobalDataStore } from "../../../stores/global";
import { buildSuggestionsPayload, getAdvancedFilterOptions, getAdvancedFilterSections, getLocalFilters } from "../pages/Analytics/helpers";
import { LOOKER_FILTER_KEYS } from "../../../constants/AppConstants";
import { parseDateToCurrentTimezone } from "../../../utils/dateHelpers";
import { isAfter, isSameDay, startOfMonth, subMonths } from "date-fns";

const PredictiveAnalyticsContext = createContext();

export const usePredictiveAnalyticsContext = () => {
  const context = useContext(PredictiveAnalyticsContext);
  if (!context) {
    throw new Error("usePredictiveAnalyticsContext must be used within a PredictiveAnalyticsProvider");
  }
  return context;
};

export const PredictiveAnalyticsProvider = ({ children }) => {
  const {
    globalFilters,
  } = useGlobalFiltersStore(
    useShallow((state) => ({
      globalFilters: state.globalFilters,
    }))
  );

  const {
    weekStart,
    apiDashboards,
  } = useGlobalDataStore(
    useShallow((state) => ({
      weekStart: state.weekStart,
      apiDashboards: state.apiDashboards,
    }))
  );

  // Filter state management
  const [localFilters, setLocalFilters] = useState(null);
  const [advancedFilters, setAdvancedFilters] = useState([]);

  const {
    data: { data: suggestions = [] } = {},
    isLoading: isSuggestionsLoading
  } = useFetchPredictiveAnalyticsSuggestions(buildSuggestionsPayload({ filters: globalFilters }));

  const advancedFilterOptions = useMemo(() => {
    return getAdvancedFilterOptions(suggestions);
  }, [JSON.stringify(suggestions)]);

  const advancedFilterSections = useMemo(() => {
    return getAdvancedFilterSections(suggestions);
  }, [JSON.stringify(suggestions)]);

  const combinedFilters = useMemo(() => {
    if (!localFilters) return null
    let useOldNewTable = "OLD"
    const date = globalFilters[LOOKER_FILTER_KEYS.DATE]
    const startDate = parseDateToCurrentTimezone(date?.split(" ")?.[0] || "")
    if (!!startDate) {
      const threeMonthsAgo = startOfMonth(subMonths(new Date(), 3))
      if (isSameDay(startDate, threeMonthsAgo) || isAfter(startDate, threeMonthsAgo)) {
        useOldNewTable = "NEW"
      }
    }
    const { [LOOKER_FILTER_KEYS.DATE]: dateGlobal, ...rest } = globalFilters

    const combined = advancedFilters
      ?.reduce(
        (acc, item) => ({
          ...acc,
          [item.field]: item.value,
        }),
        {}
      );

    return {
      ...rest,
      // date: "last 6 months",
      useOldNewTable,
      weekStartDay: String(weekStart),
      ...localFilters,
      ...combined,
    };
  }, [
    globalFilters,
    localFilters,
    weekStart,
    advancedFilters,
    advancedFilterOptions,
  ]);

  // Filter update handlers
  const updateLocalFilters = useCallback((filters) => {
    if (Array.isArray(filters)) {
      const final = filters.reduce((acc, { field, value }) => ({ ...acc, [field]: value }), {});
      setLocalFilters(lf => ({ ...lf, ...final }));
    } else {
      setLocalFilters(lf => ({
        ...lf,
        [filters.field]: filters.value
      }));
    }
  }, []);

  const updateAdvancedFilters = useCallback((filters) => {
    setAdvancedFilters(filters);
  }, []);

  const resetFilters = useCallback(() => {
    setLocalFilters(null);
    setAdvancedFilters([]);
  }, []);

  // Initialize local filters when apiDashboards are available
  useEffect(() => {
    if (!!apiDashboards?.predictiveAnalytics?.main?.length) {
      setLocalFilters(lf => !lf ? getLocalFilters(apiDashboards) : lf);
    }
  }, [apiDashboards]);

  const value = {
    suggestions,
    isSuggestionsLoading,
    advancedFilterOptions,
    advancedFilterSections,
    localFilters,
    advancedFilters,
    combinedFilters,
    updateLocalFilters,
    updateAdvancedFilters,
    resetFilters,
  };

  return (
    <PredictiveAnalyticsContext.Provider value={value}>
      {children}
    </PredictiveAnalyticsContext.Provider>
  );
};
