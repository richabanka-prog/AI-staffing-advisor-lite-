import { useQuery } from "react-query";

import { getItemFromLocalStorage } from "../helpers/localStorageHelpers";
import { LOCAL_STORAGE_KEYS, } from "../constants/AppConstants";
import { getCompetitorsLocations, getCompetitors, getLastUpdatedAt } from "../apiHandlers/competitorInsights";

export const useFetchCompetitorsLocations = (payload, apiEnabled) => {
  const enabled = apiEnabled && !!payload?.filters && !!getItemFromLocalStorage(LOCAL_STORAGE_KEYS.ACCESS_TOKEN)

  return useQuery(
    ["competitorsLocations", { ...payload?.filters }],
    () => (
      getCompetitorsLocations(payload)
    ),
    {
      staleTime: Infinity,
      retry: 1,
      enabled
    },
  );
}

export const useFetchCompetitors = (payload, apiEnabled) => {
  const enabled = apiEnabled && !!payload?.filters && !!getItemFromLocalStorage(LOCAL_STORAGE_KEYS.ACCESS_TOKEN)

  return useQuery(
    ["competitors", { ...payload?.filters }],
    () => (
      getCompetitors(payload)
    ),
    {
      staleTime: Infinity,
      retry: 1,
      enabled
    },
  );
}

export const useFetchLastUpdatedAt = (payload, apiEnabled) => {
  const enabled = apiEnabled && !!payload?.filters && !!getItemFromLocalStorage(LOCAL_STORAGE_KEYS.ACCESS_TOKEN)

  return useQuery(
    ["lastUpdatedAt", { ...payload?.filters }],
    () => (
      getLastUpdatedAt(payload)
    ),
    {
      staleTime: Infinity,
      retry: 1,
      enabled
    },
  );
}