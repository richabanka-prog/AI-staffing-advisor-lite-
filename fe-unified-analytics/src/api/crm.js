import { useQuery, useQueries } from "react-query";

import { getWidgetData } from "../apiHandlers/common";
import { getItemFromLocalStorage } from "../helpers/localStorageHelpers";
import { CRM_IDENTIFIERS, ACCESS_TOKEN_LS_KEY } from "../constants/AppConstants";
import { getCRMUTMLocations, getCRMUTMCampaigns } from "../apiHandlers/crm";

export const useFetchCRMWidgetsData = (apis) => {
  return useQueries(apis.map(api => ({
    queryKey: api.queryKey,
    queryFn: () => getWidgetData({
      productId: CRM_IDENTIFIERS.apiIdentifierKey,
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

export const useFetchCRMWidgetData = (api) => {
  return useQuery(
    api?.queryKey,
    () => getWidgetData({
      productId: CRM_IDENTIFIERS.apiIdentifierKey,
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

export const useFetchCampaigns = (payload, enabled = true) => {
  return useQuery(
    ["crm-campaigns", { ...payload?.filters }],
    () => getCRMUTMCampaigns(payload),
    {
      staleTime: Infinity,
      retry: 1,
      enabled: enabled && !!payload?.filters && !!getItemFromLocalStorage(ACCESS_TOKEN_LS_KEY)
    }
  );
};

export const useFetchLocations = (payload, enabled = true) => {
  return useQuery(
    ["crm-locations", { ...payload?.filters }],
    () => getCRMUTMLocations(payload),
    {
      staleTime: Infinity,
      retry: 1,
      enabled: enabled && !!payload?.filters && !!getItemFromLocalStorage(ACCESS_TOKEN_LS_KEY)
    }
  );
};
