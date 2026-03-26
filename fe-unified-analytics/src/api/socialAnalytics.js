import { useQuery } from "@tanstack/react-query";
import {
  getSocialAnalyticsCampaigns,
  getSocialAnalyticsSuggestions,
} from "../apiHandlers/socialAnalytics";
import { getWidgetData } from "../apiHandlers/common";
import { getItemFromLocalStorage } from "../helpers/localStorageHelpers";
import { LOCAL_STORAGE_KEYS, SOCIAL_ANALYTICS_IDENTIFIERS } from "../constants/AppConstants";

export const useFetchSocialAnalyticsWidgetData = (api) => {
  return useQuery({
    queryKey: api?.queryKey,
    queryFn: () =>
      getWidgetData({
        productId: SOCIAL_ANALYTICS_IDENTIFIERS.apiIdentifierKey,
        payload: api?.payload,
        apiIdentifier: api?.apiIdentifier,
        params: {
          format: "json",
        },
        suffix: api?.suffix,
      }),
    staleTime: Infinity,
    retry: 1,
    enabled: !!api?.payload && !!api?.apiIdentifier && !!api?.enabled,
  });
};

export const useFetchCampaigns = (clientId, enabled = true) => {
  return useQuery({
    queryKey: ["campaign-mapping", { clientId }],
    queryFn: () => getSocialAnalyticsCampaigns(clientId),
    staleTime: Infinity,
    retry: 1,
    enabled: enabled && !!clientId && !!getItemFromLocalStorage(LOCAL_STORAGE_KEYS.ACCESS_TOKEN),
  });
};

export const useFetchSuggestions = ({ accountId, subaccountId, clientId, enabled = true }) => {
  return useQuery({
    queryKey: ["suggestions", { accountId, subaccountId, clientId }],
    queryFn: () => getSocialAnalyticsSuggestions({ accountId, subaccountId, clientId }),
    staleTime: Infinity,
    retry: 1,
    enabled:
      enabled &&
      !!getItemFromLocalStorage(LOCAL_STORAGE_KEYS.ACCESS_TOKEN) &&
      !!clientId &&
      !!accountId &&
      !!subaccountId,
  });
};
