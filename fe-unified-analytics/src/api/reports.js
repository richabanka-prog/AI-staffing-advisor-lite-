import { useMutation, useQuery } from 'react-query';

import { getLookerData, getCIFFields, getReportsQuery, getReportsData } from '../services/apis';
import { ACCESS_TOKEN_LS_KEY, LOOKER_ACCESS_TOKEN_LS_KEY, LOOKER_FILTER_KEYS } from "../constants/AppConstants"
import { withTracing } from '../utils/helpers';
import { getItemFromLocalStorage } from '../helpers/commonHelper';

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

export const useFetchCIFFields = (clientId) => useQuery(
  ['cifFields', clientId],
  () => (
    getCIFFields(clientId)
  ),
  {
    staleTime: Infinity,
    retry: 1,
    enabled: !!clientId && !!getItemFromLocalStorage(ACCESS_TOKEN_LS_KEY)
  },
);

export const useFetchUtmTags = (payload, filters) => {
  const enabled = !!filters && !!payload && (
    !!filters[LOOKER_FILTER_KEYS.ACCOUNT_ID] &&
    !!filters[LOOKER_FILTER_KEYS.SUB_ACCOUNT_ID] &&
    !!filters[LOOKER_FILTER_KEYS.CLIENT_ID]
  )
  return useQuery(
    ['utmTags', { ...filters }],
    () => (
      withTracing(getLookerData, payload)
    ),
    {
      staleTime: Infinity,
      retry: 1,
      enabled: enabled && (!!getItemFromLocalStorage(ACCESS_TOKEN_LS_KEY) && !!getItemFromLocalStorage(LOOKER_ACCESS_TOKEN_LS_KEY))
    }
  );
}

export const useCreateReportQuery = () => {
  return useMutation(getReportsQuery);
}

export const useFetchJobPerformanceData = (payload, filters) => {
  const enabled = !!filters && !!payload && (
    !!filters[LOOKER_FILTER_KEYS.ACCOUNT_ID] &&
    !!filters[LOOKER_FILTER_KEYS.SUB_ACCOUNT_ID] &&
    !!filters[LOOKER_FILTER_KEYS.CLIENT_ID]
  )

  return useQuery(
    ['jobPerformance', { ...filters }],
    () => (
      withTracing(getLookerData, payload)
    ),
    {
      staleTime: Infinity,
      retry: 1,
      enabled: !!payload && (!!getItemFromLocalStorage(ACCESS_TOKEN_LS_KEY) && !!getItemFromLocalStorage(LOOKER_ACCESS_TOKEN_LS_KEY))
    },
  );
}

export const useFetchCareerSiteData = (payload, filters) => {
  const enabled = !!filters && !!payload && (
    !!filters[LOOKER_FILTER_KEYS.ACCOUNT_ID] &&
    !!filters[LOOKER_FILTER_KEYS.SUB_ACCOUNT_ID] &&
    !!filters[LOOKER_FILTER_KEYS.CLIENT_ID]
  )

  return useQuery(
    ['careerSite', { ...filters }],
    () => (
      withTracing(getLookerData, payload)
    ),
    {
      staleTime: Infinity,
      retry: 1,
      enabled: enabled && (!!getItemFromLocalStorage(ACCESS_TOKEN_LS_KEY) && !!getItemFromLocalStorage(LOOKER_ACCESS_TOKEN_LS_KEY))
    },
  );
}

export const useFetchJobPerformanceMetrics = (payload, filters) => {
  const enabled = !!filters && !!payload && (
    !!filters[LOOKER_FILTER_KEYS.ACCOUNT_ID] &&
    !!filters[LOOKER_FILTER_KEYS.SUB_ACCOUNT_ID] &&
    !!filters[LOOKER_FILTER_KEYS.CLIENT_ID]
  )

  return useQuery(
    ['jobMetrics', { ...filters }],
    () => (
      withTracing(getLookerData, payload)
    ),
    {
      staleTime: Infinity,
      retry: 1,
      enabled: enabled && (!!getItemFromLocalStorage(ACCESS_TOKEN_LS_KEY) && !!getItemFromLocalStorage(LOOKER_ACCESS_TOKEN_LS_KEY))
    }
  );
}
