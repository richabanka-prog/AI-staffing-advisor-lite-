import { DASHBOARD_MAP } from "./constants/AppConstants"

export const onPerformanceMetricsFilterChange = (option) => {
  const eventData = {
    type: 'filter',
    payload: {
      'performanceMetricSort': option
    }
  }
  console.log('filter', eventData)
  window.parent.parent.postMessage(eventData, '*')
}

export const onViewMore = () => {
  const eventData = {
    type: "viewMore",
    widget: DASHBOARD_MAP.hiringFunnel
  }
  console.log("Opening hiring funnel view more");
  window.parent.parent.postMessage(eventData, "*");
}
