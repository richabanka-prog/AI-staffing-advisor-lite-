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
