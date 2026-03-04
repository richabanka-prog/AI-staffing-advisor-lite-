import { useQuery } from '@tanstack/react-query';

import { getPublisherSuggestions } from '../apiHandlers/publishers';
import { getItemFromLocalStorage } from '../helpers/localStorageHelpers';
import { LOCAL_STORAGE_KEYS } from '../constants/AppConstants';

export const useFetchPublishers = (payload, filters) => {
  return useQuery({
    queryKey: ['publishers', { ...filters }],
    queryFn: () => (
      getPublisherSuggestions(payload)
    ),
    staleTime: Infinity,
    retry: 1,
    enabled: !!filters && !!getItemFromLocalStorage(LOCAL_STORAGE_KEYS.ACCESS_TOKEN)
  });
}