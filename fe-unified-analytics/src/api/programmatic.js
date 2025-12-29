import { useQuery, useQueries } from "react-query";

import { getEntityCount } from "../apiHandlers/programmatic";
import { getWidgetData } from "../apiHandlers/common";
import { getItemFromLocalStorage } from "../helpers/localStorageHelpers";
import { ACCESS_TOKEN_LS_KEY, PROGRAMMATIC_IDENTIFIERS } from "../constants/AppConstants";


export const useFetchEntityCountSummary = ({ payload, pageType }) => {
  return useQuery(
    ['entityCountSummary', { ...payload, pageType }],
    () => (
      getEntityCount(payload, pageType)
    ),
    {
      staleTime: Infinity,
      retry: 1,
      enabled: !!payload && !!pageType && (!!getItemFromLocalStorage(ACCESS_TOKEN_LS_KEY))
    },
  );
}
