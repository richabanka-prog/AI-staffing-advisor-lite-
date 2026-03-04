import { useQuery } from "@tanstack/react-query";

import { getItemFromLocalStorage } from "../helpers/localStorageHelpers";
import { LOCAL_STORAGE_KEYS } from "../constants/AppConstants";
import { getCategories, getMarketInsightsLocations } from "../apiHandlers/marketInsights";

export const useFetchCategories = (payload, apiEnabled) => {
  const enabled = apiEnabled && !!payload?.filters && !!getItemFromLocalStorage(LOCAL_STORAGE_KEYS.ACCESS_TOKEN)

  return useQuery({
    queryKey: ["categories", { ...payload?.filters }],
    queryFn: () => (
      getCategories(payload)
    ),
    staleTime: Infinity,
    retry: 1,
    enabled
  });
}

export const useFetchMarketLocations = (payload, apiEnabled) => {
  const enabled = apiEnabled && !!payload?.filters && !!getItemFromLocalStorage(LOCAL_STORAGE_KEYS.ACCESS_TOKEN);

  return useQuery({
    queryKey: ["marketLocations", { ...payload?.filters }],
    queryFn: () => (
      getMarketInsightsLocations(payload)
    ),
    staleTime: Infinity,
    retry: 1,
    enabled
  });
}
