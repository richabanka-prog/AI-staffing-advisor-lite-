import { useQuery } from 'react-query';

import { getLookerData } from '../services/apis';
import { ACCESS_TOKEN_LS_KEY, LOOKER_ACCESS_TOKEN_LS_KEY } from "../constants/AppConstants"
import { withTracing } from '../utils/helpers';
import { getItemFromLocalStorage } from '../helpers/commonHelper';

export const useFetchWidgetData = (payload, filters, params) => {
  return useQuery(
    ['detailedInsights', { ...filters }],
    () => (
      withTracing(getLookerData, payload, params)
    ),
    {
      staleTime: Infinity,
      retry: 1,
      enabled: !!filters && !!payload && (!!getItemFromLocalStorage(ACCESS_TOKEN_LS_KEY) && !!getItemFromLocalStorage(LOOKER_ACCESS_TOKEN_LS_KEY))
    },
  );
}
