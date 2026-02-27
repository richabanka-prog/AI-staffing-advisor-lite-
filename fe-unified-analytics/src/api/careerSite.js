import { useQuery } from '@tanstack/react-query';

import { getCareerSiteUTMCampaigns, getCareerSiteUTMSources } from "../apiHandlers/careerSite";
import { getItemFromLocalStorage } from '../helpers/localStorageHelpers';
import {
  LOCAL_STORAGE_KEYS,
} from '../constants/AppConstants';

export const useFetchCampaigns = (payload, enabled = true) => {
  return useQuery({
    queryKey: ["cs-campaigns", { ...payload?.filters }],
    queryFn: () => (
      getCareerSiteUTMCampaigns(payload)
    ),
    staleTime: Infinity,
    retry: 1,
    enabled: enabled && !!payload?.filters && !!getItemFromLocalStorage(LOCAL_STORAGE_KEYS.ACCESS_TOKEN)
  });
}

export const useFetchSources = (payload, enabled = true) => {
  return useQuery({
    queryKey: ["cs-sources", { ...payload?.filters }],
    queryFn: () => (
      getCareerSiteUTMSources(payload)
    ),
    staleTime: Infinity,
    retry: 1,
    enabled: enabled && !!payload?.filters && !!getItemFromLocalStorage(LOCAL_STORAGE_KEYS.ACCESS_TOKEN)
  });
}
