import { useQueries, useQuery } from "react-query"
import { getPredictiveAnalyticsInsightsAndRecommendations, getPredictiveAnalyticsSuggestions, getWidgetData } from "../services/apis"
import { getItemFromLocalStorage } from "../helpers/commonHelper"
import { ACCESS_TOKEN_LS_KEY, PREDICTIVE_ANALYTICS_IDENTIFIERS } from "../constants/AppConstants"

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
    enabled: !!api.payload && !!api.queryKey && !!api.enabled && !!getItemFromLocalStorage(ACCESS_TOKEN_LS_KEY)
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
      enabled: !!api?.payload && !!api?.apiIdentifier && !!api?.enabled && !!getItemFromLocalStorage(ACCESS_TOKEN_LS_KEY)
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
      enabled: !!api?.payload && !!api?.enabled && !!getItemFromLocalStorage(ACCESS_TOKEN_LS_KEY)
    }
  )
};

export const useFetchPredictiveAnalyticsSuggestions = (payload) => {
  return useQuery(
    ["predictive-analytics-suggestions", { payload }],
    () => getPredictiveAnalyticsSuggestions(payload),
    {
      staleTime: Infinity,
      retry: 1,
      enabled: !!getItemFromLocalStorage(ACCESS_TOKEN_LS_KEY) && !!payload,
    }
  );
};
