import { useQueries } from 'react-query';

import { getActiveJobsSuggestions, getInactiveJobsSuggestions } from '../services/apis';

export const useFetchJobsSuggestions = (payload) => {
  return useQueries([
    {
      queryKey: ['activeJobs', { ...payload }],
      queryFn: () => getActiveJobsSuggestions(payload),
      staleTime: Infinity,
      retry: 0,
      enabled: !!payload && (!!localStorage.getItem("accessToken") && !!localStorage.getItem("lookerAccessToken"))
    },
    {
      queryKey: ['inactiveJobs', { ...payload }],
      queryFn: () => getInactiveJobsSuggestions(payload),
      staleTime: Infinity,
      retry: 0,
      enabled: !!payload && (!!localStorage.getItem("accessToken") && !!localStorage.getItem("lookerAccessToken"))
    },
  ])
}
