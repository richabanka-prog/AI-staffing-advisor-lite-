import {
  CAREER_SITE_IDENTIFIERS,
  CRM_IDENTIFIERS,
  PROGRAMMATIC_IDENTIFIERS,
  SOCIAL_ANALYTICS_IDENTIFIERS,
} from "./AppConstants";
import {
  JOB_PERFORMANCE_REPORT_ROUTE,
  JOB_PERFORMANCE_REPORT_ROUTE_IDENTIFIER,
  CAMPAIGN_PERFORMANCE_REPORT_ROUTE,
  CAMPAIGN_PERFORMANCE_REPORT_ROUTE_IDENTIFIER,
  JOB_SPONSORSHIP_REPORT_ROUTE,
  JOB_SPONSORSHIP_REPORT_ROUTE_IDENTIFIER,
  EXPANSIONS_REPORT_ROUTE_IDENTIFIER,
  EXPANSIONS_REPORT_ROUTE,
  EVENT_REPORT_ROUTE,
  EVENT_REPORT_ROUTE_IDENTIFIER,
  TOTAL_STATS_REPORT_ROUTE_IDENTIFIER,
  TOTAL_STATS_REPORT_ROUTE,
  CAREER_SITE_REPORT_ROUTE_IDENTIFIER,
  CAREER_SITE_REPORT_ROUTE,
  CRM_REPORT_ROUTE_IDENTIFIER,
  CRM_REPORT_ROUTE,
  SOCIAL_ANALYTICS_REPORT_ROUTE_IDENTIFIER,
  SOCIAL_ANALYTICS_REPORT_ROUTE,
  // SOURING_REPORT_ROUTE_IDENTIFIER,
  // SOURING_REPORT_ROUTE
} from "./AppRoutes";

export const CAMPAIGN_REPORT_TITLE = "Campaign Performance";
export const JOB_PERFORMANCE_REPORT_TITLE = "Job Performance";
export const JOB_SPONSORSHIP_REPORT_TITLE = "Job Sponsorship";
export const EXPANSIONS_REPORT_TITLE = "Expansions";
export const EVENT_REPORT_TITLE = "Event";
export const TOTAL_STATS_REPORT_TITLE = "Non-Joveo Stats";
export const CAREER_SITE_REPORT_TITLE = "Career Site Overview";
export const CRM_REPORT_TITLE = "CRM Overview";
export const SOCIAL_ANALYTICS_REPORT_TITLE = "Social Analytics";
// export const SOURCING_REPORT_TITLE = "Sourcing Report"

const CAMPAIGN_PERFORMANCE_REPORT_DISABLED_TEXT =
  "Select the instance and client to enable the job performance report";
const JOB_PERFORMANCE_REPORT_DISABLED_TEXT =
  "Select the instance and client to enable the job performance report";
const EVENT_REPORT_DISABLED_TEXT = "Select the instance and client to enable the event report";
const EXPANSIONS_REPORT_DISABLED_TEXT =
  "Select the instance and client to enable the expansions report";
const TOTAL_STATS_REPORT_DISABLED_TEXT =
  "Select the instance and client to enable the non-joveo stats report";
const SOCIAL_ANALYTICS_REPORT_DISABLED_TEXT =
  "Select the instance and client to enable the social analytics report";

export const REPORTS_TABS_SELECTED_LS_KEY = "reportsTabsSelected";

export const DEVICE_TYPES = ["Mobile", "Desktop", "Unknown"];

export const DATE_SORT_TYPES = {
  DAY: "day",
  WEEK: "week",
  MONTH: "month",
};

export const REPORTS_TABS = [
  // { title: SOURCING_REPORT_TITLE, redirect: SOURING_REPORT_ROUTE_IDENTIFIER, route: SOURING_REPORT_ROUTE },

  {
    title: CAMPAIGN_REPORT_TITLE,
    redirect: CAMPAIGN_PERFORMANCE_REPORT_ROUTE_IDENTIFIER,
    route: `/reports/${CAMPAIGN_PERFORMANCE_REPORT_ROUTE}`,
    group: "Programmatic",
    disabledText: CAMPAIGN_PERFORMANCE_REPORT_DISABLED_TEXT,
    productKey: PROGRAMMATIC_IDENTIFIERS.productKey,
    identifier: "campaign_performance",
  },
  {
    title: JOB_PERFORMANCE_REPORT_TITLE,
    redirect: JOB_PERFORMANCE_REPORT_ROUTE_IDENTIFIER,
    route: `/reports/${JOB_PERFORMANCE_REPORT_ROUTE}`,
    group: "Programmatic",
    disabledText: JOB_PERFORMANCE_REPORT_DISABLED_TEXT,
    productKey: PROGRAMMATIC_IDENTIFIERS.productKey,
    identifier: "job_performance",
  },
  {
    title: JOB_SPONSORSHIP_REPORT_TITLE,
    redirect: JOB_SPONSORSHIP_REPORT_ROUTE_IDENTIFIER,
    route: `/reports/${JOB_SPONSORSHIP_REPORT_ROUTE}`,
    group: "Programmatic",
    productKey: PROGRAMMATIC_IDENTIFIERS.productKey,
    identifier: "job_sponsorship",
  },
  {
    title: EXPANSIONS_REPORT_TITLE,
    redirect: EXPANSIONS_REPORT_ROUTE_IDENTIFIER,
    route: `/reports/${EXPANSIONS_REPORT_ROUTE}`,
    group: "Programmatic",
    disabledText: EXPANSIONS_REPORT_DISABLED_TEXT,
    productKey: PROGRAMMATIC_IDENTIFIERS.productKey,
    identifier: "expansions",
  },
  {
    title: EVENT_REPORT_TITLE,
    redirect: EVENT_REPORT_ROUTE_IDENTIFIER,
    route: `/reports/${EVENT_REPORT_ROUTE}`,
    group: "Programmatic",
    disabledText: EVENT_REPORT_DISABLED_TEXT,
    productKey: PROGRAMMATIC_IDENTIFIERS.productKey,
    identifier: "event",
  },
  {
    title: TOTAL_STATS_REPORT_TITLE,
    redirect: TOTAL_STATS_REPORT_ROUTE_IDENTIFIER,
    route: `/reports/${TOTAL_STATS_REPORT_ROUTE}`,
    group: "Programmatic",
    disabledText: TOTAL_STATS_REPORT_DISABLED_TEXT,
    productKey: PROGRAMMATIC_IDENTIFIERS.productKey,
    identifier: "non_joveo_stats",
  },
  {
    title: CAREER_SITE_REPORT_TITLE,
    redirect: CAREER_SITE_REPORT_ROUTE_IDENTIFIER,
    route: `/reports/${CAREER_SITE_REPORT_ROUTE}`,
    group: "Career site",
    productKey: CAREER_SITE_IDENTIFIERS.productKey,
    identifier: "career_site_overview",
  },
  {
    title: CRM_REPORT_TITLE,
    redirect: CRM_REPORT_ROUTE_IDENTIFIER,
    route: `/reports/${CRM_REPORT_ROUTE}`,
    group: "CRM",
    productKey: CRM_IDENTIFIERS.productKey,
    identifier: "crm_overview",
  },
  {
    title: SOCIAL_ANALYTICS_REPORT_TITLE,
    redirect: SOCIAL_ANALYTICS_REPORT_ROUTE_IDENTIFIER,
    route: `/reports/${SOCIAL_ANALYTICS_REPORT_ROUTE}`,
    group: "Social analytics",
    disabledText: SOCIAL_ANALYTICS_REPORT_DISABLED_TEXT,
    productKey: SOCIAL_ANALYTICS_IDENTIFIERS.productKey,
    identifier: "social_analytics_overview",
  },
];

export const CAMPAIGN_PERFORMANCE_ADVANCED_FILTERS = [
  { name: "Client name", field: "clientName" },
  { name: "Campaign name", field: "campaignName" },
  { name: "Job group name", field: "jobgroupName" },
  { name: "Publisher name", field: "publisherName" },
  { name: "Publisher type", field: "publisherBidType" },
];

export const JOB_PERFORMANCE_ADVANCED_FILTERS = [
  { name: "Client name", field: "clientName" },
  { name: "Campaign name", field: "campaignName" },
  { name: "Job group name", field: "jobgroupName" },
  { name: "Publisher name", field: "publisherName" },
  { name: "Publisher type", field: "publisherBidType" },
  { name: "Expansion status", field: "isJobExpanded" },
];

export const JOB_SPONSORSHIP_ADVANCED_FILTERS = [
  { name: "Client name", field: "clientName" },
  { name: "Campaign name", field: "campaignName" },
  { name: "Job group name", field: "jobgroupName" },
];

export const EXPANSIONS_ADVANCED_FILTERS = [
  { name: "Campaign name", field: "campaignName" },
  { name: "Job group name", field: "jobgroupName" },
  { name: "Publisher name", field: "publisherName" },
  { name: "Publisher type", field: "publisherType" },
];

export const EVENT_ADVANCED_FILTERS = [
  { name: "Campaign name", field: "campaignName" },
  { name: "Job group name", field: "jobgroupName" },
  { name: "Publisher type", field: "publisherType" },
];

export const TOTAL_STATS_ADVANCED_FILTERS = [
  { name: "Campaign name", field: "campaignName" },
  { name: "Job group name", field: "jobgroupName" },
];

export const CAMPAIGN_PERFORMANCE_DIMENSION_GROUPS = [
  {
    title: "Subaccount",
    options: [
      { name: "Subaccount ID", key: "Subaccount ID" },
      { name: "Subaccount name", key: "Subaccount name" },
    ],
  },
  {
    title: "Client",
    options: [
      { name: "Client name", key: "Client name", size: 150 },
      { name: "Client ID", key: "Client ID", size: 180 },
    ],
  },
  {
    title: "Campaign",
    options: [
      { name: "Status", key: "Status", size: 80, isFrozen: true },
      { name: "Campaign name", key: "Campaign name", size: 180, isFrozen: true },
      { name: "Campaign ID", key: "Campaign ID", size: 150 },
    ],
  },
  {
    title: "Job group",
    options: [
      { name: "Job group name", key: "Job group name", size: 200 },
      { name: "Job group ID", key: "Job group ID", size: 150 },
    ],
  },
  {
    title: "Publisher",
    options: [{ name: "Publisher name", key: "Publisher name", size: 180 }],
  },
  {
    title: "Date",
    options: [
      {
        name: "Day wise",
        key: "Day wise",
        sortingFn: "dateSortingFn",
        sortType: DATE_SORT_TYPES.DAY,
        size: 120,
      },
      {
        name: "Week wise",
        key: "Week wise",
        sortingFn: "dateSortingFn",
        sortType: DATE_SORT_TYPES.WEEK,
        size: 180,
      },
      {
        name: "Month wise",
        key: "Month wise",
        sortingFn: "dateSortingFn",
        sortType: DATE_SORT_TYPES.MONTH,
        size: 100,
      },
    ],
  },
  {
    title: "Week",
    options: [{ name: "Week number", key: "Week number", size: 120 }],
  },
];

export const JOB_PERFORMANCE_DIMENSION_GROUPS = [
  {
    title: "Subaccount",
    options: [
      { name: "Subaccount ID", key: "Subaccount ID" },
      { name: "Subaccount name", key: "Subaccount name" },
    ],
  },
  {
    title: "Job",
    options: [
      { name: "Status", key: "Status", size: 80, isFrozen: true },
      { name: "Job title", key: "Job title", mojoKey: "title", size: 250, isFrozen: true },
      { name: "Job req ID", key: "Job req ID", mojoKey: "refNumber", size: 300 },
      { name: "Job company", key: "Job company", mojoKey: "company" },
    ],
  },
  {
    title: "Job location(Client/Joveo)",
    options: [
      { name: "Job zip", key: "Job zip", mojoKey: "zip" },
      { name: "Job city", key: "Job city", mojoKey: "city" },
      // { name: "Joveo city", key: "Joveo city", mojoKey: "city" },
      { name: "Job state", key: "Job state", mojoKey: "state" },
      // { name: "Joveo state", key: "Joveo state", mojoKey: "state" },
      { name: "Job country", key: "Job country", mojoKey: "country" },
      // { name: "Joveo country", key: "Joveo country", mojoKey: "country" },
    ],
  },
  {
    title: "Job category",
    options: [{ name: "Job category", key: "Job category", mojoKey: "category" }],
  },
  {
    title: "Client",
    options: [
      { name: "Client name", key: "Client name" },
      { name: "Client ID", key: "Client ID" },
    ],
  },
  {
    title: "Campaign",
    options: [
      { name: "Campaign name", key: "Campaign name" },
      { name: "Campaign ID", key: "Campaign ID" },
    ],
  },
  {
    title: "Job group",
    options: [
      { name: "Job group name", key: "Job group name" },
      { name: "Job group ID", key: "Job group ID" },
    ],
  },
  {
    title: "Publisher",
    options: [{ name: "Publisher name", key: "Publisher name" }],
  },
  {
    title: "Date",
    options: [
      {
        name: "Day wise",
        key: "Day wise",
        sortingFn: "dateSortingFn",
        sortType: DATE_SORT_TYPES.DAY,
      },
      {
        name: "Week wise",
        key: "Week wise",
        sortingFn: "dateSortingFn",
        sortType: DATE_SORT_TYPES.WEEK,
      },
      {
        name: "Month wise",
        key: "Month wise",
        sortingFn: "dateSortingFn",
        sortType: DATE_SORT_TYPES.MONTH,
      },
    ],
  },
  {
    title: "Week",
    options: [{ name: "Week number", key: "Week number" }],
  },
];

export const JOB_SPONSORSHIP_DIMENSIONS_GROUPS = [
  {
    title: "Event",
    options: [{ name: "Event date", key: "Event date" }],
  },
];

export const EXPANSIONS_DIMENSION_GROUPS = [
  {
    title: "Client",
    options: [{ name: "Client name", key: "Client name" }],
  },
  {
    title: "Job",
    options: [
      { name: "Original req ID", key: "Original req ID", mojoKey: "refNumber" },
      { name: "Expanded req ID", key: "Expanded req ID" },
      { name: "Original job title", key: "Original job title", mojoKey: "title" },
      { name: "Expanded job title", key: "Expanded job title" },
      { name: "Job company", key: "Job company", mojoKey: "company" },
    ],
  },
  {
    title: "Job location",
    options: [
      { name: "Original zip", key: "Original zip", mojoKey: "zip" },
      { name: "Expanded zip", key: "Expanded zip" },
      { name: "Original city", key: "Original city", mojoKey: "city" },
      { name: "Expanded job city", key: "Expanded job city" },
      // { name: "Expanded joveo city", key: "Expanded joveo city" },
      { name: "Original state", key: "Original state", mojoKey: "state" },
      { name: "Expanded job state", key: "Expanded job state" },
      // { name: "Expanded joveo state", key: "Expanded joveo state" },
      { name: "Original country", key: "Original country", mojoKey: "country" },
      { name: "Expanded job country", key: "Expanded job country" },
      // { name: "Expanded joveo country", key: "Expanded joveo country" },
    ],
  },
  {
    title: "Job category",
    options: [{ name: "Category", key: "Category", mojoKey: "category" }],
  },
  {
    title: "Publisher",
    options: [{ name: "Publisher name", key: "Publisher name" }],
  },
  {
    title: "Date",
    options: [
      {
        name: "Day wise",
        key: "Day wise",
        sortingFn: "dateSortingFn",
        sortType: DATE_SORT_TYPES.DAY,
      },
      {
        name: "Week wise",
        key: "Week wise",
        sortingFn: "dateSortingFn",
        sortType: DATE_SORT_TYPES.WEEK,
      },
      {
        name: "Month wise",
        key: "Month wise",
        sortingFn: "dateSortingFn",
        sortType: DATE_SORT_TYPES.MONTH,
      },
    ],
  },
  {
    title: "Week",
    options: [{ name: "Week number", key: "Week number" }],
  },
];

export const EVENT_DIMENSION_GROUPS = [
  {
    title: "Client",
    options: [{ name: "Client name", key: "Client name" }],
  },
  {
    title: "Job",
    options: [
      { name: "Job req ID", key: "Job req ID", mojoKey: "refNumber" },
      { name: "Expanded req ID", key: "Expanded req ID", mojoKey: "refNumber" },
      { name: "Job title", key: "Job title", mojoKey: "title" },
      { name: "Job company", key: "Job company", mojoKey: "company" },
      { name: "Job city", key: "Job city", mojoKey: "city" },
      // { name: "Joveo city", key: "Joveo city", mojoKey: "city", },
      { name: "Job country", key: "Job country", mojoKey: "country" },
      // { name: "Joveo country", key: "Joveo country", mojoKey: "country", },
      { name: "Job state", key: "Job state", mojoKey: "state" },
      // { name: "Joveo state", key: "Joveo state", mojoKey: "state", },
    ],
  },
  {
    title: "Publisher",
    options: [{ name: "Publisher name", key: "Publisher name", mojoKey: "title" }],
  },
  {
    title: "Click",
    options: [{ name: "Conversion click ID", key: "Conversion click ID", mojoKey: "refNumber" }],
  },
  {
    title: "Event",
    options: [
      { name: "Event city", key: "Event city", mojoKey: "city" },
      { name: "Event timestamp", key: "Event timestamp", mojoKey: "title" },
      { name: "Event IP", key: "Event IP", mojoKey: "title" },
      { name: "Click ID", key: "Click ID", mojoKey: "title" },
      { name: "Device type", key: "Device type", mojoKey: "title" },
      { name: "Event operating system", key: "Event operating system", mojoKey: "refNumber" },
      { name: "Event type", key: "Event type", mojoKey: "refNumber" },
      { name: "Event count", key: "Event count", mojoKey: "title" },
    ],
  },
];

export const TOTAL_STATS_DIMENSION_GROUPS = [
  {
    title: "Job",
    options: [
      { name: "Job title", key: "Job title", mojoKey: "title" },
      { name: "Job req ID", key: "Job req ID", mojoKey: "refNumber" },
      { name: "Job company", key: "Job company", mojoKey: "company" },
    ],
  },
  {
    title: "Job location(Client/Joveo)",
    options: [
      { name: "Job zip", key: "Job zip", mojoKey: "zip" },
      { name: "Job city", key: "Job city", mojoKey: "city" },
      { name: "Job state", key: "Job state", mojoKey: "state" },
      { name: "Job country", key: "Job country", mojoKey: "country" },
    ],
  },
  {
    title: "Job category",
    options: [{ name: "Category", key: "Category", mojoKey: "category" }],
  },
  {
    title: "Client",
    options: [
      { name: "Client name", key: "Client name" },
      { name: "Client ID", key: "Client ID" },
    ],
  },
  {
    title: "Campaign",
    options: [
      { name: "Campaign name", key: "Campaign name" },
      { name: "Campaign ID", key: "Campaign ID" },
    ],
  },
  {
    title: "Job group",
    options: [
      { name: "Job group name", key: "Job group name" },
      { name: "Job group ID", key: "Job group ID" },
    ],
  },
  {
    title: "Date",
    options: [
      {
        name: "Day wise",
        key: "Day wise",
        sortingFn: "dateSortingFn",
        sortType: DATE_SORT_TYPES.DAY,
      },
      {
        name: "Week wise",
        key: "Week wise",
        sortingFn: "dateSortingFn",
        sortType: DATE_SORT_TYPES.WEEK,
      },
      {
        name: "Month wise",
        key: "Month wise",
        sortingFn: "dateSortingFn",
        sortType: DATE_SORT_TYPES.MONTH,
      },
    ],
  },
  {
    title: "Week",
    options: [{ name: "Week number", key: "Week number" }],
  },
];

export const CAREER_SITE_DIMENSION_GROUPS = [
  {
    title: "Time",
    options: [
      { name: "Day", key: "Day" },
      { name: "Month", key: "Month" },
      { name: "Week", key: "Week" },
    ],
  },
  {
    title: "Geography",
    options: [
      { name: "Country", key: "Country" },
      { name: "State", key: "State" },
      { name: "City", key: "City" },
    ],
  },
  {
    title: "Channel",
    options: [
      { name: "Source", key: "Source", size: 200 },
      { name: "DSP", key: "DSP" },
      { name: "Referrer", key: "Referrer" },
    ],
  },
  {
    title: "UTM parameters",
    options: [
      { name: "UTM medium", key: "UTM medium" },
      { name: "UTM campaign", key: "UTM campaign" },
      { name: "UTM source", key: "UTM source" },
      { name: "UTM source type", key: "UTM source type" },
      { name: "UTM audience", key: "UTM audience" },
      { name: "UTM content", key: "UTM content" },
      { name: "UTM job ID", key: "UTM job ID" },
      { name: "UTM page", key: "UTM page" },
      { name: "UTM term", key: "UTM term" },
    ],
  },
  {
    title: "Content",
    options: [
      { name: "Page name", key: "Page Name" },
      { name: "Website ID", key: "Website ID" },
      { name: "Page URL", type: "url", key: "Page URL", size: 450 },
    ],
  },
  {
    title: "Device info",
    options: [
      { name: "Device type", key: "Device type" },
      { name: "Browser type", key: "Browser type" },
      { name: "Operating system", key: "Operating system" },
    ],
  },
];

export const CRM_DIMENSION_GROUPS = [
  {
    title: "Time",
    options: [
      { name: "Day", key: "Day" },
      { name: "Month", key: "Month" },
      { name: "Week", key: "Week" },
    ],
  },
  {
    title: "Candidate",
    options: [
      { name: "Source", key: "Source", size: 200 },
      { name: "Country", key: "Country", size: 160 },
      { name: "State", key: "State", size: 160 },
    ],
  },
  {
    title: "Campaign",
    options: [
      { name: "Campaign type", key: "Campaign type" },
      { name: "Campaign name", key: "Campaign name" },
      { name: "Campaign activated", key: "Campaign activated" },
    ],
  },
  {
    title: "Recruiter",
    options: [{ name: "Recruiter name", key: "Recruiter name" }],
  },
];

export const SOCIAL_ANALYTICS_DIMENSION_GROUPS = [
  {
    title: "Time",
    options: [
      { name: "Day", key: "Day" },
      { name: "Week", key: "Week" },
      { name: "Month", key: "Month" },
    ],
  },
  {
    title: "Campaign",
    options: [{ name: "Campaign name", key: "Campaign name", size: 280 }],
  },
  {
    title: "Geography",
    options: [
      { name: "State", key: "State", size: 160 },
      { name: "Country", key: "Country", size: 160 },
    ],
  },
  {
    title: "Segments",
    options: [],
  },
];

export const JOB_DIMENSION_OPTIONS_HOME = [
  {
    title: "Job",
    options: [
      { name: "Job title", key: "jobTitle", mojoKey: "title" },
      { name: "Req ID", key: "jobRefNumber", mojoKey: "refNumber" },
    ],
  },
  {
    title: "Job location(Client)",
    options: [
      { name: "Zip", key: "jobZip", mojoKey: "zip" },
      { name: "Job City", key: "jobCity", mojoKey: "city" },
      // { name: "Joveo City", key: "joveoCity", mojoKey: "city" },
      { name: "Job State", key: "jobState", mojoKey: "state" },
      // { name: "Joveo State", key: "joveoState", mojoKey: "state" },
      { name: "Job Country", key: "jobCountry", mojoKey: "country" },
      // { name: "Joveo Country", key: "joveoCountry", mojoKey: "country" },
    ],
  },
  {
    title: "Job category",
    options: [{ name: "Category", key: "jobCategory", mojoKey: "category" }],
  },
];

export const CAMPAIGN_PERFORMANCE_METRIC_GROUPS = [
  {
    title: "Clicks",
    options: [
      { name: "Clicks", key: "Clicks", size: 100 },
      { name: "CPC", key: "CPC", size: 120 },
      { name: "Latent clicks", key: "Latent clicks", size: 120 },
      { name: "Foreign clicks", key: "Foreign clicks", size: 120 },
      { name: "Bot clicks", key: "Bot clicks", size: 120 },
      { name: "Duplicate clicks", key: "Duplicate clicks", size: 120 },
    ],
  },
  {
    title: "Applies",
    options: [
      { name: "Applies", key: "Applies", size: 120 },
      { name: "CPA", key: "CPA", size: 120 },
      { name: "Target CPA", key: "Target CPA", size: 120 },
      { name: "CPAS", key: "CPAS", size: 120 },
      { name: "CTA (%)", key: "CTA (%)", size: 120 },
      { name: "Apply starts", key: "Apply starts", size: 120 },
      { name: "Average apply time (minute)", key: "Average apply time (minute)", size: 120 },
      { name: "CTAS (%)", key: "CTAS (%)", size: 120 },
    ],
  },
  {
    title: "Spend",
    options: [
      { name: "Spend", key: "Spend", size: 120 },
      { name: "Media spend", key: "Media spend", size: 120 },
    ],
  },
  {
    title: "Hires",
    options: [
      { name: "Hires", key: "Hires", size: 120 },
      { name: "CPH", key: "CPH", size: 120 },
      { name: "ATH (%)", key: "ATH (%)", size: 120 },
      { name: "Average time to hire (days)", key: "Average time to hire (days)", size: 120 },
    ],
  },
  {
    title: "Goals",
    options: [
      { name: "Spend goal", key: "Spend goal", size: 120 },
      { name: "CPA goal", key: "CPA goal", size: 120 },
      { name: "COE goal", key: "Apply goal", size: 120 },
    ],
  },
];

export const JOB_PERFORMANCE_METRIC_GROUPS = [
  {
    title: "Expansions",
    options: [{ name: "No of expansions", key: "No of expansions" }],
  },
  {
    title: "Clicks",
    options: [
      { name: "Clicks", key: "Clicks" },
      { name: "CPC", key: "CPC" },
      { name: "Latent clicks", key: "Latent clicks" },
      { name: "Foreign clicks", key: "Foreign clicks" },
      { name: "Bot clicks", key: "Bot clicks" },
      { name: "Duplicate clicks", key: "Duplicate clicks" },
    ],
  },
  {
    title: "Applies",
    options: [
      { name: "Applies", key: "Applies" },
      { name: "CPA", key: "CPA" },
      { name: "Target CPA", key: "Target CPA" },
      { name: "CPAS", key: "CPAS" },
      { name: "CTA (%)", key: "CTA (%)" },
      { name: "Apply starts", key: "Apply starts" },
      { name: "Average apply time (minute)", key: "Average apply time (minute)" },
      { name: "CTAS (%)", key: "CTAS (%)" },
    ],
  },
  {
    title: "Spend",
    options: [
      { name: "Spend", key: "Spend" },
      { name: "Media spend", key: "Media spend" },
    ],
  },
  {
    title: "Hires",
    options: [
      { name: "Hires", key: "Hires" },
      { name: "CPH", key: "CPH" },
      { name: "ATH (%)", key: "ATH (%)" },
      { name: "Average time to hire (days)", key: "Average time to hire (days)" },
    ],
  },
];

export const JOB_SPONSORSHIP_METRIC_GROUPS = [
  {
    title: "Jobs",
    options: [
      { name: "Sponsored jobs count", key: "Sponsored jobs count" },
      { name: "Total jobs count", key: "Total jobs count" },
    ],
  },
];

export const EXPANSIONS_METRIC_GROUPS = [
  {
    title: "Clicks",
    options: [
      { name: "Clicks", key: "Clicks" },
      { name: "CPC", key: "CPC" },
      { name: "Latent clicks", key: "Latent clicks" },
      { name: "Foreign clicks", key: "Foreign clicks" },
      { name: "Bot clicks", key: "Bot clicks" },
      { name: "Duplicate clicks", key: "Duplicate clicks" },
    ],
  },
  {
    title: "Applies",
    options: [
      { name: "Applies", key: "Applies" },
      { name: "CPA", key: "CPA" },
      { name: "CTA (%)", key: "CTA (%)" },
      { name: "Apply starts", key: "Apply starts" },
      { name: "Average apply time (minute)", key: "Average apply time (minute)" },
    ],
  },
  {
    title: "Spend",
    options: [
      { name: "Spend", key: "Spend" },
      { name: "Media spend", key: "Media spend" },
    ],
  },
  {
    title: "Hires",
    options: [
      { name: "Hires", key: "Hires" },
      { name: "CPH", key: "CPH" },
      { name: "ATH (%)", key: "ATH (%)" },
      { name: "Average time to hire (days)", key: "Average time to hire (days)" },
    ],
  },
];

export const EVENT_METRIC_GROUPS = [
  {
    title: "Spend",
    options: [
      { name: "Spend", key: "Spend" },
      { name: "Media spend", key: "Media spend" },
    ],
  },
];

export const TOTAL_STATS_METRIC_GROUPS = [
  {
    title: "Clicks",
    options: [
      { name: "Clicks", key: "Clicks" },
      { name: "Bot clicks", key: "Bot Clicks" },
    ],
  },
  {
    title: "Applies",
    options: [
      { name: "Applies", key: "Applies" },
      { name: "CTA (%)A", key: "CTA (%)" },
      { name: "Apply starts", key: "Apply starts" },
    ],
  },
  {
    title: "Hires",
    options: [
      { name: "Hires", key: "Hires" },
      { name: "ATH (%)", key: "ATH (%)" },
    ],
  },
];

export const CAREER_SITE_METRIC_GROUPS = [
  {
    title: "Traffic",
    options: [
      { name: "Unique visitors", key: "Unique visitors" },
      { name: "Total visitors", key: "Total visitors" },
      { name: "New visitors", key: "New visitors" },
      { name: "Returning visitors", key: "Returning visitors" },
      { name: "Page views", key: "Page views" },
    ],
  },
  {
    title: "Engagement",
    options: [
      { name: "Average session duration", type: "seconds", key: "Average session duration" },
      { name: "Sessions per user", key: "Sessions per user" },
      { name: "Bounce rate", type: "percentage", key: "Bounce rate" },
      { name: "Scroll depth", type: "percentage", key: "Scroll depth" },
    ],
  },
  {
    title: "Conversion",
    options: [
      { name: "Visited jobs page", type: "percentage", key: "Visited jobs page" },
      { name: "Started application", type: "percentage", key: "Started application" },
      { name: "Completed application", type: "percentage", key: "Completed application" },
      { name: "Conversion rate", type: "percentage", key: "Conversion rate" },
    ],
  },
];

export const CRM_METRIC_GROUPS = [
  {
    title: "Engagement",
    options: [
      { name: "Delivery rate", type: "percentageFromFraction", key: "Delivery rate" },
      { name: "Open rate", type: "percentageFromFraction", key: "Open rate" },
      { name: "Click rate", type: "percentageFromFraction", key: "Click rate" },
      { name: "Unsubscribe rate", type: "percentageFromFraction", key: "Unsubscribe rate" },
      { name: "Messages sent", key: "Messages sent" },
    ],
  },
  {
    title: "Conversion",
    options: [
      { name: "Apply start", key: "Apply start" },
      { name: "Apply finish", key: "Apply finish" },
      { name: "Shortlisted", key: "Shortlisted" },
      { name: "Call screened", key: "Call screened" },
      { name: "Interview", key: "Interview" },
      { name: "Hires", key: "Hires" },
    ],
  },
];

export const SOCIAL_ANALYTICS_METRIC_GROUPS = [
  {
    title: "Volume",
    options: [
      { name: "Impressions", key: "Impressions" },
      { name: "Clicks", key: "Clicks" },
      { name: "Conversions", key: "Conversions" },
    ],
  },
  {
    title: "Engagement",
    options: [{ name: "CTR", key: "CTR" }],
  },
  {
    title: "Conversion",
    options: [{ name: "Conversion rate", key: "Conversion rate", type: "percentage" }],
  },
  {
    title: "Cost",
    options: [
      { name: "Total spend", key: "Total spend" },
      { name: "CPC", key: "CPC" },
      { name: "CPM", key: "CPM" },
      { name: "Cost per conversion", key: "Cost per conversion" },
    ],
  },
];

export const CAMPAIGN_PERFORMANCE_COLUMN_DEFAULTS = {
  dimensions: [
    {
      title: "Campaign",
      options: [
        { name: "Status", key: "Status", size: 80, isFrozen: true },
        { name: "Campaign name", key: "Campaign name", size: 180, isFrozen: true },
      ],
    },
    {
      title: "Client",
      options: [{ name: "Client name", key: "Client name", size: 150 }],
    },
    {
      title: "Job group",
      options: [{ name: "Job group name", key: "Job group name", size: 150 }],
    },
  ],
  metrics: [
    {
      title: "Clicks",
      options: [
        { name: "Clicks", key: "Clicks" },
        { name: "CPC", key: "CPC" },
      ],
    },
    {
      title: "Spend",
      options: [{ name: "Spend", key: "Spend" }],
    },
    {
      title: "Hires",
      options: [
        { name: "Hires", key: "Hires" },
        { name: "CPH", key: "CPH" },
      ],
    },
    {
      title: "Applies",
      options: [
        { name: "Applies", key: "Applies" },
        { name: "CPA", key: "CPA" },
        { name: "CTA", key: "CTA (%)" },
      ],
    },
  ],
};

export const JOB_PERFORMANCE_COLUMN_DEFAULTS = {
  dimensions: [
    {
      title: "Job",
      options: [
        { name: "Status", key: "Status", size: 80, isFrozen: true },
        { name: "Job title", key: "Job title", mojoKey: "title", isFrozen: true },
        { name: "Job req ID", key: "Job req ID", mojoKey: "refNumber" },
      ],
    },
  ],
  metrics: [
    {
      title: "Expansions",
      options: [{ name: "No of expansions", key: "No of expansions" }],
    },
    {
      title: "Clicks",
      options: [
        { name: "Clicks", key: "Clicks" },
        { name: "CPC", key: "CPC" },
      ],
    },
    {
      title: "Spend",
      options: [{ name: "Spend", key: "Spend" }],
    },
    {
      title: "Hires",
      options: [
        { name: "Hires", key: "Hires" },
        { name: "CPH", key: "CPH" },
      ],
    },
    {
      title: "Applies",
      options: [
        { name: "Applies", key: "Applies" },
        { name: "CPA", key: "CPA" },
        { name: "CTA (%)", key: "CTA (%)" },
      ],
    },
  ],
};

export const JOB_SPONSORSHIP_COLUMN_DEFAULTS = {
  dimensions: [
    {
      title: "Event",
      options: [{ name: "Event date", key: "Event date" }],
    },
  ],
  metrics: [
    {
      title: "Jobs",
      options: [
        { name: "Sponsored jobs count", key: "Sponsored jobs count" },
        { name: "Total jobs count", key: "Total jobs count" },
      ],
    },
  ],
};

export const EXPANSIONS_COLUMN_DEFAULTS = {
  dimensions: [
    {
      title: "Job",
      options: [
        { name: "Original req ID", key: "Original req ID", mojoKey: "refNumber" },
        { name: "Expanded req ID", key: "Expanded req ID" },
        { name: "Original job title", key: "Original job title", mojoKey: "title" },
        { name: "Expanded job title", key: "Expanded job title" },
      ],
    },
    {
      title: "Job location",
      options: [
        { name: "Original city", key: "Original city", mojoKey: "city" },
        { name: "Expanded job city", key: "Expanded job city" },
      ],
    },
  ],
  metrics: [
    {
      title: "Clicks",
      options: [
        { name: "Clicks", key: "Clicks" },
        { name: "CPC", key: "CPC" },
      ],
    },
    {
      title: "Spend",
      options: [{ name: "Spend", key: "Spend" }],
    },
    {
      title: "Hires",
      options: [
        { name: "Hires", key: "Hires" },
        { name: "CPH", key: "CPH" },
      ],
    },
    {
      title: "Applies",
      options: [
        { name: "Applies", key: "Applies" },
        { name: "CPA", key: "CPA" },
        { name: "CTA (%)", key: "CTA (%)" },
      ],
    },
  ],
};

export const EVENT_COLUMN_DEFAULTS = {
  dimensions: [
    {
      title: "Job",
      options: [
        { name: "Job req ID", key: "Job req ID", mojoKey: "refNumber" },
        {
          name: "Expanded req ID",
          key: "Expanded req ID",
          mojoKey: "refNumber",
        },
        { name: "Job title", key: "Job title", mojoKey: "title" },
        { name: "Job city", key: "Job city", mojoKey: "city" },
      ],
    },
    {
      title: "Publisher",
      options: [{ name: "Publisher name", key: "Publisher name", mojoKey: "title" }],
    },
    {
      title: "Event",
      options: [
        { name: "Event timestamp", key: "Event timestamp", mojoKey: "title" },
        { name: "Event IP", key: "Event IP", mojoKey: "title" },
        { name: "Click ID", key: "Click ID", mojoKey: "title" },
        { name: "Device type", key: "Device type", mojoKey: "title" },
        { name: "Event operating system", key: "Event operating system", mojoKey: "refNumber" },
        { name: "Event type", key: "Event type", mojoKey: "refNumber" },
        { name: "Event count", key: "Event count", mojoKey: "title" },
      ],
    },
  ],
  metrics: [
    {
      title: "Spend",
      options: [{ name: "Spend", key: "Spend" }],
    },
  ],
};

export const TOTAL_STATS_COLUMN_DEFAULTS = {
  dimensions: [
    {
      title: "Job",
      options: [
        { name: "Job title", key: "Job title", mojoKey: "title" },
        { name: "Job req ID", key: "Job req ID", mojoKey: "refNumber" },
      ],
    },
  ],
  metrics: [
    {
      title: "Clicks",
      options: [{ name: "Clicks", key: "Clicks" }],
    },
    {
      title: "Hires",
      options: [{ name: "Hires", key: "Hires" }],
    },
    {
      title: "Applies",
      options: [
        { name: "Applies", key: "Applies" },
        { name: "CTA (%)", key: "CTA (%)" },
      ],
    },
  ],
};

export const CAREER_SITE_COLUMN_DEFAULTS = {
  dimensions: [
    {
      title: "Channel",
      options: [{ name: "Source", key: "Source", size: 200 }],
    },
  ],
  metrics: [
    {
      title: "Traffic",
      options: [
        { name: "Unique visitors", key: "Unique visitors" },
        { name: "Total visitors", key: "Total visitors" },
      ],
    },
    {
      title: "Engagement",
      options: [
        { name: "Bounce rate", type: "percentage", key: "Bounce rate" },
        { name: "Average session duration", type: "seconds", key: "Average session duration" },
      ],
    },
    {
      title: "Conversion",
      options: [
        { name: "Started application", type: "percentage", key: "Started application" },
        { name: "Completed application", type: "percentage", key: "Completed application" },
      ],
    },
  ],
};

export const CRM_COLUMN_DEFAULTS = {
  dimensions: [
    {
      title: "Recruiter",
      options: [{ name: "Recruiter name", key: "Recruiter name" }],
    },
  ],
  metrics: [
    {
      title: "Engagement",
      options: [
        { name: "Delivery rate", type: "percentageFromFraction", key: "Delivery rate" },
        { name: "Open rate", type: "percentageFromFraction", key: "Open rate" },
      ],
    },
  ],
};

export const SOCIAL_ANALYTICS_COLUMN_DEFAULTS = {
  dimensions: [
    {
      title: "Campaign",
      options: [{ name: "Campaign name", key: "Campaign name", size: 280 }],
    },
  ],
  metrics: [
    {
      title: "Volume",
      options: [
        { name: "Impressions", key: "Impressions" },
        { name: "Clicks", key: "Clicks" },
        { name: "Conversions", key: "Conversions" },
      ],
    },
    {
      title: "Engagement",
      options: [{ name: "CTR", key: "CTR" }],
    },
    {
      title: "Conversion",
      options: [{ name: "Conversion rate", key: "Conversion rate", type: "percentage" }],
    },
    {
      title: "Cost",
      options: [
        { name: "Total spend", key: "Total spend" },
        { name: "CPC", key: "CPC" },
        { name: "Cost per conversion", key: "Cost per conversion" },
      ],
    },
  ],
};

export const REPORTS_CONFIG_MAP = {
  [CAMPAIGN_REPORT_TITLE]: {
    DEFAULT_COLUMNS: CAMPAIGN_PERFORMANCE_COLUMN_DEFAULTS,
    BASE_ADVANCED_FILTERS: CAMPAIGN_PERFORMANCE_ADVANCED_FILTERS,
    DIMENSIONS: CAMPAIGN_PERFORMANCE_DIMENSION_GROUPS,
    METRICS: CAMPAIGN_PERFORMANCE_METRIC_GROUPS,
    ADDITIONAL_FIELDS_IN_API: ["Currency"],
    ADDITIONAL_ADVANCED_FILTERS: false,
    CURRENCY_KEY: "Currency",
  },
  [JOB_PERFORMANCE_REPORT_TITLE]: {
    DEFAULT_COLUMNS: JOB_PERFORMANCE_COLUMN_DEFAULTS,
    BASE_ADVANCED_FILTERS: JOB_PERFORMANCE_ADVANCED_FILTERS,
    DIMENSIONS: JOB_PERFORMANCE_DIMENSION_GROUPS,
    METRICS: JOB_PERFORMANCE_METRIC_GROUPS,
    PREFIX: "cif",
    JOB_NODES_LOCATION: 3,
    ADDITIONAL_FIELDS_IN_API: ["Currency"],
    ADDITIONAL_ADVANCED_FILTERS: true,
    JOB_ADDITIONAL_NODE_INDEX: 3,
    CURRENCY_KEY: "Currency",
  },
  [JOB_SPONSORSHIP_REPORT_TITLE]: {
    DEFAULT_COLUMNS: JOB_SPONSORSHIP_COLUMN_DEFAULTS,
    BASE_ADVANCED_FILTERS: JOB_SPONSORSHIP_ADVANCED_FILTERS,
    DIMENSIONS: JOB_SPONSORSHIP_DIMENSIONS_GROUPS,
    METRICS: JOB_SPONSORSHIP_METRIC_GROUPS,
    ADDITIONAL_FIELDS_IN_API: [],
    ADDITIONAL_ADVANCED_FILTERS: false,
  },
  [EXPANSIONS_REPORT_TITLE]: {
    DEFAULT_COLUMNS: EXPANSIONS_COLUMN_DEFAULTS,
    BASE_ADVANCED_FILTERS: EXPANSIONS_ADVANCED_FILTERS,
    DIMENSIONS: EXPANSIONS_DIMENSION_GROUPS,
    METRICS: EXPANSIONS_METRIC_GROUPS,
    PREFIX: "cif",
    JOB_NODES_LOCATION: 3,
    ADDITIONAL_FIELDS_IN_API: ["Currency"],
    ADDITIONAL_ADVANCED_FILTERS: true,
    JOB_ADDITIONAL_NODE_INDEX: 3,
    CURRENCY_KEY: "Currency",
  },
  [EVENT_REPORT_TITLE]: {
    DEFAULT_COLUMNS: EVENT_COLUMN_DEFAULTS,
    BASE_ADVANCED_FILTERS: EVENT_ADVANCED_FILTERS,
    DIMENSIONS: EVENT_DIMENSION_GROUPS,
    METRICS: EVENT_METRIC_GROUPS,
    PREFIX: "cif",
    JOB_NODES_LOCATION: 1,
    ADDITIONAL_FIELDS_IN_API: ["Currency"],
    ADDITIONAL_ADVANCED_FILTERS: true,
    JOB_ADDITIONAL_NODE_INDEX: 1,
    CURRENCY_KEY: "Currency",
  },
  [TOTAL_STATS_REPORT_TITLE]: {
    DEFAULT_COLUMNS: TOTAL_STATS_COLUMN_DEFAULTS,
    BASE_ADVANCED_FILTERS: TOTAL_STATS_ADVANCED_FILTERS,
    DIMENSIONS: TOTAL_STATS_DIMENSION_GROUPS,
    METRICS: TOTAL_STATS_METRIC_GROUPS,
    PREFIX: "cif",
    JOB_NODES_LOCATION: 3,
    ADDITIONAL_FIELDS_IN_API: ["Currency"],
    ADDITIONAL_ADVANCED_FILTERS: true,
    JOB_ADDITIONAL_NODE_INDEX: 3,
    UTM_TAGS_LOCATION: 4,
    CURRENCY_KEY: "Currency",
  },
  [CAREER_SITE_REPORT_TITLE]: {
    DEFAULT_COLUMNS: CAREER_SITE_COLUMN_DEFAULTS,
    DIMENSIONS: CAREER_SITE_DIMENSION_GROUPS,
    METRICS: CAREER_SITE_METRIC_GROUPS,
    ADDITIONAL_FIELDS_IN_DOWNLOAD: ["Currency"],
    ADDITIONAL_FIELDS_IN_API: ["Currency"],
    CURRENCY_KEY: "Currency",
  },
  [CRM_REPORT_TITLE]: {
    DEFAULT_COLUMNS: CRM_COLUMN_DEFAULTS,
    DIMENSIONS: CRM_DIMENSION_GROUPS,
    METRICS: CRM_METRIC_GROUPS,
    ADDITIONAL_FIELDS_IN_API: ["Currency"],
    CURRENCY_KEY: "Currency",
  },
  [SOCIAL_ANALYTICS_REPORT_TITLE]: {
    DEFAULT_COLUMNS: SOCIAL_ANALYTICS_COLUMN_DEFAULTS,
    DIMENSIONS: SOCIAL_ANALYTICS_DIMENSION_GROUPS,
    METRICS: SOCIAL_ANALYTICS_METRIC_GROUPS,
    ADDITIONAL_FIELDS_IN_API: ["Currency"],
    CURRENCY_KEY: "Currency",
  },
  // [SOURCING_REPORT_TITLE]: {
  //   VIEW: "",
  //   GLOBAL_FILTERS: {},
  //   DEFAULT_COLUMNS: SOURCING_REPORT_COLUMN_DEFAULTS,
  //   BASE_ADVANCED_FILTERS: [],
  //   DIMENSIONS: SOURCING_REPORT_DIMENSION_GROUPS,
  //   METRICS: SOURCING_REPORT_METRIC_GROUPS,
  //   ADDITIONAL_FIELDS_IN_DOWNLOAD: [],
  //   ADDITIONAL_FIELDS_IN_API: [],
  //   ADDITIONAL_ADVANCED_FILTERS: false,
  //   SORTS: [],
  // },
};

export const TABS_IN_DISPLAY_MAX_LIMIT = 6;
export const TABS_IN_DISPLAY_MIN_LIMIT = 1;
export const REPORTS_GROUPS = ["Programmatic", "Career Site", "CRM", "Social Analytics"];
