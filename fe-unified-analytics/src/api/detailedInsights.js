import { useQuery } from 'react-query';

import { getWidgetData } from '../apiHandlers/common';
import { ACCESS_TOKEN_LS_KEY, PROGRAMMATIC_IDENTIFIERS } from "../constants/AppConstants"
import { getItemFromLocalStorage } from '../helpers/localStorageHelpers';

export const useFetchWidgetData = (api) => {
  return useQuery(
    api?.queryKey,
    () => getWidgetData({
      productId: PROGRAMMATIC_IDENTIFIERS.apiIdentifierKey,
      payload: api.payload,
      apiIdentifier: api.apiIdentifier,
      params: {
        format: "json"
      }
    }),
    {
      staleTime: Infinity,
      retry: 1,
      enabled: !!api?.payload && !!api?.queryKey && !!getItemFromLocalStorage(ACCESS_TOKEN_LS_KEY) && !!api?.apiIdentifier
    },
  );
}
