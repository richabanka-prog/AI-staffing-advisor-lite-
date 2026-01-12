import { useQuery } from 'react-query';

import { getCareerSiteUTMCampaigns, getCareerSiteUTMSources } from "../apiHandlers/careerSite";
import { getItemFromLocalStorage } from '../helpers/localStorageHelpers';
import {
  LOCAL_STORAGE_KEYS,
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
      enabled: enabled && !!payload?.filters && !!getItemFromLocalStorage(LOCAL_STORAGE_KEYS.ACCESS_TOKEN)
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
      enabled: enabled && !!payload?.filters && !!getItemFromLocalStorage(LOCAL_STORAGE_KEYS.ACCESS_TOKEN)
    },
  );
}
