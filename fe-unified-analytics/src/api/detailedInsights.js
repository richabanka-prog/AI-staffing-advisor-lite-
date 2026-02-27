import { useQuery } from '@tanstack/react-query';

import { LOCAL_STORAGE_KEYS } from "../constants/AppConstants"
import { getItemFromLocalStorage } from '../helpers/localStorageHelpers';
import { getFilters } from '../apiHandlers/detailedInsights';

export const useFetchFilters = (api, enabled = true) => {
  return useQuery({
    queryKey: [api.queryKey],
    queryFn: () => (
      getFilters(api.payload)
    ),
    staleTime: Infinity,
    retry: 1,
    enabled: enabled && !!api?.payload && !!getItemFromLocalStorage(LOCAL_STORAGE_KEYS.ACCESS_TOKEN)
  });
}
