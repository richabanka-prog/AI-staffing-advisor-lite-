import { useQueries, useQuery } from 'react-query';

import {
  getActiveJobsSuggestions,
  getInactiveJobsSuggestions,
  getJobScore,
  getReportsData
} from '../services/apis';
import { withTracing } from '../utils/helpers';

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

export const useFetchJobsAggregated = (payload, filters) => {
  return useQuery(
    ['jobsGrouped', { ...filters }],
    () => (
      withTracing(getReportsData, payload)
    ),
    {
      staleTime: Infinity,
      retry: 1,
      enabled: !!filters && (!!localStorage.getItem("accessToken") && !!localStorage.getItem("lookerAccessToken"))
    },
  );
}

export const useFetchJobs = (payload, filters) => {
  return useQuery(
    ['jobs', { ...filters }],
    () => (
      withTracing(getReportsData, payload)
    ),
    {
      staleTime: Infinity,
      retry: 1,
      enabled: !!filters && (!!localStorage.getItem("accessToken") && !!localStorage.getItem("lookerAccessToken"))
    },
  );
}

export const useFetchJobsOverview = (payload, filters) => {
  return useQuery(
    ['job', { ...filters }],
    () => (
      withTracing(getReportsData, payload)
    ),
    {
      staleTime: Infinity,
      retry: 1,
      enabled: !!filters && (!!localStorage.getItem("accessToken") && !!localStorage.getItem("lookerAccessToken"))
    },
  );
}

export const useFetchJobInsights = (payload, filters) => {
  return useQuery(
    ['jobInsights', { ...filters }],
    () => (
      withTracing(getReportsData, payload)
    ),
    {
      staleTime: Infinity,
      retry: 1,
      enabled: !!filters && (!!localStorage.getItem("accessToken") && !!localStorage.getItem("lookerAccessToken"))
    },
  );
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
      enabled: (!!clientId && !!jobId) && !!localStorage.getItem("accessToken")
    },
  );
}
