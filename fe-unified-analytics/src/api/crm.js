import { useQuery } from "react-query";

import { getItemFromLocalStorage } from "../helpers/localStorageHelpers";
import { ACCESS_TOKEN_LS_KEY } from "../constants/AppConstants";
import { getCRMUTMLocations, getCRMUTMCampaigns } from "../apiHandlers/crm";

export const useFetchCampaigns = (payload, enabled = true) => {
  return useQuery(
    ["crm-campaigns", { ...payload?.filters }],
    () => getCRMUTMCampaigns(payload),
    {
      staleTime: Infinity,
      retry: 1,
      enabled: enabled && !!payload?.filters && !!getItemFromLocalStorage(ACCESS_TOKEN_LS_KEY)
    }
  );
};

export const useFetchLocations = (payload, enabled = true) => {
  return useQuery(
    ["crm-locations", { ...payload?.filters }],
    () => getCRMUTMLocations(payload),
    {
      staleTime: Infinity,
      retry: 1,
      enabled: enabled && !!payload?.filters && !!getItemFromLocalStorage(ACCESS_TOKEN_LS_KEY)
    }
  );
};
