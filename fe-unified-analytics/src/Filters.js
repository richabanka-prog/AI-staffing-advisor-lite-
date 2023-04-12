let currentDashboard = null;


export const setupDashboard = (dashboard) => {
    console.log('in setup dashboard')
    currentDashboard = dashboard
}

export const onCompareFilterChange = (option) => {
    console.log('dashboard', currentDashboard)
    if (window.lookerDashboardRef) {
        window.lookerDashboardRef.updateFilters({
            filter: option,
        })
    }
}