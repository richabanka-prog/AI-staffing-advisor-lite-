import { GLOBAL_FILTER_KEYS, PREDICTIVE_ANALYTICS_IDENTIFIERS } from "../../../../constants/AppConstants"

const DETAILED_INSIGHTS_TABLE_WIDGET_IDENTIFIER = "predictive_analytics_table_nested"
const FUNNEL_BOTTLENECK_WIDGET_IDENTIFIER = "predictive_analytics_funnel_bottleneck_nested"

export const getDetailedInsightsTableWidgetId = (widgets) => {
  return widgets?.find(item => item?.widgetId.startsWith(DETAILED_INSIGHTS_TABLE_WIDGET_IDENTIFIER))?.widgetId || ""
}

export const getFunnelBottleneckWidgetId = (widgets) => {
  return widgets?.find(item => item?.widgetId.startsWith(FUNNEL_BOTTLENECK_WIDGET_IDENTIFIER))?.widgetId || ""
}

export const FUNNEL_BOTTLENECK_CONFIG = {
  showTitle: true,
  title: "Order Funnel Analysis",
  labelKey: "Funnel Metric",
  valueKey: "Funnel Value",
  dropKey: "Drop from previous state",
  overallValueKey: "Healthy Funnel Value",
  overallDropKey: "Healthy Drop from previous state",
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
