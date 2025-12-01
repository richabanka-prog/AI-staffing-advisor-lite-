import { CAREER_SITE_IDENTIFIERS, CRM_IDENTIFIERS, PROGRAMMATIC_IDENTIFIERS, SOCIAL_ANALYTICS_IDENTIFIERS } from './AppConstants';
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
  SOCIAL_ANALYTICS_REPORT_ROUTE
} from './AppRoutes';

export const CAMPAIGN_REPORT_TITLE = 'Campaign Performance'
export const JOB_PERFORMANCE_REPORT_TITLE = 'Job Performance'
export const JOB_SPONSORSHIP_REPORT_TITLE = 'Job Sponsorship'
export const EXPANSIONS_REPORT_TITLE = 'Expansions'
export const EVENT_REPORT_TITLE = 'Event'
export const TOTAL_STATS_REPORT_TITLE = "Non-Joveo Stats"
export const CAREER_SITE_REPORT_TITLE = "Career Site Overview"
export const CRM_REPORT_TITLE = "CRM Overview"
export const SOCIAL_ANALYTICS_REPORT_TITLE = "Social Analytics"

const JOB_PERFORMANCE_REPORT_DISABLED_TEXT = "Select the instance and client to enable the job performance report"
const EVENT_REPORT_DISABLED_TEXT = "Select the instance and client to enable the event report"
const EXPANSIONS_REPORT_DISABLED_TEXT = "Select the instance and client to enable the expansions report"
const TOTAL_STATS_REPORT_DISABLED_TEXT = "Select the instance and client to enable the non-joveo stats report"
const SOCIAL_ANALYTICS_REPORT_DISABLED_TEXT = "Select the instance and client to enable the social analytics report"

export const REPORTS_TABS_SELECTED_LS_KEY = "reportsTabsSelected"

export const DEVICE_TYPES = ["Mobile", "Desktop", "Unknown"]

export const DATE_SORT_TYPES = {
  DAY: "day",
  WEEK: "week",
  MONTH: "month"
}

export const REPORTS_TABS = [
  {
    title: CAMPAIGN_REPORT_TITLE,
    redirect: CAMPAIGN_PERFORMANCE_REPORT_ROUTE_IDENTIFIER,
    route: `/reports/${CAMPAIGN_PERFORMANCE_REPORT_ROUTE}`,
    group: "Programmatic",
    productKey: PROGRAMMATIC_IDENTIFIERS.productKey,
    identifier: "campaign_performance"
  },
  {
    title: JOB_PERFORMANCE_REPORT_TITLE,
    redirect: JOB_PERFORMANCE_REPORT_ROUTE_IDENTIFIER,
    route: `/reports/${JOB_PERFORMANCE_REPORT_ROUTE}`,
    disabledText: JOB_PERFORMANCE_REPORT_DISABLED_TEXT,
    group: "Programmatic",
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
    disabledText: EXPANSIONS_REPORT_DISABLED_TEXT,
    group: "Programmatic",
    productKey: PROGRAMMATIC_IDENTIFIERS.productKey,
    identifier: "expansions"
  },
  {
    title: EVENT_REPORT_TITLE,
    redirect: EVENT_REPORT_ROUTE_IDENTIFIER,
    route: `/reports/${EVENT_REPORT_ROUTE}`,
    disabledText: EVENT_REPORT_DISABLED_TEXT,
    group: "Programmatic",
    productKey: PROGRAMMATIC_IDENTIFIERS.productKey,
    identifier: "event"
  },
  {
    title: TOTAL_STATS_REPORT_TITLE,
    redirect: TOTAL_STATS_REPORT_ROUTE_IDENTIFIER,
    route: `/reports/${TOTAL_STATS_REPORT_ROUTE}`,
    disabledText: TOTAL_STATS_REPORT_DISABLED_TEXT,
    group: "Programmatic",
    productKey: PROGRAMMATIC_IDENTIFIERS.productKey,
    identifier: "non_joveo_stats"

  },
  {
    title: CAREER_SITE_REPORT_TITLE,
    redirect: CAREER_SITE_REPORT_ROUTE_IDENTIFIER,
    route: `/reports/${CAREER_SITE_REPORT_ROUTE}`,
    group: "Career Site",
    productKey: CAREER_SITE_IDENTIFIERS.productKey,
    identifier: "career_site_overview"
  },
  {
    title: CRM_REPORT_TITLE,
    redirect: CRM_REPORT_ROUTE_IDENTIFIER,
    route: `/reports/${CRM_REPORT_ROUTE}`,
    group: "CRM",
    productKey: CRM_IDENTIFIERS.productKey,
    identifier: "crm_overview"
  },
  {
    title: SOCIAL_ANALYTICS_REPORT_TITLE,
    redirect: SOCIAL_ANALYTICS_REPORT_ROUTE_IDENTIFIER,
    route: `/reports/${SOCIAL_ANALYTICS_REPORT_ROUTE}`,
    group: "Social Analytics",
    disabledText: SOCIAL_ANALYTICS_REPORT_DISABLED_TEXT,
    productKey: SOCIAL_ANALYTICS_IDENTIFIERS.productKey,
    identifier: "social_analytics_overview"
  }
]

export const CAMPAIGN_PERFORMANCE_ADVANCED_FILTERS = [
  { name: "Campaign name", field: "campaignName" },
  { name: "Job group name", field: "jobgroupName" },
  { name: "Publisher name", field: "publisherName" },
  { name: "Publisher type", field: "publisherBidType" },
]

export const JOB_PERFORMANCE_ADVANCED_FILTERS = [
  { name: "Campaign name", field: "campaignName" },
  { name: "Job group name", field: "jobgroupName" },
  { name: "Publisher name", field: "publisherName" },
  { name: "Publisher type", field: "publisherBidType" },
  { name: "Expansion status", field: "isJobExpanded" },
]

export const JOB_SPONSORSHIP_ADVANCED_FILTERS = [
  { name: "Campaign name", field: "campaignName" },
  { name: "Job group name", field: "jobgroupName" },
]

export const EXPANSIONS_ADVANCED_FILTERS = [
  { name: "Campaign name", field: "campaignName" },
  { name: "Job group name", field: "jobgroupName" },
  { name: "Publisher name", field: "publisherName" },
  { name: "Publisher type", field: "publisherType" },
]

export const EVENT_ADVANCED_FILTERS = [
  { name: "Campaign name", field: "campaignName" },
  { name: "Job group name", field: "jobgroupName" },
  { name: "Publisher type", field: "publisherType" },
];

export const TOTAL_STATS_ADVANCED_FILTERS = [
  { name: "Campaign name", field: "campaignName" },
  { name: "Job group name", field: "jobgroupName" }
]

export const CAMPAIGN_PERFORMANCE_DIMENSION_GROUPS = [
  {
    title: "Client",
    options: [
      { name: "Client name", key: "Client" },
      { name: "Client ID", key: "Client ID" }
    ]
  },
  {
    title: "Campaign",
    options: [
      { name: "Campaign name", key: "Campaign" },
      { name: "Campaign ID", key: "Campaign ID" }
    ]
  },
  {
    title: "Job group",
    options: [
      { name: "Job group name", key: "Job group" },
      { name: "Job group ID", key: "Job Group ID" }
    ]
  },
  {
    title: "Publisher",
    options: [
      { name: "Publisher name", key: "Publisher" },
    ]
  },
  {
    title: "Date",
    options: [
      { name: "Day wise", key: "Date", sortingFn: "dateSortingFn", sortType: DATE_SORT_TYPES.DAY },
      { name: "Week wise", key: "Week", sortingFn: "dateSortingFn", sortType: DATE_SORT_TYPES.WEEK },
      { name: "Month wise", key: "Month", sortingFn: "dateSortingFn", sortType: DATE_SORT_TYPES.MONTH },
    ]
  },
  {
    title: "Week",
    options: [
      { name: "Week number", key: "Week Num" },
    ]
  }
]

export const JOB_PERFORMANCE_DIMENSION_GROUPS = [
  {
    title: "Job",
    options: [
      { name: "Job title", key: "Job Title", mojoKey: "title" },
      { name: "Req ID", key: "Job Req Id", mojoKey: "refNumber" },
      { name: "Job company", key: "Job company", mojoKey: "company" },
    ]
  },
  {
    title: "Job location(Client/Joveo)",
    options: [
      { name: "Zip", key: "Job Zip", mojoKey: "zip" },
      { name: "Job City", key: "Job City", mojoKey: "city" },
      { name: "Joveo City", key: "Joveo City", mojoKey: "city" },
      { name: "Job State", key: "Job State", mojoKey: "state" },
      { name: "Joveo State", key: "Joveo State", mojoKey: "state" },
      { name: "Job Country", key: "Job Country", mojoKey: "country" },
      { name: "Joveo Country", key: "Joveo Country", mojoKey: "country" },
    ]
  },
  {
    title: "Job category",
    options: [
      { name: "Category", key: "Job Category", mojoKey: "category" },
    ]
  },
  {
    title: "Client",
    options: [
      { name: "Client name", key: "Client" },
      { name: "Client ID", key: "Client ID" }
    ]
  },
  {
    title: "Campaign",
    options: [
      { name: "Campaign name", key: "Campaign" },
      { name: "Campaign ID", key: "Campaign ID" }
    ]
  },
  {
    title: "Job group",
    options: [
      { name: "Job group name", key: "Job group" },
      { name: "Job group ID", key: "Job Group ID" }
    ]
  },
  {
    title: "Publisher",
    options: [
      { name: "Publisher name", key: "Publisher" },
    ]
  },
  {
    title: "Date",
    options: [
      { name: "Day wise", key: "Date", sortingFn: "dateSortingFn", sortType: DATE_SORT_TYPES.DAY },
      { name: "Week wise", key: "Week", sortingFn: "dateSortingFn", sortType: DATE_SORT_TYPES.WEEK },
      { name: "Month wise", key: "Month", sortingFn: "dateSortingFn", sortType: DATE_SORT_TYPES.MONTH },
    ]
  },
  {
    title: "Week",
    options: [
      { name: "Week number", key: "Week Num" },
    ]
  }
]

export const JOB_SPONSORSHIP_DIMENSIONS_GROUPS = [
  {
    title: "Event",
    options: [
      { name: "Event date", key: "Event Date" }
    ]
  },
]

export const EXPANSIONS_DIMENSION_GROUPS = [
  {
    title: "Job",
    options: [
      { name: "Original Req ID", key: "Original Req IDr", mojoKey: "refNumber" },
      { name: "Expanded Req ID", key: "Expanded Req ID" },
      { name: "Original job title", key: "Original job title", mojoKey: "title" },
      { name: "Expanded job title", key: "Expanded job title" },
      { name: "Job company", key: "Job company", mojoKey: "company" },
    ]
  },
  {
    title: "Job location",
    options: [
      { name: "Original Zip", key: "Original Zip", mojoKey: "zip" },
      { name: "Expanded Zip", key: "Expanded Zip" },
      { name: "Original City", key: "Original City", mojoKey: "city" },
      { name: "Expanded Job City", key: "Expanded Job City" },
      { name: "Expanded Joveo City", key: "Expanded Joveo City" },
      { name: "Original State", key: "Original State", mojoKey: "state" },
      { name: "Expanded Job State", key: "Expanded Job State" },
      { name: "Expanded Joveo State", key: "Expanded Joveo State" },
      { name: "Original Country", key: "Original Country", mojoKey: "country" },
      { name: "Expanded Job Country", key: "Expanded Job Country" },
      { name: "Expanded Joveo Country", key: "Expanded Joveo Country" },
    ]
  },
  {
    title: "Job category",
    options: [
      { name: "Category", key: "Category", mojoKey: "category" },
    ]
  },
  {
    title: "Publisher",
    options: [
      { name: "Publisher name", key: "Publisher" }
    ]
  },
  {
    title: "Date",
    options: [
      { name: "Day wise", key: "Date", sortingFn: "dateSortingFn", sortType: DATE_SORT_TYPES.DAY },
      { name: "Week wise", key: "Week", sortingFn: "dateSortingFn", sortType: DATE_SORT_TYPES.WEEK },
      { name: "Month wise", key: "Month", sortingFn: "dateSortingFn", sortType: DATE_SORT_TYPES.MONTH },
    ]
  },
  {
    title: "Week",
    options: [
      { name: "Week number", key: "Week Num" },
    ]
  }
]

export const EVENT_DIMENSION_GROUPS = [
  {
    title: "Job",
    options: [
      { name: "Job Req ID", key: "Job Req ID", mojoKey: "refNumber", },
      { name: "Expanded Req ID", key: "Expanded Req ID", mojoKey: "refNumber", },
      { name: "Job Title", key: "Job Title", mojoKey: "title", },
      { name: "Job company", key: "Job company", mojoKey: "company" },
      { name: "Job City", key: "Job City", mojoKey: "city", },
      { name: "Joveo City", key: "Joveo City", mojoKey: "city", },
      { name: "Job Country", key: "Job Country", mojoKey: "country", },
      { name: "Joveo Country", key: "Joveo Country", mojoKey: "country", },
      { name: "Job State", key: "Job State", mojoKey: "state", },
      { name: "Joveo State", key: "Joveo State", mojoKey: "state", },
    ],
  },
  {
    title: "Publisher",
    options: [
      { name: "Publisher Name", key: "Publisher", mojoKey: "title", },
    ],
  },
  {
    title: "Click",
    options: [
      { name: "Conversion Click ID", key: "Conversion Click ID", mojoKey: "refNumber", },
    ],
  },
  {
    title: "Event",
    options: [
      { name: "Event City", key: "Event City", mojoKey: "city", },
      { name: "Event Timestamp Time", key: "Event Timestamp Time", mojoKey: "title", },
      { name: "Event IP", key: "Event IP", mojoKey: "title", },
      { name: "Click ID", key: "Click ID", mojoKey: "title", },
      { name: "Device Type", key: "Device Type", mojoKey: "title", },
      { name: "Event Operating System", key: "Event Operating System", mojoKey: "refNumber", },
      { name: "Event Type", key: "Event Type", mojoKey: "refNumber", },
      { name: "Event Count", key: "Event Count", mojoKey: "title", },
    ],
  },
];

export const TOTAL_STATS_DIMENSION_GROUPS = [
  {
    title: "Job",
    options: [
      { name: "Job title", key: "Job title", mojoKey: "title" },
      { name: "Req ID", key: "Req ID", mojoKey: "refNumber" },
      { name: "Job company", key: "Job company", mojoKey: "company" },
    ]
  },
  {
    title: "Job location(Client/Joveo)",
    options: [
      { name: "Job Zip", key: "Job Zip", mojoKey: "zip" },
      { name: "Job City", key: "Job City", mojoKey: "city" },
      { name: "Job State", key: "Job State", mojoKey: "state" },
      { name: "Job Country", key: "Job Country", mojoKey: "country" },
    ]
  },
  {
    title: "Job category",
    options: [
      { name: "Category", key: "Category", mojoKey: "category" },
    ]
  },
  {
    title: "Client",
    options: [
      { name: "Client name", key: "Client" },
      { name: "Client ID", key: "Client ID" }
    ]
  },
  {
    title: "Campaign",
    options: [
      { name: "Campaign name", key: "Campaign" },
      { name: "Campaign ID", key: "Campaign ID" }
    ]
  },
  {
    title: "Job group",
    options: [
      { name: "Job group name", key: "Job group" },
      { name: "Job group ID", key: "Job Group ID" }
    ]
  },
  {
    title: "Date",
    options: [
      { name: "Day wise", key: "Date", sortingFn: "dateSortingFn", sortType: DATE_SORT_TYPES.DAY },
      { name: "Week wise", key: "Week", sortingFn: "dateSortingFn", sortType: DATE_SORT_TYPES.WEEK },
      { name: "Month wise", key: "Month", sortingFn: "dateSortingFn", sortType: DATE_SORT_TYPES.MONTH },
    ]
  },
  {
    title: "Week",
    options: [
      { name: "Week number", key: "Week Num" },
    ]
  }
]

export const CAREER_SITE_DIMENSION_GROUPS = [
  {
    title: "Time",
    options: [
      { name: "Day", key: "Day" },
      { name: "Month", key: "Month" },
      { name: "Week", key: "Week" },
    ]
  },
  {
    title: "Geography",
    options: [
      { name: "Country", key: "Country" },
      { name: "State", key: "State" },
      { name: "City", key: "City" },
    ]
  },
  {
    title: "Channel",
    options: [
      { name: "Source", key: "Source" },
      { name: "DSP", key: "DSP" },
      { name: "Referrer", key: "Referrer" }
    ]
  },
  {
    title: "UTM parameters",
    options: [
      { name: "UTM Medium", key: "UTM Medium" },
      { name: "UTM Campaign", key: "UTM Campaign" },
      { name: "UTM Source", key: "UTM Source" },
      { name: "UTM Source Type", key: "UTM Source Type" },
      { name: "UTM Audience", key: "UTM Audience" },
      { name: "UTM Content", key: "UTM Content" },
      { name: "UTM Job ID", key: "UTM Job ID" },
      { name: "UTM Page", key: "UTM Page" },
      { name: "UTM Term", key: "UTM Term" }
    ]
  },
  {
    title: "Content",
    options: [
      { name: "Page name", key: "Page Name" },
      { name: "Website ID", key: "Website ID" },
      { name: "Page URL", type: "url", key: "Page URL" }
    ]
  },
  {
    title: "Device info",
    options: [
      { name: "Device type", key: "Device Type" },
      { name: "Browser type", key: "Browser Type" },
      { name: "Operating System", key: "Operating System" }
    ]
  }
]

export const CRM_DIMENSION_GROUPS = [
  {
    title: "Time",
    options: [
      { name: "Day", key: "Day" },
      { name: "Month", key: "Month" },
      { name: "Week", key: "Week" },
    ]
  },
  {
    title: "Candidate",
    options: [
      { name: "Source", key: "Source" },
      { name: "Country", key: "Country" },
      { name: "State", key: "State" }
    ]
  },
  {
    title: "Campaign",
    options: [
      { name: "Campaign type", key: "Campaign type" },
      { name: "Campaign name", key: "Campaign name" },
      { name: "Campaign activated", key: "Campaign activated" }
    ]
  },
  {
    title: "Recruiter",
    options: [
      { name: "Recruiter name", key: "Recruiter name" }
    ]
  }
]

export const SOCIAL_ANALYTICS_DIMENSION_GROUPS = [
  {
    title: "Time",
    options: [
      { name: "Day", key: "Day" },
      { name: "Week", key: "Week" },
      { name: "Month", key: "Month" },
    ]
  },
  {
    title: "Campaign",
    options: [
      { name: "Campaign name", key: "Campaign Name", size: 280 },
    ]
  },
  {
    title: "Geography",
    options: [
      { name: "State", key: "State" },
      { name: "Country", key: "Country" },
    ]
  },
  {
    title: "Segments",
    options: [
      { name: "Platform", key: "segment 1" },
    ]
  },
]

export const JOB_DIMENSION_OPTIONS_HOME = [
  {
    title: "Job",
    options: [
      { name: "Job title", key: "jobTitle", mojoKey: "title" },
      { name: "Req ID", key: "jobRefNumber", mojoKey: "refNumber" }
    ]
  },
  {
    title: "Job location(Client/Joveo)",
    options: [
      { name: "Zip", key: "jobZip", mojoKey: "zip" },
      { name: "Job City", key: "jobCity", mojoKey: "city" },
      { name: "Joveo City", key: "joveoCity", mojoKey: "city" },
      { name: "Job State", key: "jobState", mojoKey: "state" },
      { name: "Joveo State", key: "joveoState", mojoKey: "state" },
      { name: "Job Country", key: "jobCountry", mojoKey: "country" },
      { name: "Joveo Country", key: "joveoCountry", mojoKey: "country" },
    ]
  },
  {
    title: "Job category",
    options: [
      { name: "Category", key: "jobCategory", mojoKey: "category" },
    ]
  }
]

export const CAMPAIGN_PERFORMANCE_METRIC_GROUPS = [
  {
    title: "Clicks",
    options: [
      { name: "Clicks", key: "Clicks" },
      { name: "CPC", key: "CPC" },
      { name: "Latent clicks", key: "Latent Clicks" },
      { name: "Foreign clicks", key: "Foreign Clicks" },
      { name: "Bot clicks", key: "Bot Clicks" },
      { name: "Duplicate clicks", key: "Duplicate Clicks" },
    ],
  },
  {
    title: "Applies",
    options: [
      { name: "Applies", key: "Applies" },
      { name: "CPA", key: "CPA" },
      { name: "Target CPA", key: "Target CPA" },
      { name: "CPAS", key: "CPAS" },
      { name: "CTA", key: "CTA (%)" },
      { name: "Apply starts", key: "Apply Starts" },
      { name: "Average Apply Time (Minute)", key: "Average Apply Duration(mins)" },
      { name: "CTAS", key: "CTAS" },
    ],
  },
  {
    title: "Spend",
    options: [
      { name: "Spend", key: "Spend" },
      { name: "Media Spend", key: "Media Spend" },
    ]
  },
  {
    title: "Hires",
    options: [
      { name: "Hires", key: "Hires" },
      { name: "CPH", key: "CPH" },
      { name: "ATH", key: "ATH" },
      { name: "Avg. Time to Hire (Days)", key: "Average Time To Hire(days)" }
    ]
  },
  {
    title: "Goals",
    options: [
      { name: "Spend goal", key: "Budget" },
      { name: "CPA goal", key: "CPA Goal" },
      { name: "COE goal", key: "Apply Goal" },
    ]
  },
]

export const JOB_PERFORMANCE_METRIC_GROUPS = [
  {
    title: "Expansions",
    options: [
      { name: "No of expansions", key: "No Of Expansions" },
    ]
  },
  {
    title: "Clicks",
    options: [
      { name: "Clicks", key: "Clicks" },
      { name: "CPC", key: "CPC" },
      { name: "Latent clicks", key: "Latent Clicks" },
      { name: "Foreign clicks", key: "Foreign Clicks" },
      { name: "Bot clicks", key: "Bot Clicks" },
      { name: "Duplicate clicks", key: "Duplicate Clicks" },
    ]
  },
  {
    title: "Applies",
    options: [
      { name: "Applies", key: "Applies" },
      { name: "CPA", key: "CPA" },
      { name: "Target CPA", key: "Target CPA" },
      { name: "CPAS", key: "CPAS" },
      { name: "CTA", key: "CTA (%)" },
      { name: "Apply starts", key: "Apply Starts" },
      { name: "Average Apply Time (Minute)", key: "Average Apply Duration(mins)" },
      { name: "CTAS", key: "CTAS" },
    ]
  },
  {
    title: "Spend",
    options: [
      { name: "Spend", key: "Spend" },
      { name: "Media Spend", key: "Media Spend" },
    ]
  },
  {
    title: "Hires",
    options: [
      { name: "Hires", key: "Hires" },
      { name: "CPH", key: "CPH" },
      { name: "ATH", key: "ATH" },
      { name: "Avg. Time to Hire (Days)", key: "Average Time To Hire(days)" }
    ]
  }
]

export const JOB_SPONSORSHIP_METRIC_GROUPS = [
  {
    title: "Jobs",
    options: [
      { name: "Sponsored Jobs Count", key: "job_count_at_entity_level.sponsored_jobs_count" },
      { name: "Total Jobs Count", key: "job_count_at_entity_level.total_jobs_count" },
    ]
  },
]

export const EXPANSIONS_METRIC_GROUPS = [
  {
    title: "Clicks",
    options: [
      { name: "Clicks", key: "Clicks" },
      { name: "CPC", key: "CPC" },
      { name: "Latent clicks", key: "Latent Clicks" },
      { name: "Foreign clicks", key: "Foreign Clicks" },
      { name: "Bot clicks", key: "Bot Clicks" },
      { name: "Duplicate clicks", key: "Duplicate Clicks" },
    ]
  },
  {
    title: "Applies",
    options: [
      { name: "Applies", key: "Applies" },
      { name: "CPA", key: "CPA" },
      { name: "CTA", key: "CTA (%)" },
      { name: "Apply starts", key: "Apply Starts" },
      { name: "Average Apply Time (Minute)", key: "Average Apply Duration(mins)" },
    ]
  },
  {
    title: "Spend",
    options: [
      { name: "Spend", key: "Spend" },
      { name: "Media Spend", key: "Media Spend" },
    ]
  },
  {
    title: "Hires",
    options: [
      { name: "Hires", key: "Hires" },
      { name: "CPH", key: "CPH" },
      { name: "ATH", key: "ATH" },
      { name: "Avg. Time to Hire (Days)", key: "Average Time To Hire(days)" }
    ]
  }
]

export const EVENT_METRIC_GROUPS = [
  {
    title: "Spend",
    options: [
      { name: "Spend", key: "Spend" },
      { name: "Media Spend", key: "Media Spend" },
    ]
  },
]

export const TOTAL_STATS_METRIC_GROUPS = [
  {
    title: "Clicks",
    options: [
      { name: "Clicks", key: "Clicks" },
      { name: "Bot clicks", key: "Bot Clicks" },
    ]
  },
  {
    title: "Applies",
    options: [
      { name: "Applies", key: "Applies" },
      { name: "CTA", key: "CTA (%)" },
      { name: "Apply starts", key: "Apply Starts" },
    ]
  },
  {
    title: "Hires",
    options: [
      { name: "Hires", key: "Hires" },
      { name: "ATH", key: "ATH" },
    ]
  }
]

export const CAREER_SITE_METRIC_GROUPS = [
  {
    title: "Traffic",
    options: [
      { name: "Unique visitors", key: "Unique Visitors" },
      { name: "Total visitors", key: "Total Visitors" },
      { name: "New visitors", key: "New Visitors" },
      { name: "Returning visitors", key: "Returning Visitors" },
      { name: "Page views", key: "Page Views" }
    ],
  },
  {
    title: "Engagement",
    options: [
      { name: "Average session duration", type: "seconds", key: "Average Session Duration" },
      { name: "Sessions per user", key: "Sessions Per User" },
      { name: "Bounce rate", type: "percentage", key: "Bounce Rate" },
      { name: "Scroll depth", type: "percentage", key: "Scroll Depth" }
    ],
  },
  {
    title: "Conversion",
    options: [
      { name: "Visited jobs page", type: "percentage", key: "Visited Jobs Page" },
      { name: "Started application", type: "percentage", key: "Started Application" },
      { name: "Completed application", type: "percentage", key: "Completed Application" },
      { name: "Conversion rate", type: "percentage", key: "Conversion Rate" },
    ]
  }
]

export const CRM_METRIC_GROUPS = [
  {
    title: "Engagement",
    options: [
      { name: "Delivery Rate", type: "percentageFromFraction", key: "Delivery Rate" },
      { name: "Open Rate", type: "percentageFromFraction", key: "Open Rate" },
      { name: "Click Rate", type: "percentageFromFraction", key: "Click Rate" },
      { name: "Unsubscribe Rate", type: "percentageFromFraction", key: "Unsubscribe Rate" },
      { name: "Messages Sent", key: "Messages Sent" }
    ],
  },
  {
    title: "Conversion",
    options: [
      { name: "Apply Start", key: "Apply Start" },
      { name: "Apply Finish", key: "Apply Finish" },
      { name: "Shortlisted", key: "Shortlisted" },
      { name: "Call Screened", key: "Call Screened" },
      { name: "Interview", key: "Interview" },
      { name: "Hires", key: "Hires" }
    ]
  }
]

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
    options: [
      { name: "CTR", key: "CTR" },
    ],
  },
  {
    title: "Conversion",
    options: [
      { name: "Conversion rate", key: "Conversion Rate", type: "percentage" },
    ]
  },
  {
    title: "Cost",
    options: [
      { name: "Total spend", key: "Total Spend" },
      { name: "CPC", key: "CPC" },
      { name: "CPM", key: "CPM" },
      { name: "Cost per Conversion", key: "Cost Per Conversion" },
    ]
  }
]

export const CAMPAIGN_PERFORMANCE_COLUMN_DEFAULTS = {
  dimensions: [
    {
      title: "Client",
      options: [
        { name: "Client name", key: "Client" }
      ]
    },
    {
      title: "Campaign",
      options: [
        { name: "Campaign name", key: "Campaign" }
      ]
    },
    {
      title: "Job group",
      options: [
        { name: "Job group name", key: "Job group" },
      ]
    },
  ],
  metrics: [
    {
      title: "Clicks",
      options: [
        { name: "Clicks", key: "Clicks" },
        { name: "CPC", key: "CPC" }
      ],
    },
    {
      title: "Spend",
      options: [
        { name: "Spend", key: "Spend" },
      ]
    },
    {
      title: "Hires",
      options: [
        { name: "Hires", key: "Hires" },
        { name: "CPH", key: "CPH" },
      ]
    },
    {
      title: "Applies",
      options: [
        { name: "Applies", key: "Applies" },
        { name: "CPA", key: "CPA" },
        { name: "CTA", key: "CTA (%)" },
      ],
    },
  ]
}

export const JOB_PERFORMANCE_COLUMN_DEFAULTS = {
  dimensions: [
    {
      title: "Job",
      options: [
        { name: "Job title", key: "Job Title", mojoKey: "title" },
        { name: "Req ID", key: "Job Req Id", mojoKey: "refNumber" }
      ]
    },
  ],
  metrics: [
    {
      title: "Expansions",
      options: [
        { name: "No of expansions", key: "No Of Expansions" },
      ]
    },
    {
      title: "Clicks",
      options: [
        { name: "Clicks", key: "Clicks" },
        { name: "CPC", key: "CPC" },
      ]
    },
    {
      title: "Spend",
      options: [
        { name: "Spend", key: "Spend" },
      ]
    },
    {
      title: "Hires",
      options: [
        { name: "Hires", key: "Hires" },
        { name: "CPH", key: "CPH" },
      ]
    },
    {
      title: "Applies",
      options: [
        { name: "Applies", key: "Applies" },
        { name: "CPA", key: "CPA" },
        { name: "CTA", key: "CTA (%)" },
      ]
    },
  ]
}

export const JOB_SPONSORSHIP_COLUMN_DEFAULTS = {
  dimensions: [
    {
      title: "Event",
      options: [
        { name: "Event date", key: "Event Date" }
      ]
    },
  ],
  metrics: [
    {
      title: "Jobs",
      options: [
        { name: "Sponsored Jobs Count", key: "Sponsored Jobs Count" },
        { name: "Total Jobs Count", key: "Total Jobs Count" },
      ]
    },
  ]
}

export const EXPANSIONS_COLUMN_DEFAULTS = {
  dimensions: [
    {
      title: "Job",
      options: [
        { name: "Original Req ID", key: "Original Req ID", mojoKey: "refNumber" },
        { name: "Expanded Req ID", key: "Expanded Req ID" },
        { name: "Original job title", key: "Original job title", mojoKey: "title" },
        { name: "Expanded job title", key: "Expanded job title" },
      ]
    },
    {
      title: "Job location",
      options: [
        { name: "Original City", key: "Original City", mojoKey: "city" },
        { name: "Expanded Job City", key: "Expanded Job City" },
      ]
    }
  ],
  metrics: [
    {
      title: "Clicks",
      options: [
        { name: "Clicks", key: "Clicks" },
        { name: "CPC", key: "CPC" },
      ]
    },
    {
      title: "Spend",
      options: [
        { name: "Spend", key: "Spend" },
      ]
    },
    {
      title: "Hires",
      options: [
        { name: "Hires", key: "Hires" },
        { name: "CPH", key: "CPH" },
      ]
    },
    {
      title: "Applies",
      options: [
        { name: "Applies", key: "Applies" },
        { name: "CPA", key: "CPA" },
        { name: "CTA", key: "CTA (%)" },
      ]
    },
  ]
}

export const EVENT_COLUMN_DEFAULTS = {
  dimensions: [
    {
      title: "Job",
      options: [
        { name: "Job Req ID", key: "Job Req ID", mojoKey: "refNumber" },
        {
          name: "Expanded Req ID", key: "Expanded Req ID", mojoKey: "refNumber"
        },
        { name: "Job Title", key: "Job Title", mojoKey: "title" },
        { name: "Job City", key: "Job City", mojoKey: "city" },
      ],
    },
    {
      title: "Publisher",
      options: [
        { name: "Publisher Name", key: "Publisher", mojoKey: "title" },
      ],
    },
    {
      title: "Event",
      options: [
        { name: "Event Timestamp Time", key: "Event Timestamp Time", mojoKey: "title" },
        { name: "Event IP", key: "Event IP", mojoKey: "title" },
        { name: "Click ID", key: "Click ID", mojoKey: "title" },
        { name: "Device Type", key: "Device Type", mojoKey: "title" },
        { name: "Event Operating System", key: "Event Operating System", mojoKey: "refNumber" },
        { name: "Event Type", key: "Event Type", mojoKey: "refNumber" },
        { name: "Event Count", key: "Event Count", mojoKey: "title" },
      ],
    },
  ],
  metrics: [
    {
      title: "Spend",
      options: [
        { name: "Spend", key: "Spend" },
      ]
    }
  ],
};

export const TOTAL_STATS_COLUMN_DEFAULTS = {
  dimensions: [
    {
      title: "Job",
      options: [
        { name: "Job title", key: "Job title", mojoKey: "title" },
        { name: "Req ID", key: "Req ID", mojoKey: "refNumber" }
      ]
    },
  ],
  metrics: [
    {
      title: "Clicks",
      options: [
        { name: "Clicks", key: "Clicks" },
      ]
    },
    {
      title: "Hires",
      options: [
        { name: "Hires", key: "Hires" },
      ]
    },
    {
      title: "Applies",
      options: [
        { name: "Applies", key: "Applies" },
        { name: "CTA", key: "CTA (%)" },
      ]
    },
  ]
}

export const CAREER_SITE_COLUMN_DEFAULTS = {
  dimensions: [
    {
      title: "Channel",
      options: [
        { name: "Source", key: "Source" },
      ]
    }
  ],
  metrics: [
    {
      title: "Traffic",
      options: [
        { name: "Unique visitors", key: "Unique Visitors" },
        { name: "Total visitors", key: "Total Visitors" },
      ],
    },
    {
      title: "Engagement",
      options: [
        { name: "Bounce rate", type: "percentage", key: "Bounce Rate" },
        { name: "Average session duration", type: "seconds", key: "Average Session Duration" },
      ]
    },
    {
      title: "Conversion",
      options: [
        { name: "Started application", type: "percentage", key: "Started Application" },
        { name: "Completed application", type: "percentage", key: "Completed Application" },
      ],
    },
  ]
}

export const CRM_COLUMN_DEFAULTS = {
  dimensions: [
    {
      title: "Recruiter",
      options: [
        { name: "Recruiter name", key: "Recruiter name" }
      ]
    }
  ],
  metrics: [
    {
      title: "Engagement",
      options: [
        { name: "Delivery Rate", type: "percentageFromFraction", key: "Delivery Rate" },
        { name: "Open Rate", type: "percentageFromFraction", key: "Open Rate" }
      ],
    }
  ]
}

export const SOCIAL_ANALYTICS_COLUMN_DEFAULTS = {
  dimensions: [
    {
      title: "Campaign",
      options: [
        { name: "Campaign name", key: "Campaign Name", size: 280 },
      ]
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
      options: [
        { name: "CTR", key: "CTR" },
      ],
    },
    {
      title: "Conversion",
      options: [
        { name: "Conversion rate", key: "Conversion Rate", type: "percentage" },
      ]
    },
    {
      title: "Cost",
      options: [
        { name: "Total spend", key: "Total Spend" },
        { name: "CPC", key: "CPC" },
        { name: "Cost per Conversion", key: "Cost Per Conversion" },
      ]
    }
  ]
}

export const REPORTS_CONFIG_MAP = {
  [CAMPAIGN_REPORT_TITLE]: {
    DEFAULT_COLUMNS: CAMPAIGN_PERFORMANCE_COLUMN_DEFAULTS,
    BASE_ADVANCED_FILTERS: CAMPAIGN_PERFORMANCE_ADVANCED_FILTERS,
    DIMENSIONS: CAMPAIGN_PERFORMANCE_DIMENSION_GROUPS,
    METRICS: CAMPAIGN_PERFORMANCE_METRIC_GROUPS,
    ADDITIONAL_FIELDS_IN_API: ["Currency"],
    ADDITIONAL_ADVANCED_FILTERS: false,
    CURRENCY_KEY: "Currency"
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
    CURRENCY_KEY: "Currency"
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
    CURRENCY_KEY: "Currency"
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
    CURRENCY_KEY: "Currency"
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
    CURRENCY_KEY: "Currency"
  },
  [CAREER_SITE_REPORT_TITLE]: {
    DEFAULT_COLUMNS: CAREER_SITE_COLUMN_DEFAULTS,
    DIMENSIONS: CAREER_SITE_DIMENSION_GROUPS,
    METRICS: CAREER_SITE_METRIC_GROUPS,
    ADDITIONAL_FIELDS_IN_DOWNLOAD: ["Currency"],
    ADDITIONAL_FIELDS_IN_API: ["Currency"],
    CURRENCY_KEY: "Currency"
  },
  [CRM_REPORT_TITLE]: {
    DEFAULT_COLUMNS: CRM_COLUMN_DEFAULTS,
    DIMENSIONS: CRM_DIMENSION_GROUPS,
    METRICS: CRM_METRIC_GROUPS,
    ADDITIONAL_FIELDS_IN_API: ["Currency"],
    CURRENCY_KEY: "Currency"
  },
  [SOCIAL_ANALYTICS_REPORT_TITLE]: {
    DEFAULT_COLUMNS: SOCIAL_ANALYTICS_COLUMN_DEFAULTS,
    DIMENSIONS: SOCIAL_ANALYTICS_DIMENSION_GROUPS,
    METRICS: SOCIAL_ANALYTICS_METRIC_GROUPS,
    ADDITIONAL_FIELDS_IN_API: ["Currency"],
    CURRENCY_KEY: "Currency"
  },
}

export const TABS_IN_DISPLAY_MAX_LIMIT = 6;
export const TABS_IN_DISPLAY_MIN_LIMIT = 1;
export const REPORTS_GROUPS = ["Programmatic", "Career Site", "CRM", "Social Analytics"]
