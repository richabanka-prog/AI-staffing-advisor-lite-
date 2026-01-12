import { useQuery, useQueries } from "react-query";

import { getEntityCount } from "../apiHandlers/programmatic";
import { getWidgetData } from "../apiHandlers/common";
import { getItemFromLocalStorage } from "../helpers/localStorageHelpers";
import { LOCAL_STORAGE_KEYS, PROGRAMMATIC_IDENTIFIERS } from "../constants/AppConstants";


export const useFetchEntityCountSummary = ({ payload, pageType }) => {
  return useQuery(
    ['entityCountSummary', { ...payload, pageType }],
    () => (
      getEntityCount(payload, pageType)
    ),
    {
      staleTime: Infinity,
      retry: 1,
      enabled: !!payload && !!pageType && (!!getItemFromLocalStorage(LOCAL_STORAGE_KEYS.ACCESS_TOKEN))
    },
  );
}
