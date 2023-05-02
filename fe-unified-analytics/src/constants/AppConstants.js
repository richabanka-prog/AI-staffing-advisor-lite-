import {
  startOfToday,
  startOfYesterday,
  startOfTomorrow,
  startOfWeek,
  endOfWeek,
  endOfToday,
  endOfYesterday,
  subWeeks,
  startOfMonth,
  endOfMonth,
  subMonths,
  sub,
  add
} from "date-fns";

const formatDate = (date, type) => {
  const month = (date.getMonth() + 1) <= 9 ? `0${date.getMonth() + 1}` : date.getMonth() + 1;
  const day = (date.getDate()) <= 9 ? `0${date.getDate()}` : date.getDate();
  return `${date.getFullYear()}-${month}-${day} ${type === 'start' ? '00:00:00' : '23:59:59'}`
}


export const PERFORMANCE_METRICS_FILTERS = {
  mainDashboardFilter: "Clients",
  options: [
    { key: "clicks", display: "Clicks" },
    { key: "cpc", display: "CPC" },
    { key: "cpa", display: "CPA" },
    { key: "applies", display: "Applies" },
    { key: "cta", display: "CTA" },
    { key: "pacing", display: "Pacing" },
    // { key: 'lowCTA', display: 'Low CTA %' },
  ],
};

export const COMPARE_OPTIONS = [
  {
    keys: [
      "view_combined_event.Spend",
      "sponsored_job_count.sponsored_jobs_count",
    ],
    display: "Spend vs Jobs",
  },
  // {
  //   keys: ['view_combined_event.Applies', 'sponsored_job_count.sponsored_jobs_count'],
  //   display: 'Applies vs Jobs',
  // },
  // {
  //   keys: ['view_combined_event.Clicks', 'sponsored_job_count.sponsored_jobs_count'],
  //   display: 'Clicks vs Jobs',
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
    keys: ["view_combined_event.Spend", "view_combined_event.CTA"],
    display: "Spend vs CTA",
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
];

export const TRENDS_ANALYSIS_OPTIONS = [
  { key: "trend_comparison.Spend", display: "Spend" },
  { key: "trend_comparison.Clicks", display: "Clicks" },
  // { key: 'trend_comparison.Applies', display: "Applies" },
  // { key: 'trend_comparison.Hires', display: "Hires" },
];

export const RATIONAL_DISTRIBUTION_OPTIONS = [
  { key: "view_tracking_event.Spend", display: "Spend" },
  { key: "view_tracking_event.Clicks", display: "Clicks" },
  // { key: 'view_tracking_event.Applies', display: "Applies" },
  // { key: 'view_tracking_event.Hires', display: "Hires" },
];

export const DATE_OPTIONS = [
  {
    key: "today",
    display: "Today",
    getDateRange: () => {
      return [startOfToday(), endOfToday()];
    },
    getDateFilterString: () => {
      return `${formatDate(startOfToday(), 'start')} to ${formatDate(endOfToday(), 'end')}`
    }
  },
  {
    key: "yesterday",
    display: "Yesterday",
    getDateRange: () => {
      return [startOfYesterday(), endOfYesterday()];
    },
    getDateFilterString: () => {
      return `${formatDate(startOfYesterday(), 'start')} to ${formatDate(endOfYesterday(), 'end')}`
    }
  },
  {
    key: "this week",
    display: "This Week",
    getDateRange: () => {
      return [startOfWeek(new Date(), { weekStartsOn: 1 }), endOfWeek(new Date(), { weekStartsOn: 1 })];
    },
    getDateFilterString: () => {
      return `${formatDate(startOfWeek(new Date(), { weekStartsOn: 1 }), 'start')} to ${formatDate(endOfWeek(new Date(), { weekStartsOn: 1 }), 'end')}`
    }
  },
  {
    key: "last week",
    display: "Last week",
    getDateRange: () => {
      const today = new Date();
      const startOfLastWeek = startOfWeek(subWeeks(today, 1), { weekStartsOn: 1 });
      const endOfLastWeek = endOfWeek(subWeeks(today, 1), { weekStartsOn: 1 });
      return [startOfLastWeek, endOfLastWeek];
    },
    getDateFilterString: () => {
      const today = new Date();
      const startOfLastWeek = startOfWeek(subWeeks(today, 1), { weekStartsOn: 1 });
      const endOfLastWeek = endOfWeek(subWeeks(today, 1), { weekStartsOn: 1 });
      return `${formatDate(startOfLastWeek, 'start')} to ${formatDate(endOfLastWeek, 'end')}`
    }
  },
  {
    key: "this month",
    display: "This month",
    getDateRange: () => {
      return [startOfMonth(new Date()), endOfMonth(new Date())];
    },
    getDateFilterString: () => {
      return `${formatDate(startOfMonth(new Date()), 'start')} to ${formatDate(endOfMonth(new Date()), 'end')}`
    }
  },
  {
    key: "last month",
    display: "Last month",
    getDateRange: () => {
      const today = new Date();
      const startOfLastMonth = startOfMonth(subMonths(today, 1));
      const endOfLastMonth = endOfMonth(subMonths(today, 1));
      return [startOfLastMonth, endOfLastMonth];
    },
    getDateFilterString: () => {
      const today = new Date();
      const startOfLastMonth = startOfMonth(subMonths(today, 1));
      const endOfLastMonth = endOfMonth(subMonths(today, 1));
      return `${formatDate(startOfLastMonth, 'start')} to ${formatDate(endOfLastMonth, 'end')}`
    }
  },
  {
    key: "30 days",
    display: "Last 30 days",
    getDateRange: () => {
      const yesterday = endOfYesterday();
      const thirtyDaysAgo = sub(yesterday, { days: 30 });
      return [thirtyDaysAgo, yesterday];
    },
    getDateFilterString: () => {
      const yesterday = endOfYesterday();
      const thirtyDaysAgo = sub(yesterday, { days: 30 });
      return `${formatDate(thirtyDaysAgo, 'start')} to ${formatDate(startOfTomorrow(), 'end')}`
    }
  },
  {
    key: "custom",
    display: "Custom Range",
    getDateRange: () => [null, null],
    getDateFilterString: (range) => {
      if (!range) return ''
      return `${formatDate(range[0], 'start')} to ${formatDate(range[1], 'end')}`
    }
  },
];

export const STATUS_OPTIONS = {
  ACTIVE: "ACTIVE",
  INACTIVE: "INACTIVE",
  PAUSED: "PAUSED",
};

export const LOOKER_FILTER_KEYS = {
  AGENCY_ID: "agencyId",
  CLIENT_ID: "clientId",
  CAMPAIGN_ID: "campaignId",
  JOB_GROUP_ID: "jobgroupId",
  DASHBOARD_ID: "dashboardId",
};
