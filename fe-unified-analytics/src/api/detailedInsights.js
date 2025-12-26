import { useQuery } from 'react-query';

import { ACCESS_TOKEN_LS_KEY } from "../constants/AppConstants"
import { getItemFromLocalStorage } from '../helpers/localStorageHelpers';
import { getFilters } from '../apiHandlers/detailedInsights';

export const useFetchFilters = (api, enabled = true) => {
  return useQuery(
    [api.queryKey],
    () => (
      getFilters(api.payload)
    ),
    {
      staleTime: Infinity,
      retry: 1,
      enabled: enabled && !!api?.payload && !!getItemFromLocalStorage(ACCESS_TOKEN_LS_KEY)
    },
  );
}
