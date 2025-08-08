import { LOOKER_FILTER_KEYS } from "../../../../constants/AppConstants"

export const buildPayload = ({
  filters,
  widgetId
}) => {
  const queryKey = [widgetId, filters]
  const payload = { filters }
  return {
    queryKey,
    payload,
    apiIdentifier: widgetId,
    enabled: !!filters?.entityId && !!filters?.[LOOKER_FILTER_KEYS.ACCOUNT_ID]
  }
}