import { useQuery } from 'react-query';

import { getCareerSiteUTMCampaigns, getCareerSiteUTMSources } from "../apiHandlers/careerSite";
import { getItemFromLocalStorage } from '../helpers/localStorageHelpers';
import {
  ACCESS_TOKEN_LS_KEY,
} from '../constants/AppConstants';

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
