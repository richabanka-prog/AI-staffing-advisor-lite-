import { useQuery } from "@tanstack/react-query";

import { getItemFromLocalStorage } from "../helpers/localStorageHelpers";
import { LOCAL_STORAGE_KEYS } from "../constants/AppConstants";
import { getCRMUTMLocations, getCRMUTMCampaigns } from "../apiHandlers/crm";

export const useFetchCampaigns = (payload, enabled = true) => {
  return useQuery({
    queryKey: ["crm-campaigns", { ...payload?.filters }],
    queryFn: () => getCRMUTMCampaigns(payload),
    staleTime: Infinity,
    retry: 1,
    enabled:
      enabled && !!payload?.filters && !!getItemFromLocalStorage(LOCAL_STORAGE_KEYS.ACCESS_TOKEN),
  });
};

export const useFetchLocations = (payload, enabled = true) => {
  return useQuery({
    queryKey: ["crm-locations", { ...payload?.filters }],
    queryFn: () => getCRMUTMLocations(payload),
    staleTime: Infinity,
    retry: 1,
    enabled:
      enabled && !!payload?.filters && !!getItemFromLocalStorage(LOCAL_STORAGE_KEYS.ACCESS_TOKEN),
  });
};
