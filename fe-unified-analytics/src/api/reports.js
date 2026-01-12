import { useQuery } from 'react-query';

import { getReportsData, getUTMTags, getCIFFields } from '../apiHandlers/reports';
import { LOCAL_STORAGE_KEYS } from "../constants/AppConstants"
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
      enabled: !!api.payload && !!api.apiIdentifier && !!api.enabled && !!getItemFromLocalStorage(LOCAL_STORAGE_KEYS.ACCESS_TOKEN)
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
      enabled: !!api.payload && !!api.apiIdentifier && !!api.enabled && !!getItemFromLocalStorage(LOCAL_STORAGE_KEYS.ACCESS_TOKEN)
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
    enabled: !!clientId && !!enabled && !!getItemFromLocalStorage(LOCAL_STORAGE_KEYS.ACCESS_TOKEN)
  },
);

export const useFetchUtmTags = ({ clientId, params, enabled }) => {
  const isEnabled = !!clientId && !!enabled && !!params && !!getItemFromLocalStorage(LOCAL_STORAGE_KEYS.ACCESS_TOKEN)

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
