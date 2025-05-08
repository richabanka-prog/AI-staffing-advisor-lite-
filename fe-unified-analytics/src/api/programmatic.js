import { useQuery, useQueries } from "react-query";

import { getEntityCount, getWidgetData } from "../services/apis";
import { getItemFromLocalStorage } from "../helpers/commonHelper";
import { ACCESS_TOKEN_LS_KEY } from "../constants/AppConstants";


export const useFetchEntityCountSummary = ({ payload, pageType }) => {
  return useQuery(
    ['entityCountSummary', { ...payload, pageType }],
    () => (
      getEntityCount(payload, pageType)
    ),
    {
      staleTime: Infinity,
      retry: 1,
      enabled: !!payload && !!pageType && (!!getItemFromLocalStorage(ACCESS_TOKEN_LS_KEY))
    },
  );
}

export const useFetchProgrammaticWidgetsData = (apis) => {
  console.log({ apis })
  return useQueries(apis.map(api => ({
    queryKey: api.queryKey,
    queryFn: () => getWidgetData({
      payload: api.payload,
      apiIdentifier: api.apiIdentifier,
      params: {
        format: "json"
      }
    }),
    // queryFn: () => {
    //   return new Promise((resolve) => {
    //     const randomNumber = Math.floor(Math.random() * 5) + 1;
    //     setTimeout(() => {
    //       resolve({ data: undefined, config: undefined })
    //     }, randomNumber * 1000)
    //   })
    // },
    staleTime: Infinity,
    retry: 1,
    enabled: !!api.payload && !!api.queryKey
  })))
}