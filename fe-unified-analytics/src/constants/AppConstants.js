import {
  startOfToday,
  startOfYesterday,
  startOfWeek,
  endOfWeek,
  endOfToday,
  endOfYesterday,
  subWeeks,
  startOfMonth,
  endOfMonth,
  subMonths,
  sub,
} from "date-fns";

export const UA_PRODUCT_ID = "UNIFIED_ANALYTICS"

export const STRING_SEPARATOR = "$$$"
export const API_CACHE_STALE_TIME = 30000

export const CAMPAIGN_PERFORMANCE_VIEW = "entity_performance"
export const JOB_PERFORMANCE_VIEW = "job_performance"
export const HOME_DASHBOARD_VIEW = "view_combined_event"

export const UNIFIED_ANALYTICS_FEEDBACK_EMAIL = "feedback_ua@joveo.com"

export const LOOKER_USER_ID_KEY = "lookerUserId"
export const EMAIL_LS_KEY = "email"
export const USERNAME_LS_KEY = "username"
export const TIMEZONE_LS_KEY = "timezone"

export const formatDate = (date, type) => {
  const month =
    date.getMonth() + 1 <= 9 ? `0${date.getMonth() + 1}` : date.getMonth() + 1;
  const day = date.getDate() <= 9 ? `0${date.getDate()}` : date.getDate();
  return `${date.getFullYear()}-${month}-${day} ${type === "start" ? "00:00:00" : "23:59:59"
    }`;
};

export const PUBLISHER_FILTERS = ["Publisher name", "Publisher type"]

export const PERFORMANCE_METRICS_SORTS = [
  {
    "key": "All",
    "display": "All"
  },
  {
    "key": "Over pacing",
    "display": "Over Pacing"
  },
  {
    "key": "Under pacing",
    "display": "Under Pacing"
  },
  {
    "key": "Less clicks",
    "display": "Less Clicks"
  },
  {
    "key": "High CPC",
    "display": "High CPC"
  },
  {
    "key": "Less applies",
    "display": "Less Applies"
  },
  {
    "key": "High CPA",
    "display": "High CPA"
  },
  {
    "key": "Low CTA",
    "display": "Low CTA"
  }
]

export const PERFORMANCE_METRICS_LEVELS = [
  { key: "Clients", display: "Clients" },
  { key: "Campaigns", display: "Campaigns" },
  { key: "Jobgroups", display: "Jobgroups" },
]

export const COMPARE_OPTIONS = [
  {
    keys: [
      "job_count_derived_table.Spend_converted",
      "job_count_derived_table.sponsored_jobs_count",
    ],
    display: "Spend vs Job count",
  },
  {
    keys: [
      "job_count_derived_table.Applies",
      "job_count_derived_table.sponsored_jobs_count",
    ],
    display: "Applies vs Job count",
  },
  {
    keys: [
      "job_count_derived_table.Clicks",
      "job_count_derived_table.sponsored_jobs_count",
    ],
    display: "Clicks vs Jobs",
  },
  {
    keys: ["job_count_derived_table.Spend", "job_count_derived_table.CTA"],
    display: "Spend vs CTA",
  },
  {
    keys: ["job_count_derived_table.Applies", "job_count_derived_table.CTA"],
    display: "Applies vs CTA",
  },
];

export const PUBLISHER_ANALYSIS_OPTIONS = [
  {
    keys: ["publisher_analysis.Spend", "publisher_analysis.CTA"],
    display: "Spend and CTA",
  },
  {
    keys: ["publisher_analysis.Applies", "publisher_analysis.CTA"],
    display: "Applies and CTA",
  },
  {
    keys: ["publisher_analysis.Spend", "publisher_analysis.CPA"],
    display: "Spend and CPA",
  },
  {
    keys: ["publisher_analysis.Applies", "publisher_analysis.CPA"],
    display: "Applies and CPA",
  },
  {
    keys: ["publisher_analysis.Clicks", "publisher_analysis.CPA"],
    display: "Clicks and CPA",
  },
  {
    keys: ["publisher_analysis.Spend", "publisher_analysis.CPC"],
    display: "Spend and CPC",
  },
  {
    keys: ["publisher_analysis.Clicks", "publisher_analysis.CPC"],
    display: "Clicks and CPC",
  },
];

export const TREND_ANALYSIS_OPTIONS = {
  metrics: [
    { key: "entity_performance.spend_converted", display: "Spend" },
    { key: "entity_performance.clicks", display: "Clicks" },
    { key: 'entity_performance.applies', display: "Applies" },
    { key: 'entity_performance.hires', display: "Hires" },
    { key: 'entity_performance.CTA', display: "CTA" },
    { key: 'entity_performance.CPC', display: "CPC" },
    { key: 'entity_performance.CPA', display: "CPA" },
  ],
  period: [
    {
      display: "Preceding period (Match day of week)",
      value: "ppmdw"
    },
    {
      display: "Same period last year (Match day of week)",
      value: "spmdw"
    },
    {
      display: "Preceding period",
      value: "pp"
    },
    {
      display: "Same period last year",
      value: "sp"
    },
  ]
}

export const GEOGRAPHIC_DISTRIBUTION_OPTIONS = [
  {
    targetKey: "view_normalised_tracking_event.spend_converted",
    valueKey: "value",
    display: "Spend",
  },
  {
    targetKey: "view_normalised_tracking_event.clicks",
    valueKey: "value",
    display: "Clicks",
  },
  {
    targetKey: "view_normalised_tracking_event.applies",
    valueKey: "value",
    display: "Applies",
  },
  {
    targetKey: "view_normalised_tracking_event.hires",
    valueKey: "value",
    display: "Hires",
  },
];

export const SOURCE_WISE_OPTIONS = [
  {
    targetKey: "entity_performance.clicks",
    valueKey: "value",
    display: "Clicks",
  },
  {
    targetKey: "entity_performance.applies",
    valueKey: "value",
    display: "Applies",
  },
  {
    targetKey: "entity_performance.hires",
    valueKey: "value",
    display: "Hires",
  },
]

export const TIME_DISTRIBUTION_OPTIONS = [
  { targetKey: "combined_view.spend_converted", valueKey: "value", display: "Spend" },
  { targetKey: "combined_view.clicks", valueKey: "value", display: "Clicks" },
  { targetKey: "combined_view.applies", valueKey: "value", display: "Applies" },
  { targetKey: "combined_view.hires", valueKey: "value", display: "Hires" },
];

export const PERFORMANCE_METRICS_CONFIG = {
  title: "Performance breakdown",
  showTitle: true,
  view: "entity_performance",
  levelSelection: true,
  levelOptions: PERFORMANCE_METRICS_LEVELS,
  sortSelection: true,
  sortOptions: PERFORMANCE_METRICS_SORTS,
  filterTargets: [
    {
      name: "sort",
      target: "entity_performance.sort_by",
      value: "value"
    },
    {
      name: "date",
      target: "entity_performance.event_publisher_date",
      value: "value"
    },
    {
      name: "level",
      target: "entity_performance.entity_parameter",
      value: "value"
    },
    {
      name: "agencyId",
      target: "entity_performance.agency_id",
      value: "value"
    },
    {
      name: "clientId",
      target: "entity_performance.client_id",
      value: "value"
    },
    {
      name: "campaignId",
      target: "entity_performance.campaign_id",
      value: "value"
    },
    {
      name: "jobgroupId",
      target: "entity_performance.job_group_id",
      value: "value"
    }
  ],
  sortFilterKey: "entity_performance.sort_by",
  levelFilterKey: "entity_performance.entity_parameter"
}

export const TIME_DISTRIBUTION_CONFIG_HOME = {
  showTitle: true,
  title: "Time distribution on",
  optionSelection: true,
  viewMore: true,
  options: [...TIME_DISTRIBUTION_OPTIONS],
  timeSlotTargetKey: "combined_view.time_split",
  timeSlotValueKey: "value",
};

export const GEOGRAPHIC_DISTRIBUTION_CONFIG_HOME = {
  showTitle: true,
  title: "Geographic distribution on",
  optionSelection: true,
  countrySelection: true,
  countryTargetKey: "view_normalised_tracking_event.joveo_country",
  stateTargetKey: "view_normalised_tracking_event.joveo_state",
  hcTargetKey: "view_normalised_tracking_event.hc_key",
  hcValueKey: "value",
  viewMore: true,
  options: [...GEOGRAPHIC_DISTRIBUTION_OPTIONS],
};

const MONTH_DATE_FILTER_STRING = `${formatDate(
  startOfMonth(new Date()),
  "start"
)} to ${formatDate(endOfMonth(new Date()), "end")}`;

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
    getDateFilterStringTillEnd: () => MONTH_DATE_FILTER_STRING,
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
  CURRENCY_RATE: "currencyRate",
  DATE: "Date",
  DATE_PROJECTED_SPEND: "dateProjectedSpend",
  CUSTOM_DASHBOARD: "isCustomDashboard",
  FILTER_ID: "filterId",
  EXCHANGE_VISIBILITY: "exchangeVisibility"
};

export const UNITS_CONFIG = [
  {
    name: "spend",
    type: "currency",
  },
  {
    name: "cta",
    type: "percentage",
  },
  {
    name: "cpc",
    type: "currency",
  },
  {
    name: "cpa",
    type: "currency",
  },
  {
    name: "cph",
    type: "currency",
  },
  {
    name: "ath",
    type: "percentage"
  }
];

export const HIRING_FUNNEL_CONFIG_HOME = {
  showTitle: true,
  title: "Hiring funnel",
  viewMore: true,
  viewMoreDbKey: "hiringFunnel",
  dataConfig: {
    titleTargetKey: "hiring_funnel.metric",
    titleValueKey: "value",
    statTargetKey: "hiring_funnel.value",
    statValueKey: "value",
    dropTargetKey: "drop_from_previous",
    dropValueKey: "rendered",
  },
};

export const COMPARE_CONFIG_HOME = {
  options: [...COMPARE_OPTIONS],
  showTitle: true,
  title: "Compare",
  optionSelection: true,
  plotRatio: true,
  legends: false,
  viewMore: true,
  viewMoreDbKey: "comparisonAnalysis",
  xAxisKey: "job_count_derived_table.event_publisher_date",
  xAxisKeyType: "date",
  multiColor: false,
};

export const TABLE_WIDGET_CONFIG = {
  pagination: false,
  fillEmptyRows: true,
  dynamicRows: true,
  dynamicColumns: false,
  columns: [
    {
      title: "Publisher",
      dataTargetKey: "publisher_analysis.publisher",
      dataValueKey: "value",
    },
    {
      title: "Spend",
      dataTargetKey: "publisher_analysis.Spend",
      dataValueKey: "value",
      formatting: "currency",
    },
    {
      title: "CPC",
      dataTargetKey: "publisher_analysis.CPC",
      dataValueKey: "value",
      formatting: "percentage",
    },
  ],
};

export const HIRING_FUNNEL_FILTER_CONFIG = {
  title: "Funnel metrics",
  inputType: "checkbox",
  maxSelection: 8,
  selectionText: "Maximum selection : 8",
  combineFilterValues: true,
  getInitFiltersFromData: true,
  updateFilterOnLoad: true,
  metricTargetKey: "filter_data.attributes",
  metricValueKey: "value",
  filterTargetKey: "filter_data.keys",
  filterValueKey: "value",
  filtersToUpdate: [
    {
      name: "statSelection",
    },
  ],
};

export const HIRING_FUNNEL_CONFIG_VIEW_MORE = {
  showTitle: true,
  title: "Hiring funnel",
  viewMore: false,
  dataConfig: {
    titleTargetKey: "view_more_hiring_funnel.attribute",
    titleValueKey: "value",
    statTargetKey: "view_more_hiring_funnel.attribute_values",
    statValueKey: "value",
    dropTargetKey: "drop_from_previous",
    dropValueKey: "rendered",
  },
};

export const HIRING_FUNNEL_TABLE_CONFIG = {
  pagination: false,
  fillEmptyRows: true,
  maxRows: 8,
  dynamicRows: true,
  dynamicColumns: false,
  currencyTargetKey: "hiring_funnel.currency",
  currencyValueKey: "value",
  columns: [
    {
      title: "Funnel metric",
      dataTargetKey: "hiring_funnel.metric",
      dataValueKey: "value",
    },
    {
      title: "Number of events",
      dataTargetKey: "hiring_funnel.value",
      dataValueKey: "value",
      type: "number"
    },
    {
      title: "Cost per event",
      dataTargetKey: "cost_per_event",
      dataValueKey: "value",
      type: "currency",
    },
    {
      title: "Drop from previous stage",
      dataTargetKey: "drop_from_previous",
      dataValueKey: "rendered",
      type: "percentage"
    },
    {
      title: "Conversion from previous stage",
      dataTargetKey: "conversion_from_prev",
      dataValueKey: "rendered",
      type: "percentage"
    },
  ],
};

export const PUBLISHER_ANALYSIS_CONFIG_HOME = {
  showTitle: true,
  title: "Publisher comparison on",
  viewMore: true,
  viewMoreDbKey: "publisherAnalysis",
  optionSelection: true,
  publisherTargetKey: "publisher_analysis.publisher",
  publisherValueKey: "value",
  options: [
    {
      keys: ["publisher_analysis.Spend_converted", "publisher_analysis.CTA"],
      label: "Spend and CTA",
      display: ["Spend", "CTA"],
    },
    {
      keys: ["publisher_analysis.Applies", "publisher_analysis.CTA"],
      label: "Applies and CTA",
      display: ["Applies", "CTA"],
    },
    {
      keys: ["publisher_analysis.Spend_converted", "publisher_analysis.CPA_Converted"],
      label: "Spend and CPA",
      display: ["Spend", "CPA"],
    },
    {
      keys: ["publisher_analysis.Applies", "publisher_analysis.CPA_Converted"],
      label: "Applies and CPA",
      display: ["Applies", "CPA"],
    },
    {
      keys: ["publisher_analysis.Clicks", "publisher_analysis.CPA_Converted"],
      label: "Clicks and CPA",
      display: ["Clicks", "CPA"],
    },
    {
      keys: [
        "publisher_analysis.Spend_converted",
        "publisher_analysis.CPC_Converted",
      ],
      label: "Spend and CPC",
      display: ["Spend", "CPC"],
    },
    {
      keys: ["publisher_analysis.Clicks", "publisher_analysis.CPC_Converted"],
      label: "Clicks and CPC",
      display: ["Clicks", "CPC"],
    },
  ],
};

export const COMPARE_CONFIG_PUBLISER_VIEW_MORE = {
  showTitle: false,
  optionSelection: false,
  plotRatio: false,
  legends: true,
  viewMore: false,
  xAxisKey: "view_combined_event.final_publisher_name",
  xAxisKeyType: "string",
  multiColor: true,
  dataColumns: [
    {
      dataTargetKey:
        "view_combined_event.publisher_analysis_dimension_details_1",
      dataValueKey: "value",
    },
    {
      dataTargetKey:
        "view_combined_event.publisher_analysis_dimension_details_2",
      dataValueKey: "value",
    },
  ],
  filters: [
    {
      dataTargetKey:
        "view_combined_event.publisher_analysis_parameter_details_1",
      dataValueKey: "value",
    },
    {
      dataTargetKey:
        "view_combined_event.publisher_analysis_parameter_details_2",
      dataValueKey: "value",
    },
  ],
};

export const PUBLISHER_ANALYSIS_FILTER_CONFIG = {
  title: "Performance metrics",
  maxSelection: 2,
  selectionText: "Select any 2 metrics",
  selectMax: true,
  inputType: "checkbox",
  metricTargetKey: "filter_data.attributes",
  metricValueKey: "value",
  filterTargetKey: "filter_data.keys",
  filterValueKey: "value",
  filtersToUpdate: [
    {
      name: "statsDisplayParameter1",
    },
    {
      name: "statsDisplayParameter2",
    },
  ],
  defaultFilters: [
    {
      name: "Applies",
    },
    {
      name: "Clicks",
    },
  ],
};

export const PUBLISHER_ANALYSIS_TABLE_CONFIG = {
  pagination: false,
  fillEmptyRows: true,
  dynamicColumns: true,
  dynamicRows: false,
  currencyTargetKey: "view_combined_event.currency",
  currencyValueKey: "value",
  columns: [
    {
      title: "Publisher",
      dataTargetKey: "view_combined_event.final_publisher_name",
      dataValueKey: "value",
    },
    {
      title: "$$1",
      dataTargetKey:
        "view_combined_event.publisher_analysis_dimension_details_1",
      dataValueKey: "value",
      type: "number"
    },
    {
      title: "$$2",
      dataTargetKey:
        "view_combined_event.publisher_analysis_dimension_details_2",
      dataValueKey: "value",
      type: "number"
    },
    {
      title: "$$1 vs $$2 ratio",
      dataTargetKey: "ratio",
      dataValueKey: "value",
      type: "number"
    },
  ],
  lookerFilters: [
    {
      name: "view_combined_event.publisher_analysis_parameter_details_1",
    },
    {
      name: "view_combined_event.publisher_analysis_parameter_details_2",
    },
  ],
  units: [...UNITS_CONFIG],
};

export const COMPARE_VIEW_MORE_CONFIG = {
  showTitle: false,
  title: "Compare",
  optionSelection: false,
  plotRatio: true,
  legends: true,
  viewMore: false,
  xAxisKey: "view_combined_event_view_more.event_publisher_date",
  xAxisKeyType: "date",
  multiColor: false,
  dataColumns: [
    {
      dataTargetKey:
        "view_combined_event_view_more.compare_analysis_dimension_1",
      dataValueKey: "value",
    },
    {
      dataTargetKey:
        "view_combined_event_view_more.compare_analysis_dimension_2",
      dataValueKey: "value",
    },
  ],
};

export const COMPARE_FILTER_CONFIG = {
  title: "Performance Metrics",
  maxSelection: 2,
  selectionText: "Select any 2 metrics",
  selectMax: true,
  inputType: "checkbox",
  metricTargetKey: "filter_data.attributes",
  metricValueKey: "value",
  filterTargetKey: "filter_data.attributes",
  filterValueKey: "value",
  filtersToUpdate: [
    {
      name: "statsDisplayParameter1",
    },
    {
      name: "statsDisplayParameter2",
    },
  ],
  defaultFilters: [
    {
      name: "Applies",
    },
    {
      name: "Clicks",
    },
  ],
};

export const COMPARE_TABLE_CONFIG = {
  pagination: true,
  fillEmptyRows: true,
  dynamicColumns: true,
  dynamicRows: false,
  currencyTargetKey: "view_combined_event_view_more.currency",
  currencyValueKey: "value",
  columns: [
    {
      title: "Date",
      dataTargetKey: "view_combined_event_view_more.event_publisher_date",
      dataValueKey: "value",
    },
    {
      title: "$$1",
      dataTargetKey:
        "view_combined_event_view_more.compare_analysis_dimension_1",
      dataValueKey: "value",
      type: "number"
    },
    {
      title: "$$2",
      dataTargetKey:
        "view_combined_event_view_more.compare_analysis_dimension_2",
      dataValueKey: "value",
      type: "number"
    },
    {
      title: "$$1 vs $$2 ratio",
      dataTargetKey: "ratio",
      dataValueKey: "value",
      type: "number"
    },
  ],
  lookerFilters: [
    {
      name: "view_combined_event_view_more.compare_analysis_parameter_1",
    },
    {
      name: "view_combined_event_view_more.compare_analysis_parameter_2",
    },
  ],
  units: [...UNITS_CONFIG],
};

export const TIME_DISTRIBUTION_CONFIG_VIEW_MORE = {
  showTitle: false,
  title: "Time distribution on",
  optionSelection: false,
  viewMore: false,
  timeSlotTargetKey: "combined_view.time_split",
  timeSlotValueKey: "value",
  metricTargetKey: "combined_view.dimension_1",
  metricValueKey: "value",
  lookerFilterKey: "popover.parameter_1"
};

export const TIME_DISTRIBUTION_METRICS_FILTER_CONFIG = {
  title: "Performance metrics",
  inputType: "radio",
  metricTargetKey: "filter_data.attributes",
  metricValueKey: "value",
  filterTargetKey: "filter_data.keys",
  filterValueKey: "value",
  filtersToUpdate: [
    {
      name: "statsDisplayParameter",
    },
  ],
  defaultFilters: [
    {
      name: "Spend",
    },
  ],
};

export const TIME_DISTRIBUTION_TABLE_CONFIG = {
  pagination: false,
  fillEmptyRows: true,
  dynamicRows: false,
  dynamicColumns: false,
  dataTargetColumn: "combined_view.dimension_1",
  titleKey: "combined_view.dimension_selected",
  currencyTargetKey: "combined_view.currency",
  currencyValueKey: "value",
  columns: [
    {
      title: "Time vs Day",
      dataTargetKey: "combined_view.time_split",
      dataValueKey: "value",
    },
    {
      title: "Sunday",
      dataTargetKey: "Sunday|FIELD|6",
      dataValueKey: "value",
      applyPrefix: true,
      type: "number"
    },
    {
      title: "Monday",
      dataTargetKey: "Monday|FIELD|0",
      dataValueKey: "value",
      applyPrefix: true,
      type: "number"
    },
    {
      title: "Tuesday",
      dataTargetKey: "Tuesday|FIELD|1",
      dataValueKey: "value",
      applyPrefix: true,
      type: "number"
    },
    {
      title: "Wednesday",
      dataTargetKey: "Wednesday|FIELD|2",
      dataValueKey: "value",
      applyPrefix: true,
      type: "number"
    },
    {
      title: "Thursday",
      dataTargetKey: "Thursday|FIELD|3",
      dataValueKey: "value",
      applyPrefix: true,
      type: "number"
    },
    {
      title: "Friday",
      dataTargetKey: "Friday|FIELD|4",
      dataValueKey: "value",
      applyPrefix: true,
      type: "number"
    },
    {
      title: "Saturday",
      dataTargetKey: "Saturday|FIELD|5",
      dataValueKey: "value",
      applyPrefix: true,
      type: "number"
    },
  ],
  units: [...UNITS_CONFIG],
};

export const GEOGRAPHIC_DISTRIBUTION_METRICS_FILTER_CONFIG = {
  title: "Performance metrics",
  inputType: "radio",
  metricTargetKey: "filter_data.attributes",
  metricValueKey: "value",
  filterTargetKey: "filter_data.keys",
  filterValueKey: "value",
  filtersToUpdate: [
    {
      name: "statsDisplayParameter",
    },
  ],
  defaultFilters: [
    {
      name: "Spend",
    },
  ],
};

export const GEOGRAPHIC_DISTRIBUTION_CONFIG_VIEW_MORE = {
  showTitle: false,
  title: "Geographic distribution on",
  optionSelection: false,
  countrySelection: false,
  countryTargetKey: "view_normalised_tracking_event.joveo_country",
  countryValueKey: "value",
  stateTargetKey: "view_normalised_tracking_event.joveo_state",
  stateValueKey: "value",
  hcTargetKey: "view_normalised_tracking_event.hc_key",
  hcValueKey: "value",
  metricTargetKey: "view_normalised_tracking_event.dimension_1",
  metricValueKey: "value",
  countryFilter: true,
  lookerFilters: [
    {
      key: "country",
      filterTargetKey: "view_normalised_tracking_event.joveo_country",
      filterValueKey: "value",
    },
  ],
  filtersToUpdate: [
    {
      name: "countryFilter",
    },
  ],
  viewMore: false,
};

export const GEOGRAPHIC_DISTRIBUTION_TABLE_CONFIG = {
  pagination: false,
  fillEmptyRows: true,
  dynamicColumns: true,
  dynamicRows: false,
  currencyTargetKey: "view_normalised_tracking_event.currency",
  currencyValueKey: "value",
  columns: [
    {
      title: "State",
      dataTargetKey: "view_normalised_tracking_event.joveo_state",
      dataValueKey: "value",
    },
    {
      title: "$$1",
      dataTargetKey: "view_normalised_tracking_event.dimension_1",
      dataValueKey: "value",
      type: "number"
    },
  ],
  lookerFilters: [
    {
      name: "view_normalised_tracking_event.rational_distribution_parameter",
    },
  ],
  units: [...UNITS_CONFIG],
};

export const JOB_COMPENSATION_CONFIG_HOME = {
  showTitle: true,
  title: "Compensations",
  viewMore: true,
  viewMoreDbKey: "jobCompensation",
  viewMorePageTitle: 'Job compensation'
};

export const JOB_COMPENSATION_FILTER_CONFIG = {
  title: "Compensation by",
  inputType: "radio",
  metricTargetKey: "filter_data.attributes",
  metricValueKey: "value",
  filterTargetKey: "filter_data.keys",
  filterValueKey: "value",
  showBetaFeature: true,
  betaText: ["We are improving the way to calculate jobs compensation. If you have any feedback to share, ", "Click here"],
  filtersToUpdate: [
    {
      name: "selectDimension",
    },
  ],
  defaultFilters: [
    {
      name: "Category",
    },
  ],
};

export const JOB_COMPENSATION_TABLE_CONFIG = {
  pagination: false,
  fillEmptyRows: true,
  maxRows: 8,
  dynamicColumns: true,
  dynamicRows: false,
  currencyTargetKey: "inbound_norm_jobs.currency",
  currencyValueKey: "value",
  columns: [
    {
      title: "Job title",
      dataTargetKey: "inbound_norm_jobs.job_title",
      dataValueKey: "value",
    },
    {
      title: "$$1",
      dataTargetKey: "inbound_norm_jobs.selected_dimension",
      dataValueKey: "value",
    },
    {
      title: "Compensation",
      dataTargetKey: "inbound_norm_jobs.avg_compensation",
      dataValueKey: "value",
      type: "annualCompensation",
    },
    {
      title: "Median Market rate",
      dataTargetKey: "inbound_norm_jobs.avg_median_market_rate",
      dataValueKey: "value",
      type: "annualCompensation"
    },
    {
      title: "Difference from median",
      dataTargetKey: "inbound_norm_jobs.difference_from_median",
      dataValueKey: "rendered",
      type: "compensationDifference"
    },
    {
      title: "Distribution",
      type: "link",
      dataTargetKey: "inbound_norm_jobs.avg_compensation",
      dataValueKey: "value",
    },
  ],
  lookerFilters: [
    {
      name: "inbound_norm_jobs.select_dimension",
    },
  ],
  search: true,
  searchPlaceholder: 'Search by ',
  searchFields: [
    {
      dataTargetKey: "inbound_norm_jobs.job_title",
      dataValueKey: "value",
      title: 'Job Title'
    },
  ]
};

export const JOB_COMPENSATION_COMPARE_VIEW_MORE_CONFIG = {
  showTitle: true,
  title: "Compensation by $$1",
  optionSelection: false,
  legends: true,
  dimensionKey: 'inbound_norm_jobs.selected_dimension',
  dataColumns: [
    {
      name: "Paying more than market",
      color: "#64B4F6",
      key: "inbound_norm_jobs.paying_more_than_market",
    },
    {
      name: "Normal range",
      color: "#87C88C",
      key: "inbound_norm_jobs.paying_in_range_of_market",
    },
    {
      name: "Paying less than market",
      color: "#F8B788",
      key: "inbound_norm_jobs.paying_less_than_market",
    },
    {
      name: "No salary data",
      color: "#DBDBDB",
      key: "inbound_norm_jobs.jobs_without_salary_data",
    },
  ],
  viewMore: false,
  xAxisKey: "inbound_norm_jobs.selected_dimension",
  xAxisKeyType: "string",
  yAxisTitle: '% of jobs',
  lookerFilters: [
    {
      key: "entity",
      filterTargetKey: "inbound_norm_jobs.select_dimension",
      filterValueKey: "value",
    },
  ],
};

export const JOB_COMPENSATION_COMPENSATION_VS_PERFORMANCE_VIEW_MORE_CONFIG = {
  showTitle: true,
  title: "Compensation vs Performance",
  viewMore: false,
  multipleDropdowns: true,
  publisherTargetKey: "publisher_analysis.publisher",
  publisherValueKey: "value",
  optionSelection: true,
  addTotalRowInData: true,
  isJobPerformancePieChart: true,
  jobCountKey: 'inbound_norm_jobs_and_stats.count',
  valueKey2: 'value2',
  dimensionKey: 'inbound_norm_jobs_and_stats.selected_dimension',
  filterTargetKey: 'inbound_norm_jobs_and_stats.select_dimension',
  filterValueKey: 'value',
  legends: [
    {
      name: "Paying more than market",
      color: "#64B4F6",
      key: "inbound_norm_jobs_and_stats.paying_more_than_market",
    },
    {
      name: "Normal range",
      color: "#87C88C",
      key: "inbound_norm_jobs_and_stats.paying_in_range_of_market",
    },
    {
      name: "Paying less than market",
      color: "#F8B788",
      key: "inbound_norm_jobs_and_stats.paying_less_than_market",
    },
    {
      name: "No salary data",
      color: "#DBDBDB",
      key: "inbound_norm_jobs_and_stats.jobs_without_salary_data",
    },
  ],
  isInitialDropdown: true,
  selectAllOptionNames: {
    'Category': 'All Categories',
    'City': 'All Cities',
    'Country': 'All Countries',
    'State': 'All States',
    'Campaign': 'All Campaigns',
    'Job group': 'All Job Groups'
  },
  options: [
    {
      key: "inbound_norm_jobs_and_stats.CPA",
      label: "CPA",
      display: "CPA",
    },
    {
      key: "inbound_norm_jobs_and_stats.CPC",
      label: "CPC",
      display: "CPC",
    },
    {
      key: "inbound_norm_jobs_and_stats.CTA",
      label: "CTA%",
      display: "CTA%",
    },
  ],
};

export const SOURCE_WISE_CONFIG_HOME = {
  showTitle: true,
  title: "Source-wise distribution on cumulative",
  optionSelection: true,
  viewMore: true,
  dateKey: "entity_performance.event_published_date",
  viewMoreDbKey: "sourceWise",
  options: [...SOURCE_WISE_OPTIONS],
}

export const SOURCE_WISE_VIEW_MORE_COMPARE_CONFIG = {
  showTitle: false,
  optionSelection: false,
  plotRatio: false,
  legends: false,
  viewMore: false,
  xAxisKey: "combined_view.dynamic_dimension",
  xAxisKeyType: "string",
  multiColor: false,
  dataColumns: [
    {
      dataTargetKey: "combined_view.dimension_1",
      dataValueKey: "value",
    }
  ],
};

export const SOURCE_WISE_TABLE_CONFIG = {
  pagination: false,
  fillEmptyRows: true,
  dynamicColumns: true,
  dynamicRows: false,
  columns: [
    {
      title: "$$1",
      dataTargetKey: "combined_view.dynamic_dimension",
      dataValueKey: "value",
    },
    {
      title: "$$2",
      dataTargetKey: "combined_view.dimension_1",
      dataValueKey: "value",
      type: "number"
    },
  ],
  lookerFilters: [
    {
      name: "combined_view.compare_by",
    },
    {
      name: "combined_view.parameter_1",
    }
  ],
  units: [...UNITS_CONFIG],
}

export const SOURCE_WISE_FILTER_CONFIG = {
  title: "",
  inputType: "radio",
  metricTargetKey: "filter_data.attributes",
  metricValueKey: "value",
  filterTargetKey: "filter_data.keys",
  filterValueKey: "value",
  groupSeparator: true,
  groupedFilters: true,
  filtersToUpdate: [
    {
      name: "source",
    },
    {
      name: "compareBy",
    },
    {
      name: "metric",
    },
  ],
  defaultFilters: [
    {
      name: "Joveo",
    },
    {
      name: "Campaign",
    },
    {
      name: "Clicks",
    }
  ],
};

export const OVERVIEW_CONFIG = {
  showTitle: true,
  title: "Overview",
  metrics: [
    {
      title: "Spend",
      metricTargetKey: "entity_performance.spend_converted",
      metricValueKey: "value",
      diffTargetKey: "Spend_converted_diff",
      diffValueKey: "rendered"
    },
    {
      title: "CPC",
      metricTargetKey: "entity_performance.CPC",
      metricValueKey: "value",
      diffTargetKey: "CPC_converted_diff",
      diffValueKey: "rendered"
    },
    {
      title: "CPA",
      metricTargetKey: "entity_performance.CPA",
      metricValueKey: "value",
      diffTargetKey: "CPA_converted_diff",
      diffValueKey: "rendered"
    },
    {
      title: "CPH",
      metricTargetKey: "entity_performance.CPH",
      metricValueKey: "value",
      diffTargetKey: "CPH_converted_diff",
      diffValueKey: "rendered"
    }
  ],
}

export const TREND_ANALYSIS_CONFIG = {
  showTitle: true,
  title: "Period over period comparison on",
  optionSelection: true,
  periodSelection: false,
  dateTargetKey: "entity_performance.event_publisher_date",
  dateValueKey: "value",
  periodTargetKey: "entity_performance.prev_current",
  periodValueKey: "value",
  modifiedDateTargetKey: "entity_performance.modified_date",
  modifiedDateValueKey: "value",
  periodFilterTargetKey: "entity_performance.period_selection",
  periodFilterValueKey: "value",
  dateFilterTargetKey: "entity_performance.trend_period_filter",
  dateFilterValueKey: "value",
  periodUpdateFilter: "entity_performance.period_selection",
  options: TREND_ANALYSIS_OPTIONS
}

export const SPEND_PREDICTION_CONFIG = {
  showTitle: true,
  title: "Spend analysis",
  dateTargetKey: "entity_performance.event_publisher_date",
  dateValueKey: "value",
  budgetTargetKey: "budget",
  budgetValueKey: "value",
  identifierTargetKey: "date_difference",
  identifierValueKey: "value",
  metricTargetKey: "final_spend_calc",
  metricValueKey: "value",
  shouldDisplayBudget: true,
  dateFilterTargetKey: "entity_performance.event_publisher_date",
  dateFilterValueKey: "value",
}

export const CURRENCY_KEYS = {
  DOLLAR: "usd",
  EURO: "eur",
  POUND: "gbp",
  CANADIAN_DOLLAR: "cad",
  SWISS_FRANC: "chf",
  AUSTRALIAN_DOLLAR: "aud",
  INDIAN_RUPEE: "inr",
  SINGAPORE_DOLLAR: "sgd",
  MEXICAN_PESO: "mxn",
  BRAZILLIAN_REAL: "brl",
};

export const CURRENCY_SIGNS = {
  DOLLAR: "$",
  EURO: "€",
  POUND: "£",
  CANADIAN_DOLLAR: "C$",
  SWISS_FRANC: "CHF",
  AUSTRALIAN_DOLLAR: "A$",
  INDIAN_RUPEE: "₹",
  SINGAPORE_DOLLAR: "S$",
  MEXICAN_PESO: "Mex$",
  BRAZILLIAN_REAL: "R$",
};

export const CURRENCY_KEY_TO_SIGN_MAP = {
  [CURRENCY_KEYS.DOLLAR]: CURRENCY_SIGNS.DOLLAR,
  [CURRENCY_KEYS.EURO]: CURRENCY_SIGNS.EURO,
  [CURRENCY_KEYS.POUND]: CURRENCY_SIGNS.POUND,
  [CURRENCY_KEYS.CANADIAN_DOLLAR]: CURRENCY_SIGNS.CANADIAN_DOLLAR,
  [CURRENCY_KEYS.SWISS_FRANC]: CURRENCY_SIGNS.SWISS_FRANC,
  [CURRENCY_KEYS.AUSTRALIAN_DOLLAR]: CURRENCY_SIGNS.AUSTRALIAN_DOLLAR,
  [CURRENCY_KEYS.INDIAN_RUPEE]: CURRENCY_SIGNS.INDIAN_RUPEE,
  [CURRENCY_KEYS.SINGAPORE_DOLLAR]: CURRENCY_SIGNS.SINGAPORE_DOLLAR,
  [CURRENCY_KEYS.MEXICAN_PESO]: CURRENCY_SIGNS.MEXICAN_PESO,
  [CURRENCY_KEYS.BRAZILLIAN_REAL]: CURRENCY_SIGNS.BRAZILLIAN_REAL,
};

export const CURRENCY_SIGN_TO_KEY_MAP = {
  [CURRENCY_SIGNS.DOLLAR]: CURRENCY_KEYS.DOLLAR,
  [CURRENCY_SIGNS.EURO]: CURRENCY_KEYS.EURO,
  [CURRENCY_SIGNS.POUND]: CURRENCY_KEYS.POUND,
  [CURRENCY_SIGNS.CANADIAN_DOLLAR]: CURRENCY_KEYS.CANADIAN_DOLLAR,
  [CURRENCY_SIGNS.SWISS_FRANC]: CURRENCY_KEYS.SWISS_FRANC,
  [CURRENCY_SIGNS.AUSTRALIAN_DOLLAR]: CURRENCY_KEYS.AUSTRALIAN_DOLLAR,
  [CURRENCY_SIGNS.INDIAN_RUPEE]: CURRENCY_KEYS.INDIAN_RUPEE,
  [CURRENCY_SIGNS.SINGAPORE_DOLLAR]: CURRENCY_KEYS.SINGAPORE_DOLLAR,
  [CURRENCY_SIGNS.MEXICAN_PESO]: CURRENCY_KEYS.MEXICAN_PESO,
  [CURRENCY_SIGNS.BRAZILLIAN_REAL]: CURRENCY_KEYS.BRAZILLIAN_REAL,
};

export const PUBLISHER_TYPES = [
  { id: 6, name: "Organic", value: "Organic" },
  { id: 2, name: "CPC", value: "CPC" },
  { id: 7, name: "CPA", value: "CPA" },
  { id: 4, name: "Target CPA", value: "TARGET_CPA" },
  { id: 8, name: "Flat CPC", value: "FLAT_CPC" },
  { id: 9, name: "Flat CPH", value: "FLAT_CPH" },
  { id: 1, name: "Job Slots", value: "CPS" },
  { id: 3, name: "Job Postings", value: "CPJ" },
  { id: 5, name: "Pay per posting", value: "PPP" },
]

export const EXPANSIONS_TYPES = [
  { id: 6, name: "All", value: "" },
  { id: 2, name: "Expanded", value: "Expanded" },
  { id: 7, name: "Not expanded", value: "Not expanded" },
]

export const HOME_ADVANCED_FILTERS = [
  { key: "Campaign name", filter: "campaignName" },
  { key: "Job group name", filter: "jobgroupName" },
  { key: "Publisher name", filter: "publisherName" },
  { key: "Publisher type", filter: "publisherType" },
]

export const UNIFIED_ANALYTICS_ORIGIN = {
  STAGING: "https://analytics.staging.joveo.com",
  PRE_PROD: "https://fe-unified-analytics-v1.prod.joveo.com",
  PROD: "https://analytics.joveo.com",
};

export const VIEW_MORE_LOOKML_ID = {
  [UNIFIED_ANALYTICS_ORIGIN.STAGING]: "208",
  [UNIFIED_ANALYTICS_ORIGIN.PRE_PROD]: "210",
  [UNIFIED_ANALYTICS_ORIGIN.PROD]: "209",
};

export const UNIFIED_ANALYTICS_SUGGESTIONS_MODEL = {
  [UNIFIED_ANALYTICS_ORIGIN.STAGING]: "ui_client_dashboard_stage",
  [UNIFIED_ANALYTICS_ORIGIN.PRE_PROD]: "ui_client_dashboard_pre_prod",
  [UNIFIED_ANALYTICS_ORIGIN.PROD]: "ui_client_dashboard_prod",
}

export const DASHBOARD_MAP = {
  campaign: "campaign",
  client: "client",
  jobGroup: "jobGroup",
  filter: {
    dashboardKey: "viewMoreHiringFunnel",
  },
  hiringFunnel: {
    title: "Hiring funnel",
    dashboardKey: "hiringFunnel",
    filterConfigKey: "hiringfunnel",
    filtersConfig: HIRING_FUNNEL_FILTER_CONFIG
  },
  publisherAnalysis: {
    title: "Publisher analysis",
    dashboardKey: "publisherAnalysis",
    filterConfigKey: "publisheranalysis",
    filtersConfig: PUBLISHER_ANALYSIS_FILTER_CONFIG
  },
  compareWidget: {
    title: "Comparison analysis",
    dashboardKey: "comparisonAnalysis",
    filterConfigKey: "compare",
    filtersConfig: COMPARE_FILTER_CONFIG
  },
  timeDistribution: {
    title: "Time distribution",
    dashboardKey: "rationalDistributionTime",
    filterConfigKey: "time",
    filtersConfig: TIME_DISTRIBUTION_METRICS_FILTER_CONFIG
  },
  geographicDistribution: {
    title: "Geographic distribution",
    dashboardKey: "rationalDistributionLocation",
    filterConfigKey: "geographic",
    filtersConfig: GEOGRAPHIC_DISTRIBUTION_METRICS_FILTER_CONFIG
  },
  jobCompensation: {
    title: "Job Compensation",
    dashboardKey: "jobCompensation",
    filterConfigKey: "job^_compensation",
    filtersConfig: JOB_COMPENSATION_FILTER_CONFIG
  },
  sourceWise: {
    title: "Source wise distribution",
    dashboardKey: "sourceWise",
    filterConfigKey: "source^_wise",
    filtersConfig: SOURCE_WISE_FILTER_CONFIG
  }
};

export const EXCHANGE_VISIBILITY = {
  NA: "NA",
  OPEN: "OPEN",
};

export const EXCHANGE_VISIBILITY_VALUES = {
  OPEN: "OPEN",
  CLOSE: "CLOSE"
};

export const LOOKER_FILTER_INITIAL_VALUES = {
  [LOOKER_FILTER_KEYS.AGENCY_ID]: "",
  [LOOKER_FILTER_KEYS.CLIENT_ID]: "",
  [LOOKER_FILTER_KEYS.CAMPAIGN_ID]: "",
  [LOOKER_FILTER_KEYS.JOB_GROUP_ID]: "",
  [LOOKER_FILTER_KEYS.DATE_PROJECTED_SPEND]: MONTH_DATE_FILTER_STRING,
  [LOOKER_FILTER_KEYS.EXCHANGE_VISIBILITY]: EXCHANGE_VISIBILITY_VALUES.CLOSE
};

export const GLOBAL_FILTERS_SUGGESTIONS_MAP = {
  AGENCY_ID: "view_combined_event.agencyid",
  CLIENT_ID: "view_combined_event.clientid",
  CAMPAIGN_ID: "view_combined_event.campaignid",
  JOB_GROUP_ID: "view_combined_event.jobgroupid",
  DATE: "view_combined_event.date",
}

export const CAMPAIGN_PERFORMANCE_GLOBAL_FILTERS = {
  AGENCY_ID: "entity_performance.agency_id",
  CLIENT_ID: "entity_performance.client_id",
  CAMPAIGN_ID: "entity_performance.campaign_id",
  JOB_GROUP_ID: "entity_performance.job_group_id",
  CURRENCY_RATE: "entity_performance.currency_rate",
  DATE: "entity_performance.event_published_date"
}

export const JOB_PERFORMANCE_GLOBAL_FILTERS = {
  AGENCY_ID: "job_performance.agency_id",
  CLIENT_ID: "job_performance.client_id",
  CAMPAIGN_ID: "job_performance.campaign_id",
  JOB_GROUP_ID: "job_performance.job_group_id",
  CURRENCY_RATE: "job_performance.currency_rate",
  DATE: "job_performance.event_published_date"
}

export const VIEW_ADVANCEDFILTERS_MAP = {
  [CAMPAIGN_PERFORMANCE_VIEW]: CAMPAIGN_PERFORMANCE_GLOBAL_FILTERS,
  [JOB_PERFORMANCE_VIEW]: JOB_PERFORMANCE_GLOBAL_FILTERS,
  [HOME_DASHBOARD_VIEW]: GLOBAL_FILTERS_SUGGESTIONS_MAP
}

export const DEVICE_SIZES_PX = {
  MOBILE: 736,
  TABLET: 1024,
  DESKTOP: 2560,
}

const sizes = {
  mobile: '736px',
  tablet: '1024px',
  desktop: '2560px',
};

export const devices = {
  mobileSmall: `(max-width: ${sizes.mobileSmall})`,
  mobile: `(max-width: ${sizes.mobile})`,
  tablet: `(max-width: ${sizes.tablet})`,
  desktop: `(max-width: ${sizes.desktop})`,
};

export const MIXPANEL_ATTRIBUTES_KEY = {
  USER_NAME: 'User Name',
  USER_EMAIL: 'User Email',
  TIMEFRAME: 'Timeframe',
  INSTANCE_NAME: 'Instance Name',
  CLIENT_NAME: 'Client Name',
  CAMPAIGN_NAME: 'Campaign Name',
  JOB_GROUP_NAME: 'Job Group Name',
  WIDGET_NAME: 'Widget Name',
  FILTERS: 'Filters'
}

export const MIXPANEL_ATTRIBUTES_LOCAL_STORAGE_KEY = {
  USER_NAME: 'USER_NAME',
  USER_EMAIL: 'email',
  TIMEFRAME: 'TIMEFRAME',
  INSTANCE_NAME: 'INSTANCE_NAME',
  CLIENT_NAME: 'CLIENT_NAME',
  CAMPAIGN_NAME: 'CAMPAIGN_NAME',
  JOB_GROUP_NAME: 'JOB_GROUP_NAME',
  WIDGET_NAME: 'WIDGET_NAME',
  FILTERS: 'FILTERS'
}