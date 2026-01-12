import { useQuery } from "react-query";

import { getItemFromLocalStorage } from "../helpers/localStorageHelpers";
import { LOCAL_STORAGE_KEYS } from "../constants/AppConstants";
import { getCategories, getMarketInsightsLocations } from "../apiHandlers/marketInsights";

export const useFetchCategories = (payload, apiEnabled) => {
  const enabled = apiEnabled && !!payload?.filters && !!getItemFromLocalStorage(LOCAL_STORAGE_KEYS.ACCESS_TOKEN)

  return useQuery(
    ["categories", { ...payload?.filters }],
    () => (
      getCategories(payload)
    ),
    {
      staleTime: Infinity,
      retry: 1,
      enabled
    },
  );
}

export const useFetchMarketLocations = (payload, apiEnabled) => {
  const enabled = apiEnabled && !!payload?.filters && !!getItemFromLocalStorage(LOCAL_STORAGE_KEYS.ACCESS_TOKEN);

  return useQuery(
    ["marketLocations", { ...payload?.filters }],
    () => (
      getMarketInsightsLocations(payload)
    ),
    {
      staleTime: Infinity,
      retry: 1,
      enabled
    },
  );
}
