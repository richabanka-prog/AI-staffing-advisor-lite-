import { useQuery } from 'react-query';

import { getReportsData, getUTMTags, getCIFFields } from '../apiHandlers/reports';
import { ACCESS_TOKEN_LS_KEY } from "../constants/AppConstants"
import { getItemFromLocalStorage } from '../helpers/localStorageHelpers';

export const useFetchReportData = (api) => {
  return useQuery(
    api.queryKey,
    () => getReportsData({
      payload: api.payload,
      apiIdentifier: api.apiIdentifier,
      params: {
        format: "json"
      },
    }),
    {
      staleTime: Infinity,
      retry: 1,
      enabled: !!api.payload && !!api.apiIdentifier && !!api.enabled && !!getItemFromLocalStorage(ACCESS_TOKEN_LS_KEY)
    }
  );
}

export const useFetchConversionMetrics = (api) => {
  return useQuery(
    api.queryKey,
    () => getReportsData({
      payload: api.payload,
      apiIdentifier: api.apiIdentifier,
      params: {
        format: "json"
      },
    }),
    {
      staleTime: Infinity,
      retry: 1,
      enabled: !!api.payload && !!api.apiIdentifier && !!api.enabled && !!getItemFromLocalStorage(ACCESS_TOKEN_LS_KEY)
    }
  );
}

export const useFetchCIFFields = ({ clientId, enabled }) => useQuery(
  ['cifFields', clientId],
  () => (
    getCIFFields(clientId)
  ),
  {
    staleTime: Infinity,
    retry: 1,
    enabled: !!clientId && !!enabled && !!getItemFromLocalStorage(ACCESS_TOKEN_LS_KEY)
  },
);

export const useFetchUtmTags = ({ clientId, params, enabled }) => {
  const isEnabled = !!clientId && !!enabled && !!params && !!getItemFromLocalStorage(ACCESS_TOKEN_LS_KEY)

  return useQuery(
    ['utmTags', { clientId, params }],
    () => (
      getUTMTags({ clientId, params })
    ),
    {
      staleTime: Infinity,
      retry: 1,
      enabled: isEnabled
    }
  );
}
