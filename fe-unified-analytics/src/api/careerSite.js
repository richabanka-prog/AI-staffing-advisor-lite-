import { useQuery, useQueries } from 'react-query';

import { getWidgetData } from "../apiHandlers/common";
import { getCareerSiteUTMCampaigns, getCareerSiteUTMSources } from "../apiHandlers/careerSite";
import { getItemFromLocalStorage } from '../helpers/localStorageHelpers';
import {
  CAREER_SITE_IDENTIFIERS,
  JOB_SITE_IDENTIFIERS,
  ACCESS_TOKEN_LS_KEY,
} from '../constants/AppConstants';

export const useFetchCareerSiteWidgetsData = (apis) => {
  return useQueries(apis.map(api => ({
    queryKey: api.queryKey,
    queryFn: () => getWidgetData({
      productId: CAREER_SITE_IDENTIFIERS.apiIdentifierKey,
      payload: api.payload,
      apiIdentifier: api.apiIdentifier,
      params: {
        format: "json"
      }
    }),
    staleTime: Infinity,
    retry: 1,
    enabled: !!api.payload && !!api.queryKey && !!api.enabled && !!getItemFromLocalStorage(ACCESS_TOKEN_LS_KEY)
  })))
}

export const useFetchJobSiteWidgetsData = (apis) => {
  return useQueries(apis.map(api => ({
    queryKey: api.queryKey,
    queryFn: () => getWidgetData({
      productId: JOB_SITE_IDENTIFIERS.apiIdentifierKey,
      payload: api.payload,
      apiIdentifier: api.apiIdentifier,
      params: {
        format: "json"
      }
    }),
    staleTime: Infinity,
    retry: 1,
    enabled: !!api.payload && !!api.queryKey && !!api.enabled && !!getItemFromLocalStorage(ACCESS_TOKEN_LS_KEY)
  })))
}

export const useFetchCRMWidgetData = (api) => {
  return useQuery(
    api?.queryKey,
    () => getWidgetData({
      productId: CAREER_SITE_IDENTIFIERS.apiIdentifierKey,
      payload: api?.payload,
      apiIdentifier: api?.apiIdentifier,
      params: {
        format: "json"
      },
      suffix: api?.suffix
    }),
    {
      staleTime: Infinity,
      retry: 1,
      enabled: !!api?.payload && !!api?.apiIdentifier && !!api?.enabled && !!getItemFromLocalStorage(ACCESS_TOKEN_LS_KEY)
    }
  )
};

export const useFetchCampaigns = (payload, enabled = true) => {
  return useQuery(
    ["cs-campaigns", { ...payload?.filters }],
    () => (
      getCareerSiteUTMCampaigns(payload)
    ),
    {
      staleTime: Infinity,
      retry: 1,
      enabled: enabled && !!payload?.filters && !!getItemFromLocalStorage(ACCESS_TOKEN_LS_KEY)
    },
  );
}

export const useFetchSources = (payload, enabled = true) => {
  return useQuery(
    ["cs-sources", { ...payload?.filters }],
    () => (
      getCareerSiteUTMSources(payload)
    ),
    {
      staleTime: Infinity,
      retry: 1,
      enabled: enabled && !!payload?.filters && !!getItemFromLocalStorage(ACCESS_TOKEN_LS_KEY)
    },
  );
}
