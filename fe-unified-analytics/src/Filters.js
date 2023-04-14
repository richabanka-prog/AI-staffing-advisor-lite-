let currentDashboard = null;


export const setupDashboard = (dashboard) => {
    console.log('in setup dashboard')
    currentDashboard = dashboard
}

export const onCompareFilterChange = (option) => {
    // console.log('dashboard', window.lookerDashboardRef)
    // console.log('frame', window.frameElement)
    // console.log('window', window)
    console.log('option', option)

    // console.log('parent', window.parent)
    const eventData = {
        'MetricInput': option
    }
    window.parent.parent.postMessage(eventData, '*')
}

export const onPerformanceMetricsFilterChange = (option) => {
    console.log('option', option);
    const eventData = {
        'MetricInput': option
    }
    window.parent.parent.postMessage(eventData, '*')
}

export const onDateFilterChange = (date) => {
    console.log('date', date);
    const eventData = {
        'Date': date
    }
    window.parent.parent.postMessage(eventData, '*')
}