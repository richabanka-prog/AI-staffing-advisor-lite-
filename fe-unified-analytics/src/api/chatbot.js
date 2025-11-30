import { useQueries, useQuery } from "react-query";
import { getWidgetData } from "../services/apis";
import { useFetchSuggestions } from "./socialAnalytics";
import { getItemFromLocalStorage } from "../helpers/commonHelper";
import { ACCESS_TOKEN_LS_KEY } from "../constants/AppConstants";

export const useFetchChatbotAnalyticsWidgetsData = (apis) => {
   return useQueries(apis.map(api => ({
     queryKey: api.queryKey,
     queryFn: () => getWidgetData({
       productId: 'chatbot-analytics',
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

export const useFetchChatbotAnalyticsWidgetData = (api) => {
   return useQuery(
     api?.queryKey,
     () => getWidgetData({
       productId: 'chatbot-analytics',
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
 