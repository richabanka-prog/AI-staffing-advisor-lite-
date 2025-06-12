import { useQuery } from 'react-query';

import { getWidgetData } from '../services/apis';
import { ACCESS_TOKEN_LS_KEY } from "../constants/AppConstants"
import { getItemFromLocalStorage } from '../helpers/commonHelper';

export const useFetchWidgetData = (api) => {
  return useQuery(
    api.queryKey,
    () => getWidgetData({
      payload: api.payload,
      apiIdentifier: api.apiIdentifier,
      params: {
        format: "json"
      }
    }),
    {
      staleTime: Infinity,
      retry: 1,
      enabled: !!api?.payload && !!api?.queryKey && !!getItemFromLocalStorage(ACCESS_TOKEN_LS_KEY)
    },
  );
}
