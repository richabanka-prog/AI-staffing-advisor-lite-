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

export const STRING_SEPARATOR = "$$$"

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
  },
  publisherAnalysis: {
    title: "Publisher analysis",
    dashboardKey: "publisherAnalysis",
    filterConfigKey: "publisheranalysis",
  },
  compareWidget: {
    title: "Comparison analysis",
    dashboardKey: "comparisonAnalysis",
    filterConfigKey: "compare",
  },
  timeDistribution: {
    title: "Time distribution",
    dashboardKey: "rationalDistributionTime",
    filterConfigKey: "time",
  },
  geographicDistribution: {
    title: "Geographic distribution",
    dashboardKey: "rationalDistributionLocation",
    filterConfigKey: "geographic",
  },
};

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

export const TRENDS_ANALYSIS_OPTIONS = {
  metrics: [
    { key: "trend_comparison.Spend_converted", display: "Spend" },
    { key: "trend_comparison.Clicks", display: "Clicks" },
    { key: 'trend_comparison.Applies', display: "Applies" },
    { key: 'trend_comparison.Hires', display: "Hires" },
    { key: 'trend_comparison.CTA', display: "CTA" },
    { key: 'trend_comparison.CPC_converted', display: "CPC" },
    { key: 'trend_comparison.CPA_converted', display: "CPA" },
  ],
  period: [
    {
      display: `Preceding period (Match day of week)`,
      value: "ppmdw"
    },
    {
      display: `Same period last year (Match day of week)`,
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

export const RATIONAL_DISTRIBUTION_OPTIONS = [
  {
    targetKey: "normalised_loc_stats.Spend_converted",
    valueKey: "value",
    display: "Spend",
  },
  {
    targetKey: "normalised_loc_stats.clicks",
    valueKey: "value",
    display: "Clicks",
  },
  {
    targetKey: "normalised_loc_stats.applies",
    valueKey: "value",
    display: "Applies",
  },
  {
    targetKey: "normalised_loc_stats.hires",
    valueKey: "value",
    display: "Hires",
  },
];

export const TIME_DISTRIBUTION_OPTIONS = [
  { targetKey: "spend_percent", valueKey: "rendered", display: "Spend" },
  { targetKey: "clicks_percent", valueKey: "rendered", display: "Clicks" },
  { targetKey: "applies_percent", valueKey: "rendered", display: "Applies" },
  { targetKey: "hires_percent", valueKey: "rendered", display: "Hires" },
];

export const TIME_DISTRIBUTION_CONFIG_HOME = {
  showTitle: true,
  title: "Time distribution on",
  optionSelection: true,
  viewMore: true,
  options: [...TIME_DISTRIBUTION_OPTIONS],
  timeSlotTargetKey: "view_tracking_event_click_meter.time_split",
  timeSlotValueKey: "value",
};

export const GEOGRAPHIC_DISTRIBUTION_CONFIG_HOME = {
  showTitle: true,
  title: "Geographic distribution on",
  optionSelection: true,
  countrySelection: true,
  countryTargetKey: "normalised_loc_stats.joveo_country",
  stateTargetKey: "normalised_loc_stats.joveo_state",
  viewMore: true,
  options: [...RATIONAL_DISTRIBUTION_OPTIONS],
};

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
    },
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
  DATE: "date"
};

export const PERFORMANCE_REPORT_LOOKER_FILTER_KEYS = {
  AGENCY_ID: "reports_performance.agency_id_filter",
  CLIENT_ID: "reports_performance.client_id_filter",
  CAMPAIGN_ID: "reports_performance.campaign_id_filter",
  JOB_GROUP_ID: "reports_performance.jg_id_filter",
  CURRENCY_RATE: "reports_performance.currency_rate",
  DATE: "reports_performance.date_filter"
};

export const JOB_PERFORMANCE_REPORT_LOOKER_FILTER_KEYS = {
  AGENCY_ID: "job_ip_performance_report.agency_id",
  CLIENT_ID: "job_ip_performance_report.client_id",
  CAMPAIGN_ID: "job_ip_performance_report.campaign_id",
  JOB_GROUP_ID: "job_ip_performance_report.jg_id",
  CURRENCY_RATE: "job_ip_performance_report.currency_rate",
  DATE: "job_ip_performance_report.date_filter"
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
  combineFilterValues: true,
  updateFilterOnSubmit: true,
  metricTargetKey: "filter_data.attributes",
  metricValueKey: "value",
  filterTargetKey: "filter_data.keys",
  filterValueKey: "value",
  filtersToUpdate: [
    {
      name: "statSelection",
    },
  ],
  maxSelection: 8,
  selectionText: "Maximum selection : 8",
  groups: [
    {
      name: "Click to apply",
      inputType: "checkbox",
      length: 3,
    },
    {
      name: "Apply to hire",
      inputType: "checkbox",
    },
  ],
};

export const HIRING_FUNNEL_CONFIG_VIEW_MORE = {
  showTitle: true,
  title: "Hiring funnel",
  viewMore: false,
  dataConfig: {
    titleTargetKey: "hiring_funnel.metric",
    titleValueKey: "value",
    statTargetKey: "hiring_funnel.value",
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
    },
    {
      title: "Conversion from previous stage",
      dataTargetKey: "conversion_from_prev",
      dataValueKey: "rendered",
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
      keys: ["publisher_analysis.Spend_converted", "publisher_analysis.CPA"],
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
  updateFilterOnSubmit: true,
  getInitFiltersFromData: true,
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
      name: "spend",
    },
    {
      name: "cpc",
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
    },
    {
      title: "$$2",
      dataTargetKey:
        "view_combined_event.publisher_analysis_dimension_details_2",
      dataValueKey: "value",
    },
    {
      title: "$$1 vs $$2 ratio",
      dataTargetKey: "ratio",
      dataValueKey: "value",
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
  updateFilterOnSubmit: true,
  getInitFiltersFromData: true,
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
      name: "sponsoredClicks",
    },
    {
      name: "cpc",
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
    },
    {
      title: "$$2",
      dataTargetKey:
        "view_combined_event_view_more.compare_analysis_dimension_2",
      dataValueKey: "value",
    },
    {
      title: "$$1 vs $$2 ratio",
      dataTargetKey: "ratio",
      dataValueKey: "value",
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
  timeSlotTargetKey: "view_tracking_event_click_meter.time_split",
  timeSlotValueKey: "value",
  metricTargetKey: "percent",
  metricValueKey: "rendered",
};

export const TIME_DISTRIBUTION_METRICS_FILTER_CONFIG = {
  title: "Performance metrics",
  inputType: "radio",
  updateFilterOnSubmit: true,
  getInitFiltersFromData: true,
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
      name: "spend",
    },
  ],
};

export const TIME_DISTRIBUTION_TABLE_CONFIG = {
  pagination: false,
  fillEmptyRows: true,
  dynamicRows: false,
  dynamicColumns: false,
  dataTargetColumn: "percent",
  columns: [
    {
      title: "Time vs Day",
      dataTargetKey: "view_tracking_event_click_meter.time_split",
      dataValueKey: "value",
    },
    {
      title: "Sunday",
      dataTargetKey: "Sun",
      dataValueKey: "value",
      applyPrefix: true,
      type: "percentage"
    },
    {
      title: "Monday",
      dataTargetKey: "Mon",
      dataValueKey: "value",
      applyPrefix: true,
      type: "percentage"
    },
    {
      title: "Tuesday",
      dataTargetKey: "Tue",
      dataValueKey: "value",
      applyPrefix: true,
      type: "percentage"
    },
    {
      title: "Wednesday",
      dataTargetKey: "Wed",
      dataValueKey: "value",
      applyPrefix: true,
      type: "percentage"
    },
    {
      title: "Thursday",
      dataTargetKey: "Thu",
      dataValueKey: "value",
      applyPrefix: true,
      type: "percentage"
    },
    {
      title: "Friday",
      dataTargetKey: "Fri",
      dataValueKey: "value",
      applyPrefix: true,
      type: "percentage"
    },
    {
      title: "Saturday",
      dataTargetKey: "Sat",
      dataValueKey: "value",
      applyPrefix: true,
      type: "percentage"
    },
  ],
};

export const GEOGRAPHIC_DISTRIBUTION_METRICS_FILTER_CONFIG = {
  title: "Performance metrics",
  inputType: "radio",
  getInitFiltersFromData: true,
  updateFilterOnSubmit: true,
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
      name: "spend",
    },
  ],
};

export const GEOGRAPHIC_DISTRIBUTION_CONFIG_VIEW_MORE = {
  showTitle: false,
  title: "Geographic distribution on",
  optionSelection: false,
  countrySelection: false,
  countryTargetKey: "normalised_loc_stats.joveo_country",
  countryValueKey: "value",
  stateTargetKey: "normalised_loc_stats.joveo_state",
  stateValueKey: "value",
  metricTargetKey: "normalised_loc_stats.rational_distribution_dimension",
  metricValueKey: "value",
  countryFilter: true,
  lookerFilters: [
    {
      key: "country",
      filterTargetKey: "normalised_loc_stats.joveo_country",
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
  currencyTargetKey: "normalised_loc_stats.currency",
  currencyValueKey: "value",
  columns: [
    {
      title: "State",
      dataTargetKey: "normalised_loc_stats.joveo_state",
      dataValueKey: "value",
    },
    {
      title: "$$1",
      dataTargetKey: "normalised_loc_stats.rational_distribution_dimension",
      dataValueKey: "value",
    },
  ],
  lookerFilters: [
    {
      name: "normalised_loc_stats.rational_distribution_parameter",
    },
  ],
  units: [...UNITS_CONFIG],
};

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
  MEXICAN_PESO: "MXN$",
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

export const PERFORMANCE_REPORTS_TABLE_CONFIG = {
  search: true,
  pagination: true,
  dimensionTargetKey: ["fields", "dimensions"],
  dimensionValueKey: "label_short",
  dimensionColumnKey: "name",
  metricsTargetKey: "pivots",
  metricsValueKey: "key",
  metricsDataTargetKey: "reports_performance.attribute_values",
  metricsDataValueKey: "value",
  currencyKey: "reports_performance.currency"
}

export const JOB_PERFORMANCE_REPORTS_TABLE_CONFIG = {
  search: true,
  pagination: true,
  dimensionTargetKey: ["fields", "dimensions"],
  dimensionValueKey: "label_short",
  dimensionColumnKey: "name",
  metricsTargetKey: "pivots",
  metricsValueKey: "key",
  metricsDataTargetKey: "job_ip_performance_report.attribute_values",
  metricsDataValueKey: "value",
  currencyKey: "job_ip_performance_report.currency"
}

export const PERFORMANCE_REPORTS_DIMENSION_OPTIONS = [
  {
    title: "Agency",
    options: [
      { id: 13, name: "Agency name", key: "reports_performance.agency" },
      { id: 14, name: "Agency ID", key: "reports_performance.agency_id" }
    ]
  },
  {
    title: "Client",
    options: [
      { id: 1, name: "Client name", key: "reports_performance.client" },
      { id: 2, name: "Client ID", key: "reports_performance.client_id" }
    ]
  },
  {
    title: "Campaign",
    options: [
      { id: 3, name: "Campaign name", key: "reports_performance.campaign" },
      { id: 4, name: "Campaign ID", key: "reports_performance.campaign_id" }
    ]
  },
  {
    title: "Job group",
    options: [
      { id: 5, name: "Job group name", key: "reports_performance.jg" },
      { id: 6, name: "Job group ID", key: "reports_performance.jg_id" }
    ]
  },
  {
    title: "Publisher",
    options: [
      { id: 7, name: "Publisher name", key: "reports_performance.publisher_name" },
      { id: 8, name: "Publisher ID", key: "reports_performance.publisher_id" }
    ]
  },
  {
    title: "Date",
    options: [
      { id: 10, name: "Day wise", key: "reports_performance.date" },
      { id: 11, name: "Week wise", key: "reports_performance.day_of_week" },
      { id: 12, name: "Month wise", key: "reports_performance.month" }
    ]
  }
]

export const JOB_PERFORMANCE_REPORTS_DIMENSION_OPTIONS = [
  {
    title: "Job",
    options: [
      { id: 1, name: "Job title", key: "job_ip_performance_report.job_title" },
      { id: 2, name: "Req ID", key: "job_ip_performance_report.job_ref_number" }
    ]
  },
  {
    title: "Job location(Client/Joveo)",
    options: [
      // { id: 3, name: "Zip", key: "job_ip_performance_report.joveo_zip" },
      { id: 4, name: "City", key: "job_ip_performance_report.joveo_city" },
      { id: 5, name: "State", key: "job_ip_performance_report.joveo_state" },
      { id: 6, name: "Country", key: "job_ip_performance_report.joveo_country" },
    ]
  },
  {
    title: "Job category",
    options: [
      { id: 7, name: "Category", key: "job_ip_performance_report.ds_norm_detail_occupation" },
      { id: 8, name: "Joveo Category", key: "job_ip_performance_report.job_category" },
    ]
  },
  {
    title: "Client",
    options: [
      { id: 9, name: "Client name", key: "job_ip_performance_report.client" },
      { id: 10, name: "Client ID", key: "job_ip_performance_report.client_id" }
    ]
  },
  {
    title: "Campaign",
    options: [
      { id: 11, name: "Campaign name", key: "job_ip_performance_report.campaign" },
      { id: 12, name: "Campaign ID", key: "job_ip_performance_report.campaign_id" }
    ]
  },
  {
    title: "Job group",
    options: [
      { id: 13, name: "Job group name", key: "job_ip_performance_report.jg" },
      { id: 14, name: "Job group ID", key: "job_ip_performance_report.jg_id" }
    ]
  },
  {
    title: "Publisher",
    options: [
      { id: 15, name: "Publisher name", key: "job_ip_performance_report.publisher_name" },
      { id: 16, name: "Publisher ID", key: "job_ip_performance_report.publisher_id" }
    ]
  },
  {
    title: "Date",
    options: [
      { id: 17, name: "Day wise", key: "job_ip_performance_report.date" },
      { id: 18, name: "Week wise", key: "job_ip_performance_report.day_of_week" },
      { id: 19, name: "Month wise", key: "job_ip_performance_report.month" }
    ]
  }
]

export const REPORTS_METRIC_GROUPS = [
  {
    title: "Clicks",
    options: [
      "Total Bot Clicks",
      "Total Clicks",
      "Latent Clicks",
      "Foreign Clicks",
      "Bot Clicks",
      "Clicks",
      "CPC",
      "CTA",
      "Duplicate Clicks",
      "Joveo Foreign Clicks",
      "Sponsored Bot Clicks",
      "Sponsored Duplicate Clicks",
      "Sponsored Latent Clicks"
    ]
  },
  {
    title: "Applies",
    options: [
      "Applies",
      "Apply Starts",
      "Total Applies",
      "Total Apply Starts",
      "Avg Apply Duration(mins)",
      "CPA",
    ]
  },
  {
    title: "Hires",
    options: [
      "ATH",
      "CPH",
      "Hires",
      "Background Check"
    ]
  },
  {
    title: "Spend",
    options: ["Spend"]
  },
  {
    title: "Job detail",
    options: [
      "Sponsored Jobs Count",
      "Total Jobs Count"
    ]
  }
]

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

export const JOB_PERFORMANCE_REPORT_ADVANCED_FILTERS = [
  { key: "Campaign name", filter: "job_ip_performance_report.campaign" },
  { key: "Job group name", filter: "job_ip_performance_report.jg" },
  { key: "Publisher name", filter: "job_ip_performance_report.publisher_name" },
  { key: "Publisher type", filter: "job_ip_performance_report.publisher_bid_type" },
]

export const PERFORMANCE_REPORT_ADVANCED_FILTERS = [
  { key: "Campaign name", filter: "reports_performance.campaign_filter" },
  { key: "Job group name", filter: "reports_performance.jg_filter" },
  { key: "Publisher name", filter: "reports_performance.publisher_name_filter" },
  { key: "Publisher type", filter: "reports_performance.publisher_bid_type_filter" },
]

export const HOME_ADVANCED_FILTERS = [
  { key: "Campaign name", filter: "campaignName" },
  { key: "Job group name", filter: "jobgroupName" },
  { key: "Publisher name", filter: "publisherName" },
  { key: "Publisher type", filter: "publisherType" },
]

export const PERFORMANCE_REPORT_FILTERS = [
  { key: "date", filter: "reports_performance.date_filter" },
  { key: "metrics", filter: "reports_performance.attribute" },
  { key: "dimensions", filter: "fields" },
  { key: "currency", filter: "reports_performance.currency_rate" }
]

export const JOB_PERFORMANCE_REPORT_FILTERS = [
  { key: "date", filter: "job_ip_performance_report.date_filter" },
  { key: "metrics", filter: "job_ip_performance_report.attribute" },
  { key: "dimensions", filter: "fields" },
  { key: "currency", filter: "job_ip_performance_report.currency_rate" }
]

export const UNIFIED_ANALYTICS_ORIGIN = {
  STAGING: "https://analytics.staging.joveo.com",
  PRE_PROD: "https://analytics.prod.joveo.com",
  PROD: "https://analytics.joveo.com",
};

export const UNIFIED_ANALYTICS_REPORT_MODEL = {
  [UNIFIED_ANALYTICS_ORIGIN.STAGING]: "ui_client_dashboard_stage",
  [UNIFIED_ANALYTICS_ORIGIN.PRE_PROD]: "ui_client_dashboard_pre_prod",
  [UNIFIED_ANALYTICS_ORIGIN.PROD]: "ui_client_dashboard_prod",
}

export const VIEW_MORE_LOOKML_ID = {
  [UNIFIED_ANALYTICS_ORIGIN.STAGING]: "208",
  [UNIFIED_ANALYTICS_ORIGIN.PRE_PROD]: "210",
  [UNIFIED_ANALYTICS_ORIGIN.PROD]: "209",
};

export const CAMPAIGN_PERFORMANCE_COLUMN_DEFAULTS = {
  dimensions: {
    looker: {
      "fields": "reports_performance.client,reports_performance.campaign,reports_performance.jg,reports_performance.attribute_values,reports_performance.attribute,reports_performance.currency"
    },
    ui: [
      {
        "title": "Client",
        "options": [
          {
            "id": 1,
            "name": "Client name",
            "key": "reports_performance.client"
          }
        ]
      },
      {
        "title": "Campaign",
        "options": [
          {
            "id": 3,
            "name": "Campaign name",
            "key": "reports_performance.campaign"
          }
        ]
      },
      {
        "title": "Job group",
        "options": [
          {
            "id": 5,
            "name": "Job group name",
            "key": "reports_performance.jg"
          }
        ]
      }
    ]
  },
  metrics: {
    looker: {
      "reports_performance.attribute": "Spend,Clicks,CPC,CTA,Applies,CPA,Hires,CPH"
    },
    ui: [
      {
        "title": "Spend",
        "options": [
          {
            "id": "{\"reports_performance_2.attribute\":\"Spend\"}-30",
            "name": "Spend"
          }
        ]
      },
      {
        "title": "Applies",
        "options": [
          {
            "id": "{\"reports_performance_2.attribute\":\"Applies\"}-1",
            "name": "Applies"
          },
          {
            "id": "{\"reports_performance_2.attribute\":\"CPA\"}-6",
            "name": "CPA"
          }
        ]
      },
      {
        "title": "Clicks",
        "options": [
          {
            "id": "{\"reports_performance_2.attribute\":\"Clicks\"}-11",
            "name": "Clicks"
          },
          {
            "id": "{\"reports_performance_2.attribute\":\"CTA\"}-9",
            "name": "CTA"
          },
          {
            "id": "{\"reports_performance_2.attribute\":\"CPC\"}-7",
            "name": "CPC"
          }
        ]
      },
      {
        "title": "Hires",
        "options": [
          {
            "id": "{\"reports_performance_2.attribute\":\"CPH\"}-8",
            "name": "CPH"
          },
          {
            "id": "{\"reports_performance_2.attribute\":\"Hires\"}-18",
            "name": "Hires"
          }
        ]
      }
    ]
  }
}

export const JOB_PERFORMANCE_COLUMN_DEFAULTS = {
  dimensions: {
    looker: {
      "fields": "job_ip_performance_report.job_title,job_ip_performance_report.job_ref_number,job_ip_performance_report.attribute_values,job_ip_performance_report.attribute,job_ip_performance_report.currency"
    },
    ui: [
      {
        "title": "Job",
        "options": [
          {
            "id": 1,
            "name": "Job title",
            "key": "job_ip_performance_report.job_title"
          },
          {
            "id": 2,
            "name": "Req ID",
            "key": "job_ip_performance_report.job_ref_number"
          }
        ]
      }
    ]
  },
  metrics: {
    looker: {
      "job_ip_performance_report.attribute": "Spend,Clicks,CPC,CTA,CPA,Applies,Hires,CPH"
    },
    ui: [
      {
        "title": "Spend",
        "options": [
          {
            "id": "{\"job_ip_performance_report_2.attribute\":\"Spend\"}-25",
            "name": "Spend"
          }
        ]
      },
      {
        "title": "Applies",
        "options": [
          {
            "id": "{\"job_ip_performance_report_2.attribute\":\"CPA\"}-4",
            "name": "CPA"
          },
          {
            "id": "{\"job_ip_performance_report_2.attribute\":\"Applies\"}-1",
            "name": "Applies"
          }
        ]
      },
      {
        "title": "Clicks",
        "options": [
          {
            "id": "{\"job_ip_performance_report_2.attribute\":\"CTA\"}-6",
            "name": "CTA"
          },
          {
            "id": "{\"job_ip_performance_report_2.attribute\":\"CPC\"}-5",
            "name": "CPC"
          },
          {
            "id": "{\"job_ip_performance_report_2.attribute\":\"Clicks\"}-8",
            "name": "Clicks"
          }
        ]
      },
      {
        "title": "Hires",
        "options": [
          {
            "id": "{\"job_ip_performance_report_2.attribute\":\"Hires\"}-13",
            "name": "Hires"
          },
          {
            "id": "{\"job_ip_performance_report_2.attribute\":\"CPH\"}-8",
            "name": "CPH"
          },
        ]
      }
    ]
  }
}