import { useQuery } from '@tanstack/react-query';

import {
  getJobNameSuggestions,
  getJobScore,
} from '../apiHandlers/jobs';
import { LOCAL_STORAGE_KEYS } from '../constants/AppConstants';
import { getItemFromLocalStorage } from '../helpers/localStorageHelpers';

export const useFetchJobsSuggestions = (payload) => {
  return useQuery({
    queryKey: ["jobsSuggestions", { ...payload }],
    queryFn: () => getJobNameSuggestions(payload),
    staleTime: Infinity,
    retry: 1,
    enabled: !!payload && !!getItemFromLocalStorage(LOCAL_STORAGE_KEYS.ACCESS_TOKEN)
  });
}

export const useFetchJobScore = (clientId, jobId) => {
  return useQuery({
    queryKey: ["jobScore", { clientId, jobId }],
    queryFn: () => (
      getJobScore(clientId, jobId)
    ),
    staleTime: Infinity,
    retry: 0,
    enabled: (!!clientId && !!jobId) && !!getItemFromLocalStorage(LOCAL_STORAGE_KEYS.ACCESS_TOKEN)
  });
}

