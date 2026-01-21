import { useQueries, useQuery, useMutation, useQueryClient } from "react-query"
import {
  getPredictiveAnalyticsClientSettings,
  getPredictiveAnalyticsInsightsAndRecommendations,
  getPredictiveAnalyticsSuggestions,
  updatePredictiveAnalyticsSettings,
  getPredictiveAnalyticsDateRange,
  getPredictiveAnalyticsSuggestionsV2
} from "../apiHandlers/predictiveAnalytics"
import { getItemFromLocalStorage } from "../helpers/localStorageHelpers"
import { LOCAL_STORAGE_KEYS, GLOBAL_FILTER_KEYS, PREDICTIVE_ANALYTICS_IDENTIFIERS } from "../constants/AppConstants"

export const useFetchPredictiveAnalyticsWidgetsData = (apis) => {
  return useQueries(apis?.map(api => ({
    queryKey: api?.queryKey,
    queryFn: () => getWidgetData({
      productId: PREDICTIVE_ANALYTICS_IDENTIFIERS.apiIdentifierKey,
      payload: api?.payload,
      apiIdentifier: api?.apiIdentifier,
      params: {
        format: "json"
      }
    }),
    staleTime: Infinity,
    retry: 1,
    enabled: !!api.payload && !!api.queryKey && !!api.enabled && !!getItemFromLocalStorage(LOCAL_STORAGE_KEYS.ACCESS_TOKEN)
  })))
}

export const useFetchPredictiveAnalyticsWidgetData = (api) => {
  return useQuery(
    api?.queryKey,
    () => getWidgetData({
      productId: PREDICTIVE_ANALYTICS_IDENTIFIERS.apiIdentifierKey,
      payload: api?.payload,
      apiIdentifier: api?.apiIdentifier,
      params: {
        format: "json"
      },
      suffix: api?.suffix
    }),
    {
      staleTime: Infinity,
      retry: 1,
      enabled: !!api?.payload && !!api?.apiIdentifier && !!api?.enabled && !!getItemFromLocalStorage(LOCAL_STORAGE_KEYS.ACCESS_TOKEN)
    }
  )
};

export const useFetchInsightsAndRecommendations = (api) => {
  return useQuery(
    api?.queryKey,
    () => getPredictiveAnalyticsInsightsAndRecommendations(api?.payload, {
      format: "json"
    }),
    {
      staleTime: Infinity,
      retry: 1,
      enabled: !!api?.payload && !!api?.enabled && !!getItemFromLocalStorage(LOCAL_STORAGE_KEYS.ACCESS_TOKEN)
    }
  )
};

export const useFetchPredictiveAnalyticsSuggestions = (payload, params) => {
  return useQuery(
    ["predictive-analytics-suggestions", { payload, params }],
    () => getPredictiveAnalyticsSuggestions(payload, params),
    {
      staleTime: Infinity,
      retry: 1,
      enabled: !!getItemFromLocalStorage(LOCAL_STORAGE_KEYS.ACCESS_TOKEN) && !!payload,
      keepPreviousData: true
    }
  );
};

export const useFetchPredictiveAnalyticsSuggestionsV2 = (payload, params) => {
  return useQuery(
    ["predictive_analytics_filter_value_catalog", { payload, params }],
    () => getPredictiveAnalyticsSuggestionsV2(payload, params),
    {
      staleTime: Infinity,
      retry: 1,
      enabled: !!getItemFromLocalStorage(ACCESS_TOKEN_LS_KEY) && !!payload,
      keepPreviousData: true
    }
  );
};

export const useFetchPredictiveAnalyticsClientSettings = (params) => {
  return useQuery(
    ["predictive-analytics-settings", { params }],
    () => getPredictiveAnalyticsClientSettings(params),
    {
      staleTime: Infinity,
      retry: 1,
      enabled: !!getItemFromLocalStorage(LOCAL_STORAGE_KEYS.ACCESS_TOKEN) && !!params?.[GLOBAL_FILTER_KEYS.CLIENT_ID],
    }
  );
};

export const useUpdatePredictiveAnalyticsSettings = () => {
  const queryClient = useQueryClient();

  return useMutation(
    updatePredictiveAnalyticsSettings,
    {
      onSuccess: () => {
        queryClient.invalidateQueries('predictive-analytics-settings');
      },
    },
  );
};

export const useFetchPredictiveAnalyticsDateRange = (payload) => {
  return useQuery(
    ["predictive-analytics-date", { payload }],
    () => getPredictiveAnalyticsDateRange(payload),
    {
      staleTime: Infinity,
      retry: 1,
      enabled: !!getItemFromLocalStorage(LOCAL_STORAGE_KEYS.ACCESS_TOKEN) && !!payload,
    }
  );
};