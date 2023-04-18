import { startOfToday, startOfYesterday, startOfWeek, endOfWeek, subWeeks, startOfMonth, endOfMonth, subMonths, sub } from 'date-fns'

export const PERFORMANCE_METRICS_FILTERS = {
    mainDashboardFilter: 'Clients',
    options: [
        { key: 'clicks', display: 'Clicks' },
        { key: 'cpc', display: 'CPC' },
        { key: 'cpa', display: 'CPA' },
        { key: 'applies', display: 'Applies' },
        { key: 'cta', display: 'CTA' },
        { key: 'pacing', display: 'Pacing' },
        // { key: 'lowCTA', display: 'Low CTA %' },
    ]
}

export const COMPARE_OPTIONS = [
    {
        keys: ['view_combined_event.Spend', 'sponsored_job_count.sponsored_jobs_count'],
        display: 'Spend vs Jobs',
    },
    // {
    //     keys: ['view_combined_event.Applies', 'sponsored_job_count.sponsored_jobs_count'],
    //     display: 'Applies vs Jobs',
    // },
    // {
    //     keys: ['view_combined_event.Clicks', 'sponsored_job_count.sponsored_jobs_count'],
    //     display: 'Clicks vs Jobs',
    // },
    // {
    //     keys: ['view_combined_event.Spend', 'view_combined_event.CTA'],
    //     display: 'Spend vs CTA',
    // },
    // {
    //     keys: ['view_combined_event.Applies', 'view_combined_event.CTA'],
    //     display: 'Applies vs CTA',
    // },
];

export const PUBLISHER_ANALYSIS_OPTIONS = [
    {
        keys: ['view_combined_event.Spend', 'view_combined_event.CTA'],
        display: 'Spend vs CTA',
    },
    // {
    //     keys: ['view_combined_event.Applies', 'view_combined_event.CTA'],
    //     display: 'Applies vs CTA',
    // },
    // {
    //     keys: ['view_combined_event.Spend', 'view_combined_event.CPA'],
    //     display: 'Spend vs CPA',
    // },
    // {
    //     keys: ['view_combined_event.Applies', 'view_combined_event.CPA'],
    //     display: 'Applies vs CPA',
    // },
    // {
    //     keys: ['view_combined_event.Clicks', 'view_combined_event.CPA'],
    //     display: 'Clicks vs CPA',
    // },
    // {
    //     keys: ['view_combined_event.Spend', 'view_combined_event.CPC'],
    //     display: 'Spend vs CPC',
    // },
    // {
    //     keys: ['view_combined_event.Clicks', 'view_combined_event.CPC'],
    //     display: 'Clicks vs CPC',
    // },
]

export const TRENDS_ANALYSIS_OPTIONS = [
    { key: 'trend_comparison.Spend', display: "Spend" },
    { key: 'trend_comparison.Clicks', display: "Clicks" },
    // { key: 'trend_comparison.Applies', display: "Applies" },
    // { key: 'trend_comparison.Hires', display: "Hires" },
];

export const RATIONAL_DISTRIBUTION_OPTIONS = [
    { key: 'view_tracking_event.Spend', display: "Spend" },
    { key: 'view_tracking_event.Clicks', display: "Clicks" },
    // { key: 'view_tracking_event.Applies', display: "Applies" },
    // { key: 'view_tracking_event.Hires', display: "Hires" },
];

export const DATE_OPTIONS = [
    {
        key: 'today',
        display: 'Today',
        getDateRange: () => {
            return [startOfToday(), null];
        }
    },
    {
        key: 'yesterday',
        display: 'Yesterday',
        getDateRange: () => {
            return [startOfYesterday(), null]
        }
    },
    {
        key: 'this week',
        display: 'This Week',
        getDateRange: () => {
            return [startOfWeek(new Date()), endOfWeek(new Date())]
        }
    },
    {
        key: 'last week',
        display: 'Last week',
        getDateRange: () => {
            const today = new Date();
            const startOfLastWeek = startOfWeek(subWeeks(today, 1));
            const endOfLastWeek = endOfWeek(subWeeks(today, 1));
            return [startOfLastWeek, endOfLastWeek];
        }
    },
    {
        key: 'this month',
        display: 'This month',
        getDateRange: () => {
            return [startOfMonth(new Date()), endOfMonth(new Date())]
        }
    },
    {
        key: 'last month',
        display: 'Last month',
        getDateRange: () => {
            const today = new Date();
            const startOfLastMonth = startOfMonth(subMonths(today, 1));
            const endOfLastMonth = endOfMonth(subMonths(today, 1));
            return [startOfLastMonth, endOfLastMonth];
        }
    },
    {
        key: '30 days',
        display: 'Last 30 days',
        getDateRange: () => {
            const today = new Date();
            const thirtyDaysAgo = sub(today, { days: 30 });
            return [thirtyDaysAgo, today]
        }
    },
    { key: 'custom', display: 'Custom Range' },
];
