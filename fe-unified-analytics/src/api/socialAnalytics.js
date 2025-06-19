import { useQueries } from "react-query"
import { getWidgetData } from "../services/apis"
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