import { useQueries } from "react-query";
import {
  buildCategoriesPayload,
  buildLocationsPayload,
} from "../pages/MarketInsights/apiHelpers";

import { getLookerData } from "../services/apis";
import { withTracing } from "../utils/helpers";

export const useFetchCategoriesAndLocationsData = (filters, category) => {
  const categoryQueryEnabled =
    !!category &&
    !!localStorage.getItem("accessToken") &&
    !!localStorage.getItem("lookerAccessToken");

  return useQueries([
    {
      queryKey: ["categories", { ...filters }],
      queryFn: () =>
        withTracing(getLookerData, buildCategoriesPayload(filters)),
      staleTime: Infinity,
      keepPreviousData: true,
      retry: 1,
      enabled:
        !!localStorage.getItem("accessToken") &&
        !!localStorage.getItem("lookerAccessToken"),
    },
    {
      queryKey: ["locations", { ...filters, category }],
      queryFn: () =>
        withTracing(getLookerData, buildLocationsPayload(filters, category)),
      staleTime: Infinity,
      keepPreviousData: true,
      retry: 1,
      enabled: categoryQueryEnabled,
    },
  ]);
};
