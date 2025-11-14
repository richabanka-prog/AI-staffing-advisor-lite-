import { useQuery } from 'react-query';

import {
  getJobNameSuggestions,
  getJobScore,
} from '../apiHandlers/jobs';
import { ACCESS_TOKEN_LS_KEY } from '../constants/AppConstants';
import { getItemFromLocalStorage } from '../helpers/localStorageHelpers';

export const useFetchJobsSuggestions = (payload) => {
  return useQuery(
    ["jobsSuggestions", { ...payload }],
    () => getJobNameSuggestions(payload),
    {
      staleTime: Infinity,
      retry: 1,
      enabled: !!payload && !!getItemFromLocalStorage(ACCESS_TOKEN_LS_KEY)
    }
  )
}

export const useFetchJobScore = (clientId, jobId) => {
  return useQuery(
    ['jobScore', { clientId, jobId }],
    () => (
      getJobScore(clientId, jobId)
    ),
    {
      staleTime: Infinity,
      retry: 0,
      enabled: (!!clientId && !!jobId) && !!getItemFromLocalStorage(ACCESS_TOKEN_LS_KEY)
    },
  );
}
