import { GLOBAL_FILTER_KEYS, PREDICTIVE_ANALYTICS_IDENTIFIERS } from "../../../../constants/AppConstants"

const DETAILED_INSIGHTS_TABLE_WIDGET_IDENTIFIER = "predictive_analytics_table_nested"

export const getDetailedInsightsTableWidgetId = (dashboards) => {
  const predictiveDbs = dashboards?.predictiveAnalytics?.nestedDashboard
  return predictiveDbs?.find(item => item?.widgetId.startsWith(DETAILED_INSIGHTS_TABLE_WIDGET_IDENTIFIER))?.widgetId || ""
}

export const buildPayload = ({
  filters,
  widgetId
}) => {
  const queryKey = [widgetId, filters]
  const productId = PREDICTIVE_ANALYTICS_IDENTIFIERS.apiIdentifierKey
  const payload = { filters }
  return {
    queryKey,
    payload,
    apiIdentifier: widgetId,
    enabled: !!filters?.insightId && !!filters?.[GLOBAL_FILTER_KEYS.ACCOUNT_ID],
    productId,
  }
}
