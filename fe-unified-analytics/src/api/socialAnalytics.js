import { useQueries, useQuery } from "react-query"
import { getSocialAnalyticsCampaigns, getSocialAnalyticsSuggestions, getWidgetData } from "../services/apis"
import { getItemFromLocalStorage } from "../helpers/commonHelper"
import { ACCESS_TOKEN_LS_KEY } from "../constants/AppConstants"

export const useFetchSocialAnalyticsWidgetsData = (apis) => {
  return useQueries(apis.map(api => ({
    queryKey: api.queryKey,
    queryFn: () => getWidgetData({
      productId: 'social-analytics',
      payload: api.payload,
      apiIdentifier: api.apiIdentifier,
      params: {
        format: "json"
      }
    }),
    staleTime: Infinity,
    retry: 1,
    enabled: !!api.payload && !!api.queryKey && !!api.enabled && !!getItemFromLocalStorage(ACCESS_TOKEN_LS_KEY)
  })))
}

export const useFetchCampaigns = (clientId) => {
  return useQuery(
    ["campaign-mapping", { clientId }],
    () => getSocialAnalyticsCampaigns(clientId),
    {
      staleTime: Infinity,
      retry: 1,
      enabled: !!getItemFromLocalStorage(ACCESS_TOKEN_LS_KEY) && !!clientId,
    }
  );
};

export const useFetchSuggestions = ({ accountId, subaccountId, clientId }) => {
  return useQuery(
    ["suggestions", { accountId, subaccountId, clientId }],
    () => getSocialAnalyticsSuggestions({ accountId, subaccountId, clientId }),
    {
      staleTime: Infinity,
      retry: 1,
      enabled: !!getItemFromLocalStorage(ACCESS_TOKEN_LS_KEY) && !!clientId && !!accountId && !!subaccountId,
    }
  );
};
