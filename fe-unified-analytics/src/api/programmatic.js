import { useQuery } from "@tanstack/react-query";

import { getEntityCount } from "../apiHandlers/programmatic";
import { getItemFromLocalStorage } from "../helpers/localStorageHelpers";
import { LOCAL_STORAGE_KEYS } from "../constants/AppConstants";


export const useFetchEntityCountSummary = ({ payload, pageType }) => {
  return useQuery({
    queryKey: ['entityCountSummary', { ...payload, pageType }],
    queryFn: () => (
      getEntityCount(payload, pageType)
    ),
    staleTime: Infinity,
    retry: 1,
    enabled: !!payload && !!pageType && (!!getItemFromLocalStorage(LOCAL_STORAGE_KEYS.ACCESS_TOKEN))
  });
}
