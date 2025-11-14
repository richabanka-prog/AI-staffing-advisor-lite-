import { useQuery, useQueries } from "react-query";

import { getLookerData } from "../services/apis";
import { getWidgetData } from "../apiHandlers/common";
import { getItemFromLocalStorage } from "../helpers/localStorageHelpers";
import {
  LOOKER_ACCESS_TOKEN_LS_KEY,
  MARKET_INSIGHTS_IDENTIFIERS,
  COMPETITOR_INSIGHTS_IDENTIFIERS,
  ACCESS_TOKEN_LS_KEY,
} from "../constants/AppConstants";

export const useFetchMarketingInsightsWidgetsData = (apis) => {
  return useQueries(apis.map(api => ({
    queryKey: api.queryKey,
    queryFn: () => getWidgetData({
      productId: MARKET_INSIGHTS_IDENTIFIERS.apiIdentifierKey,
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

export const useFetchCompetitorInsightsWidgetsData = (apis) => {
  return useQueries(apis.map(api => ({
    queryKey: api.queryKey,
    queryFn: () => getWidgetData({
      productId: COMPETITOR_INSIGHTS_IDENTIFIERS.apiIdentifierKey,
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

export const useFetchMarketInsightsWidgetData = (api) => {
  return useQuery(
    api?.queryKey,
    () => getWidgetData({
      productId: MARKET_INSIGHTS_IDENTIFIERS.apiIdentifierKey,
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

export const useFetchCompetitorInsightsWidgetData = (api) => {
  return useQuery(
    api?.queryKey,
    () => getWidgetData({
      productId: COMPETITOR_INSIGHTS_IDENTIFIERS.apiIdentifierKey,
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

export const useFetchCategories = (payload, apiEnabled) => {
  const enabled = apiEnabled && !!payload && !!getItemFromLocalStorage(LOOKER_ACCESS_TOKEN_LS_KEY);

  return useQuery(
    ["categories", { ...payload?.filters }],
    () => (
      getLookerData(payload)
    ),
    {
      staleTime: Infinity,
      retry: 1,
      enabled
    },
  );
}

export const useFetchMarketLocations = (payload, apiEnabled) => {
  const enabled = apiEnabled && !!payload && !!getItemFromLocalStorage(LOOKER_ACCESS_TOKEN_LS_KEY);

  return useQuery(
    ["marketLocations", { ...payload?.filters }],
    () => (
      getLookerData(payload)
    ),
    {
      staleTime: Infinity,
      retry: 1,
      enabled
    },
  );
}

export const useFetchCompetitorsLocations = (payload, apiEnabled) => {
  const enabled = apiEnabled && !!payload && !!getItemFromLocalStorage(LOOKER_ACCESS_TOKEN_LS_KEY);

  return useQuery(
    ["competitorsLocations", { ...payload?.filters }],
    () => (
      getLookerData(payload)
    ),
    {
      staleTime: Infinity,
      retry: 1,
      enabled
    },
  );
}

export const useFetchCompetitors = (payload, apiEnabled) => {
  const enabled = apiEnabled && !!payload && !!getItemFromLocalStorage(LOOKER_ACCESS_TOKEN_LS_KEY)

  return useQuery(
    ["competitors", { ...payload?.filters }],
    () => (
      getLookerData(payload)
    ),
    {
      staleTime: Infinity,
      retry: 1,
      enabled
    },
  );
}

export const useFetchLastUpdatedAt = (payload) => {
  const enabled = !!payload && !!getItemFromLocalStorage(LOOKER_ACCESS_TOKEN_LS_KEY)

  return useQuery(
    ["lastUpdatedAt", { ...payload?.filters }],
    () => (
      getLookerData(payload)
    ),
    {
      staleTime: Infinity,
      retry: 1,
      enabled
    },
  );
}

