import { useQueries, useQuery } from "react-query";
import {
  buildCategoriesPayload,
  buildLocationsPayload,
} from "../pages/MarketInsights/apiHelpers";

import { getLookerData } from "../services/apis";
import { withTracing } from "../utils/helpers";
import { getItemFromLocalStorage } from "../helpers/commonHelper";
import { ACCESS_TOKEN_LS_KEY, LOOKER_ACCESS_TOKEN_LS_KEY } from "../constants/AppConstants";

export const useFetchCategoriesAndLocationsData = (filters, category, models) => {
  const categoryEnabled = !!models?.marketInsights &&
    !!getItemFromLocalStorage(ACCESS_TOKEN_LS_KEY) &&
    !!getItemFromLocalStorage(LOOKER_ACCESS_TOKEN_LS_KEY);
  const locationQueryEnabled = !!models?.marketInsights &&
    !!category &&
    !!getItemFromLocalStorage(ACCESS_TOKEN_LS_KEY) &&
    !!getItemFromLocalStorage(LOOKER_ACCESS_TOKEN_LS_KEY);

  return useQueries([
    {
      queryKey: ["categories", { ...filters }],
      queryFn: () =>
        withTracing(getLookerData, buildCategoriesPayload(filters, models)),
      staleTime: Infinity,
      keepPreviousData: true,
      retry: 1,
      enabled: categoryEnabled,
    },
    {
      queryKey: ["locations", { ...filters, category }],
      queryFn: () =>
        withTracing(getLookerData, buildLocationsPayload(filters, category, models)),
      staleTime: Infinity,
      keepPreviousData: true,
      retry: 1,
      enabled: locationQueryEnabled,
    },
  ]);
};

export const useFetchCompetitors = (payload, filters) => {
  return useQuery(
    ["competitors", { ...filters }],
    () => (
      getLookerData(payload)
    ),
    {
      staleTime: Infinity,
      retry: 1,
      enabled: !!payload && !!getItemFromLocalStorage(LOOKER_ACCESS_TOKEN_LS_KEY)
    },
  );
}

