import { useQuery } from 'react-query';

import { getPublisherSuggestionsFromMojo } from '../services/apis';

export const useFetchPublishers = (payload, filters) => {
  return useQuery(
    ['publishers', { ...filters }],
    () => (
      getPublisherSuggestionsFromMojo(payload)
    ),
    {
      staleTime: Infinity,
      retry: 1,
      enabled: !!filters && (!!localStorage.getItem("accessToken") && !!localStorage.getItem("lookerAccessToken"))
    },
  );
}