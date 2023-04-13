export const PERFORMANCE_METRICS_FILTERS = [
    { key: 'all', title: 'All' },
    { key: 'overPacing', title: 'Over Pacing' },
    { key: 'underPacing', title: 'Under Pacing' },
    { key: 'lessClicks', title: 'Less Clicks' },
    { key: 'highCPC', title: 'High CPC' },
    { key: 'lessApplies', title: 'Less Applies' },
    { key: 'highCPA', title: 'High CPA' },
    { key: 'lowCTA', title: 'Low CTA %' },
]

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