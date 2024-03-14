import { useMutation, useQuery } from 'react-query';

import { getReportsData, getReportsMetrics, getCIFFields, scheduleReport, getReportsQuery, scheduleReportOnce } from '../services/apis';
import { LOOKER_FILTER_KEYS } from "../constants/AppConstants"
import { withTracing } from '../utils/helpers';

export const useFetchCampaignPerformanceData = (payload, filters) => {
  return useQuery(
    ['campaignPerformance', { ...filters }],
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

export const useFetchJobPerformanceData = (payload, filters) => {
  const enabled = !!filters && (!!filters[LOOKER_FILTER_KEYS.AGENCY_ID] && !!filters[LOOKER_FILTER_KEYS.CLIENT_ID])

  return useQuery(
    ['jobPerformance', { ...filters }],
    () => (
      withTracing(getReportsData, payload)
    ),
    {
      staleTime: Infinity,
      retry: 1,
      enabled: enabled && (!!localStorage.getItem("accessToken") && !!localStorage.getItem("lookerAccessToken"))
    },
  );
}

export const useFetchCampaignPerformanceMetrics = (payload, filters) => {
  return useQuery(
    ['campaignMetrics', { ...filters }],
    () => (
      withTracing(getReportsMetrics, payload)
    ),
    {
      staleTime: Infinity,
      retry: 1,
      enabled: !!filters && (!!localStorage.getItem("accessToken") && !!localStorage.getItem("lookerAccessToken"))
    },
  );
}

export const useFetchJobPerformanceMetrics = (payload, filters) => {
  const enabled = !!filters && (!!filters[LOOKER_FILTER_KEYS.AGENCY_ID] && !!filters[LOOKER_FILTER_KEYS.CLIENT_ID])
  return useQuery(
    ['jobMetrics', { ...filters }],
    () => (
      withTracing(getReportsMetrics, payload)
    ),
    {
      staleTime: Infinity,
      retry: 1,
      enabled: enabled && (!!localStorage.getItem("accessToken") && !!localStorage.getItem("lookerAccessToken"))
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
    enabled: !!clientId && (!!localStorage.getItem("accessToken") && !!localStorage.getItem("lookerAccessToken"))
  },
);

export const useFetchJobSponsorshipData = (payload, filters) => {
  const enabled = !!filters;

  return useQuery(
    ['jobSponsorship', { ...filters }],
    () => (
      withTracing(getReportsData, payload)
    ),
    {
      staleTime: Infinity,
      retry: 1,
      enabled: enabled && (!!localStorage.getItem("accessToken") && !!localStorage.getItem("lookerAccessToken"))
    },
  );
}

export const useFetchExpansionsData = (payload, filters) => {
  const enabled = !!filters;

  return useQuery(
    ['expansions', { ...filters }],
    () => (
      withTracing(getReportsData, payload)
    ),
    {
      staleTime: Infinity,
      retry: 1,
      enabled: enabled && (!!localStorage.getItem("accessToken") && !!localStorage.getItem("lookerAccessToken"))
    },
  );
}

export const useFetchEventReportData = (payload, filters) => {
  const enabled = !!filters && (!!filters[LOOKER_FILTER_KEYS.AGENCY_ID] && !!filters[LOOKER_FILTER_KEYS.CLIENT_ID])

  return useQuery(
    ['event', { ...filters }],
    () => (
      withTracing(getReportsData, payload)
    ),
    {
      staleTime: Infinity,
      retry: 1,
      enabled: enabled && (!!localStorage.getItem("accessToken") && !!localStorage.getItem("lookerAccessToken"))
    },
  );
}

export const useFetchExpansionsMetrics = (payload, filters) => {
  const enabled = !!filters && (!!filters[LOOKER_FILTER_KEYS.AGENCY_ID] && !!filters[LOOKER_FILTER_KEYS.CLIENT_ID])
  return useQuery(
    ['expansionsMetrics', { ...filters }],
    () => (
      withTracing(getReportsMetrics, payload)
    ),
    {
      staleTime: Infinity,
      retry: 1,
      enabled: enabled && (!!localStorage.getItem("accessToken") && !!localStorage.getItem("lookerAccessToken"))
    }
  );
}

export const useFetchTotalStatsData = (payload, filters) => {
  const enabled = !!filters && (!!filters[LOOKER_FILTER_KEYS.AGENCY_ID] && !!filters[LOOKER_FILTER_KEYS.CLIENT_ID])

  return useQuery(
    ['totalStats', { ...filters }],
    () => (
      withTracing(getReportsData, payload)
    ),
    {
      staleTime: Infinity,
      retry: 1,
      enabled: enabled && (!!localStorage.getItem("accessToken") && !!localStorage.getItem("lookerAccessToken"))
    },
  );
}

export const useFetchTotalStatsMetrics = (payload, filters) => {
  const enabled = !!filters && (!!filters[LOOKER_FILTER_KEYS.AGENCY_ID] && !!filters[LOOKER_FILTER_KEYS.CLIENT_ID])
  return useQuery(
    ['totalStats', { ...filters }],
    () => (
      withTracing(getReportsMetrics, payload)
    ),
    {
      staleTime: Infinity,
      retry: 1,
      enabled: enabled && (!!localStorage.getItem("accessToken") && !!localStorage.getItem("lookerAccessToken"))
    }
  );
}

export const useFetchUtmTags = (payload, filters) => {
  const enabled = !!filters && (!!filters[LOOKER_FILTER_KEYS.AGENCY_ID] && !!filters[LOOKER_FILTER_KEYS.CLIENT_ID])
  return useQuery(
    ['utmTags', { ...filters }],
    () => (
      withTracing(getReportsMetrics, payload)
    ),
    {
      staleTime: Infinity,
      retry: 1,
      enabled: enabled && (!!localStorage.getItem("accessToken") && !!localStorage.getItem("lookerAccessToken"))
    }
  );
}

export const useCreateReportQuery = () => {
  return useMutation(getReportsQuery);
}

export const useScheduleReport = () => {
  return useMutation(
    ({ payload, type }) => type === "once" ? scheduleReportOnce(payload) : scheduleReport(payload)
  );
}
