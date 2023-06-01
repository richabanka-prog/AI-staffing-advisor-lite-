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

export const onViewMore = (key) => {
  const eventData = {
    type: "viewMore",
    widget: DASHBOARD_MAP[key]
  }
  console.log("Opening view more for ", key);
  window.parent.parent.postMessage(eventData, "*");
}

export const onFilterChangeInViewMore = (type, payload) => {
  const eventData = {
    type,
    payload
  }
  console.log("Changing filters ", payload);
  window.parent.parent.postMessage(eventData, "*");
}