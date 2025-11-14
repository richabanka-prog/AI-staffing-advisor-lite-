import { useQuery, useQueries } from "react-query";

import { getLookerData } from "../services/apis";
import { getWidgetData } from "../apiHandlers/common";
import { getItemFromLocalStorage } from "../helpers/localStorageHelpers";
import { LOOKER_ACCESS_TOKEN_LS_KEY, CRM_IDENTIFIERS, ACCESS_TOKEN_LS_KEY } from "../constants/AppConstants";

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

export const useFetchCampaigns = (payload) => {
  return useQuery(
    ["campaigns", { ...payload?.filters }],
    () => getLookerData(payload),
    {
      staleTime: Infinity,
      retry: 1,
      enabled: !!getItemFromLocalStorage(LOOKER_ACCESS_TOKEN_LS_KEY) && !!payload?.["model"],
    }
  );
};

export const useFetchLocations = (payload) => {
  return useQuery(
    ["locations", { ...payload?.filters }],
    () => getLookerData(payload),
    {
      staleTime: Infinity,
      retry: 1,
      enabled: !!getItemFromLocalStorage(LOOKER_ACCESS_TOKEN_LS_KEY) && !!payload?.["model"],
    }
  );
};
