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
  add,
} from "date-fns";

export const DASHBOARD_MAP = {
  campaign: 'campaign',
  client: 'client',
  jobGroup: 'jobGroup',
  hiringFunnel: {
    title: "Hiring Funnel",
    dashboardKey: "hiringFunnel"
  }
}

export const formatDate = (date, type) => {
  const month =
    date.getMonth() + 1 <= 9 ? `0${date.getMonth() + 1}` : date.getMonth() + 1;
  const day = date.getDate() <= 9 ? `0${date.getDate()}` : date.getDate();
  return `${date.getFullYear()}-${month}-${day} ${type === "start" ? "00:00:00" : "23:59:59"
    }`;
};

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
      "job_count_derived_table.Spend",
      "job_count_derived_table.sponsored_jobs_count",
    ],
    display: "Spend vs Job count",
  },
  // {
  //   keys: ['job_count_derived_table.Applies', 'job_count_derived_table.sponsored_jobs_count'],
  //   display: 'Applies vs Job count',
  // },
  // {
  //   keys: ['job_count_derived_table.Clicks', 'job_count_derived_table.sponsored_jobs_count'],
  //   display: 'Clicks vs Jobs',
  // },
  // {
  //   keys: ['job_count_derived_table.Spend', 'job_count_derived_table.CTA'],
  //   display: 'Spend vs CTA',
  // },
  // {
  //   keys: ['job_count_derived_table.Applies', 'job_count_derived_table.CTA'],
  //   display: 'Applies vs CTA',
  // },
];

export const PUBLISHER_ANALYSIS_OPTIONS = [
  {
    keys: ["publisher_analysis.Spend", "publisher_analysis.CTA"],
    display: "Spend and CTA",
  },
  // {
  //   keys: ['publisher_analysis.Applies', 'publisher_analysis.CTA'],
  //   display: 'Applies and CTA',
  // },
  // {
  //   keys: ['publisher_analysis.Spend', 'publisher_analysis.CPA'],
  //   display: 'Spend and CPA',
  // },
  // {
  //   keys: ['publisher_analysis.Applies', 'publisher_analysis.CPA'],
  //   display: 'Applies and CPA',
  // },
  // {
  //   keys: ['publisher_analysis.Clicks', 'publisher_analysis.CPA'],
  //   display: 'Clicks and CPA',
  // },
  // {
  //   keys: ['publisher_analysis.Spend', 'publisher_analysis.CPC'],
  //   display: 'Spend and CPC',
  // },
  // {
  //   keys: ['publisher_analysis.Clicks', 'publisher_analysis.CPC'],
  //   display: 'Clicks and CPC',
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

export const TIME_DISTRIBUTION_OPTIONS = [
  { targetKey: "spend_percent", valueKey: "rendered", display: "Spend" },
  { targetKey: "clicks_percent", valueKey: "rendered", display: "Clicks" },
  { targetKey: 'applies_percent', valueKey: "rendered", display: "Applies" },
  { targetKey: 'hires_percent', valueKey: "rendered", display: "Hires" },
];

export const TIME_DISTRIBUTION_CONFIG = {
  options: [...TIME_DISTRIBUTION_OPTIONS],
  timeSlotTargetKey: "view_tracking_event_click_meter.time_split",
  timeSlotValueKey: "value"
}

export const DATE_OPTIONS = [
  {
    key: "today",
    display: "Today",
    getDateRange: () => {
      return [startOfToday(), endOfToday()];
    },
    getDateFilterString: () => {
      return `${formatDate(startOfToday(), "start")} to ${formatDate(
        endOfToday(),
        "end"
      )}`;
    },
  },
  {
    key: "yesterday",
    display: "Yesterday",
    getDateRange: () => {
      return [startOfYesterday(), endOfYesterday()];
    },
    getDateFilterString: () => {
      return `${formatDate(startOfYesterday(), "start")} to ${formatDate(
        endOfYesterday(),
        "end"
      )}`;
    },
  },
  {
    key: "this week",
    display: "This Week",
    getDateRange: () => {
      return [startOfWeek(new Date(), { weekStartsOn: 1 }), new Date()];
    },
    getDateFilterString: () => {
      return `${formatDate(
        startOfWeek(new Date(), { weekStartsOn: 1 }),
        "start"
      )} to ${formatDate(new Date(), "end")}`;
    },
  },
  {
    key: "last week",
    display: "Last week",
    getDateRange: () => {
      const today = new Date();
      const startOfLastWeek = startOfWeek(subWeeks(today, 1), {
        weekStartsOn: 1,
      });
      const endOfLastWeek = endOfWeek(subWeeks(today, 1), { weekStartsOn: 1 });
      return [startOfLastWeek, endOfLastWeek];
    },
    getDateFilterString: () => {
      const today = new Date();
      const startOfLastWeek = startOfWeek(subWeeks(today, 1), {
        weekStartsOn: 1,
      });
      const endOfLastWeek = endOfWeek(subWeeks(today, 1), { weekStartsOn: 1 });
      return `${formatDate(startOfLastWeek, "start")} to ${formatDate(
        endOfLastWeek,
        "end"
      )}`;
    },
  },
  {
    key: "this month",
    display: "This month",
    getDateRange: () => {
      return [startOfMonth(new Date()), new Date()];
    },
    getDateFilterString: () => {
      return `${formatDate(startOfMonth(new Date()), "start")} to ${formatDate(
        new Date(),
        "end"
      )}`;
    },
    getDateFilterStringTillEnd: () => {
      return `${formatDate(startOfMonth(new Date()), "start")} to ${formatDate(
        endOfMonth(new Date()),
        "end"
      )}`;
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
      return `${formatDate(startOfLastMonth, "start")} to ${formatDate(
        endOfLastMonth,
        "end"
      )}`;
    },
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
      return `${formatDate(thirtyDaysAgo, "start")} to ${formatDate(
        yesterday,
        "end"
      )}`;
    },
  },
  {
    key: "custom",
    display: "Custom Range",
    getDateRange: () => [null, null],
    getDateFilterString: (range) => {
      if (!range) return "";
      return `${formatDate(range[0], "start")} to ${formatDate(
        range[1],
        "end"
      )}`;
    },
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

export const TABLE_WIDGET_CONFIG = [
  {
    title: 'Publisher',
    dataTargetKey: 'publisher_analysis.publisher',
    dataValueKey: 'value'
  },
  {
    title: 'Spend',
    dataTargetKey: 'publisher_analysis.Spend',
    dataValueKey: 'value',
    formatting: 'currency'
  },
  {
    title: 'CPC',
    dataTargetKey: 'publisher_analysis.CPC',
    dataValueKey: 'value',
    formatting: 'percentage'
  }
]

export const HIRING_FUNNEL_FILTER_CONFIG = {
  title: "Funnel metrics",
  maxSelection: 8,
  groups: [
    {
      name: "Click to apply",
      inputType: "checkbox",
      options: [
        {
          displayValue: "Click",
          dataTargetKey: "view_combined_event.Clicks",
          dataValueKey: "value"
        },
        {
          displayValue: "Apply start",
          dataTargetKey: "view_combined_event.Apply_Starts",
          dataValueKey: "value"
        },
        {
          displayValue: "Signup",
          dataTargetKey: "view_combined_event.Signups",
          dataValueKey: "value"
        },
        {
          displayValue: "Apply finish",
          dataTargetKey: "view_combined_event.Apply_Finish",
          dataValueKey: "value"
        }
      ]
    },
    {
      name: "Apply to hire",
      inputType: "checkbox",
      options: [
        {
          displayValue: "Resume shortlisted",
          dataTargetKey: "view_combined_event.Resume_Shortlisted",
          dataValueKey: "value"
        },
        {
          displayValue: "Call screened",
          dataTargetKey: "view_combined_event.Call_Screened",
          dataValueKey: "value"
        },
        {
          displayValue: "Interview 1",
          dataTargetKey: "view_combined_event.Interview_1",
          dataValueKey: "value"
        },
        {
          displayValue: "Interview 2",
          dataTargetKey: "view_combined_event.Interview_2",
          dataValueKey: "value"
        },
        {
          displayValue: "Offer made",
          dataTargetKey: "view_combined_event.Offers_Made",
          dataValueKey: "value"
        },
        {
          displayValue: "Offer accepted",
          dataTargetKey: "view_combined_event.Offer_Accepted",
          dataValueKey: "value"
        },
        {
          displayValue: "Hires",
          dataTargetKey: "view_combined_event.Hired",
          dataValueKey: "value"
        },
        {
          displayValue: "Joined",
          dataTargetKey: "view_combined_event.Joined",
          dataValueKey: "value"
        }
      ]
    }
  ]
}

export const HIRING_FUNNEL_CONFIG = {
  showTitle: true,
  title: "Hiring funnel",
  viewMore: true,
  dataConfig: [
    {
      title: 'Clicks',
      dataTargetKey: 'view_combined_event.Clicks',
      dataValueKey: 'value'
    },
    {
      title: 'Apply starts',
      dataTargetKey: 'view_combined_event.Apply_Starts',
      dataValueKey: 'value'
    },
    {
      title: 'Applies',
      dataTargetKey: 'view_combined_event.Applies',
      dataValueKey: 'value'
    },
    {
      title: 'Hires',
      dataTargetKey: 'view_combined_event.Hires',
      dataValueKey: 'value'
    },
  ]
}

export const HIRING_FUNNEL_TABLE_CONFIG = [
  {
    title: 'Funnel metric',
    dataTargetKey: 'view_combined_event.Clicks',
    dataValueKey: 'value'
  },
  {
    title: 'Number of events',
    dataTargetKey: 'view_combined_event.Apply_Starts',
    dataValueKey: 'value'
  },
  {
    title: 'Cost per event',
    dataTargetKey: 'view_combined_event.Applies',
    dataValueKey: 'value'
  },
  {
    title: 'Drop from previous stage',
    dataTargetKey: 'view_combined_event.Hires',
    dataValueKey: 'value'
  },
  {
    title: 'Conversion from previous stage',
    dataTargetKey: 'view_combined_event.Hires',
    dataValueKey: 'value'
  },
]