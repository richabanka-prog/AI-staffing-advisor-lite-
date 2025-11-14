import { useQueries, useQuery } from "react-query"
import { getWidgetData } from "../apiHandlers/common"
import { getItemFromLocalStorage } from "../helpers/localStorageHelpers"
import { ACCESS_TOKEN_LS_KEY, UNIFIED_VIEW_IDENTIFIERS } from "../constants/AppConstants"

export const useFetchUnifiedViewWidgetsData = (apis) => {
  return useQueries(apis.map(api => ({
    queryKey: api.queryKey,
    queryFn: () => getWidgetData({
      productId: UNIFIED_VIEW_IDENTIFIERS.apiIdentifierKey,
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

export const useFetchUnifiedViewWidgetData = (api) => {
  return useQuery(
    api?.queryKey,
    () => getWidgetData({
      productId: UNIFIED_VIEW_IDENTIFIERS.apiIdentifierKey,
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
      enabled: !!api?.payload && !!api?.apiIdentifier && !!api?.enabled
    }
  )
};
