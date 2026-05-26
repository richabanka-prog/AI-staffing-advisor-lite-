import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import {
  getPredictiveAnalyticsClientSettings,
  getPredictiveAnalyticsInsightsAndRecommendations,
  getPredictiveAnalyticsSuggestions,
  updatePredictiveAnalyticsSettings,
  getPredictiveAnalyticsDateRange,
  getPredictiveAnalyticsSuggestionsV2,
  getWorkforcePlanningRecommendation,
} from "../apiHandlers/predictiveAnalytics";
import { getItemFromLocalStorage } from "../helpers/localStorageHelpers";
import { LOCAL_STORAGE_KEYS, GLOBAL_FILTER_KEYS } from "../constants/AppConstants";

export const useFetchInsightsAndRecommendations = (api) => {
  return useQuery({
    queryKey: [api?.queryKey],
    queryFn: () =>
      getPredictiveAnalyticsInsightsAndRecommendations(api?.payload, {
        format: "json",
      }),
    staleTime: Infinity,
    retry: 1,
    enabled:
      !!api?.payload &&
      !!api?.enabled &&
      !!getItemFromLocalStorage(LOCAL_STORAGE_KEYS.ACCESS_TOKEN),
  });
};

export const useFetchPredictiveAnalyticsSuggestions = (payload, params) => {
  return useQuery({
    queryKey: ["predictive-analytics-suggestions", { payload, params }],
    queryFn: () => getPredictiveAnalyticsSuggestions(payload, params),
    staleTime: Infinity,
    retry: 1,
    enabled: !!getItemFromLocalStorage(LOCAL_STORAGE_KEYS.ACCESS_TOKEN) && !!payload,
    keepPreviousData: true,
  });
};

export const useFetchPredictiveAnalyticsSuggestionsV2 = (payload, params) => {
  return useQuery({
    queryKey: ["predictive_analytics_filter_value_catalog", { payload, params }],
    queryFn: () => getPredictiveAnalyticsSuggestionsV2(payload, params),
    staleTime: Infinity,
    retry: 1,
    enabled: !!getItemFromLocalStorage(LOCAL_STORAGE_KEYS.ACCESS_TOKEN) && !!payload,
    keepPreviousData: true,
  });
};

export const useFetchPredictiveAnalyticsClientSettings = (params) => {
  return useQuery({
    queryKey: ["predictive-analytics-settings", { params }],
    queryFn: () => getPredictiveAnalyticsClientSettings(params),
    staleTime: Infinity,
    retry: 1,
    enabled:
      !!getItemFromLocalStorage(LOCAL_STORAGE_KEYS.ACCESS_TOKEN) &&
      !!params?.[GLOBAL_FILTER_KEYS.CLIENT_ID],
  });
};

export const useUpdatePredictiveAnalyticsSettings = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: updatePredictiveAnalyticsSettings,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["predictive-analytics-settings"] });
    },
  });
};

export const useFetchPredictiveAnalyticsDateRange = (payload) => {
  return useQuery({
    queryKey: ["predictive-analytics-date", { payload }],
    queryFn: () => getPredictiveAnalyticsDateRange(payload),
    staleTime: Infinity,
    retry: 1,
    enabled: !!getItemFromLocalStorage(LOCAL_STORAGE_KEYS.ACCESS_TOKEN) && !!payload,
  });
};

// Workforce Planning / Scenario Planning "what-if". The query key encodes the full
// body (clientId + target_drop + persona id) so the default scenario (target_drop: 0)
// and each Apply-change scenario get their own cache entry; changing target_drop
// triggers a fresh fetch.
export const useFetchWorkforcePlanningRecommendation = (payload, enabled = true) => {
  return useQuery({
    queryKey: ["predictive-analytics-workforce-planning", { payload }],
    queryFn: () => getWorkforcePlanningRecommendation(payload),
    staleTime: Infinity,
    retry: 1,
    enabled: !!getItemFromLocalStorage(LOCAL_STORAGE_KEYS.ACCESS_TOKEN) && !!payload && !!enabled,
    keepPreviousData: true,
  });
};
