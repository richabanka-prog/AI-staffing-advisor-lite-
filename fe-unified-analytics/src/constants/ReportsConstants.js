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
  CRM_REPORT_ROUTE
} from './AppRoutes';

export const CAMPAIGN_REPORT_TITLE = 'Campaign Performance'
export const JOB_PERFORMANCE_REPORT_TITLE = 'Job Performance'
export const JOB_SPONSORSHIP_REPORT_TITLE = 'Job Sponsorship'
export const EXPANSIONS_REPORT_TITLE = 'Expansions'
export const EVENT_REPORT_TITLE = 'Event'
export const TOTAL_STATS_REPORT_TITLE = "Non-Joveo Stats"
export const CAREER_SITE_REPORT_TITLE = "Career Site Overview"
export const CRM_REPORT_TITLE = "CRM Overview"

const JOB_PERFORMANCE_REPORT_DISABLED_TEXT = "Select the instance and client to enable the job performance report"
const EVENT_REPORT_DISABLED_TEXT = "Select the instance and client to enable the event report"
const EXPANSIONS_REPORT_DISABLED_TEXT = "Select the instance and client to enable the expansions report"
const TOTAL_STATS_REPORT_DISABLED_TEXT = "Select the instance and client to enable the non-joveo stats report"

export const DEVICE_TYPES = ["Mobile", "Desktop", "Unknown"]

export const DATE_SORT_TYPES = {
  DAY: "day",
  WEEK: "week",
  MONTH: "month"
}

export const REPORTS_TABS = [
  { title: CAMPAIGN_REPORT_TITLE, redirect: CAMPAIGN_PERFORMANCE_REPORT_ROUTE_IDENTIFIER, route: `/reports/${CAMPAIGN_PERFORMANCE_REPORT_ROUTE}`, group: "Programmatic", productKey: "PROGRAMMATIC" },
  { title: JOB_PERFORMANCE_REPORT_TITLE, redirect: JOB_PERFORMANCE_REPORT_ROUTE_IDENTIFIER, route: `/reports/${JOB_PERFORMANCE_REPORT_ROUTE}`, disabledText: JOB_PERFORMANCE_REPORT_DISABLED_TEXT, group: "Programmatic", productKey: "PROGRAMMATIC" },
  { title: JOB_SPONSORSHIP_REPORT_TITLE, redirect: JOB_SPONSORSHIP_REPORT_ROUTE_IDENTIFIER, route: `/reports/${JOB_SPONSORSHIP_REPORT_ROUTE}`, group: "Programmatic", productKey: "PROGRAMMATIC" },
  { title: EXPANSIONS_REPORT_TITLE, redirect: EXPANSIONS_REPORT_ROUTE_IDENTIFIER, route: `/reports/${EXPANSIONS_REPORT_ROUTE}`, disabledText: EXPANSIONS_REPORT_DISABLED_TEXT, group: "Programmatic", productKey: "PROGRAMMATIC" },
  { title: EVENT_REPORT_TITLE, redirect: EVENT_REPORT_ROUTE_IDENTIFIER, route: `/reports/${EVENT_REPORT_ROUTE}`, disabledText: EVENT_REPORT_DISABLED_TEXT, group: "Programmatic", productKey: "PROGRAMMATIC" },
  { title: TOTAL_STATS_REPORT_TITLE, redirect: TOTAL_STATS_REPORT_ROUTE_IDENTIFIER, route: `/reports/${TOTAL_STATS_REPORT_ROUTE}`, disabledText: TOTAL_STATS_REPORT_DISABLED_TEXT, group: "Programmatic", productKey: "PROGRAMMATIC" },
  { title: CAREER_SITE_REPORT_TITLE, redirect: CAREER_SITE_REPORT_ROUTE_IDENTIFIER, route: `/reports/${CAREER_SITE_REPORT_ROUTE}`, group: "Career Site", productKey: "CS" },
  { title: CRM_REPORT_TITLE, redirect: CRM_REPORT_ROUTE_IDENTIFIER, route: `/reports/${CRM_REPORT_ROUTE}`, group: "CRM", productKey: "CRM" }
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
      { name: "Job title", key: "job_performance.job_title", mojoKey: "title" },
      { name: "Req ID", key: "job_performance.job_ref_number", mojoKey: "refNumber" },
      { name: "Job company", key: "job_performance.job_company", mojoKey: "company" },
    ]
  },
  {
    title: "Job location(Client/Joveo)",
    options: [
      { name: "Zip", key: "job_performance.job_zip", mojoKey: "zip" },
      { name: "Job City", key: "job_performance.job_city", mojoKey: "city" },
      { name: "Joveo City", key: "job_performance.joveo_city", mojoKey: "city" },
      { name: "Job State", key: "job_performance.job_state", mojoKey: "state" },
      { name: "Joveo State", key: "job_performance.joveo_state", mojoKey: "state" },
      { name: "Job Country", key: "job_performance.job_country", mojoKey: "country" },
      { name: "Joveo Country", key: "job_performance.joveo_country", mojoKey: "country" },
    ]
  },
  {
    title: "Job category",
    options: [
      { name: "Category", key: "job_performance.job_category", mojoKey: "category" },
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
      { name: "Original Req ID", key: "inbound_jobs.job_ref_number", mojoKey: "refNumber" },
      { name: "Expanded Req ID", key: "expansion_report.job_ref_number" },
      { name: "Original job title", key: "inbound_jobs.job_title", mojoKey: "title" },
      { name: "Expanded job title", key: "expansion_report.job_title" },
      { name: "Job company", key: "expansion_report.job_company", mojoKey: "company" },
    ]
  },
  {
    title: "Job location",
    options: [
      { name: "Original Zip", key: "inbound_jobs.job_zip", mojoKey: "zip" },
      { name: "Expanded Zip", key: "expansion_report.job_zip" },
      { name: "Original City", key: "inbound_jobs.job_city", mojoKey: "city" },
      { name: "Expanded Job City", key: "expansion_report.job_city" },
      { name: "Expanded Joveo City", key: "expansion_report.joveo_city" },
      { name: "Original State", key: "inbound_jobs.job_state", mojoKey: "state" },
      { name: "Expanded Job State", key: "expansion_report.job_state" },
      { name: "Expanded Joveo State", key: "expansion_report.joveo_state" },
      { name: "Original Country", key: "inbound_jobs.job_country", mojoKey: "country" },
      { name: "Expanded Job Country", key: "expansion_report.job_country" },
      { name: "Expanded Joveo Country", key: "expansion_report.joveo_country" },
    ]
  },
  {
    title: "Job category",
    options: [
      { name: "Category", key: "inbound_jobs.job_category", mojoKey: "category" },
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
      { name: "Job Req ID", key: "ip_report.original_job_ref_number", mojoKey: "refNumber", },
      { name: "Expanded Req ID", key: "ip_report.expanded_job_ref_number", mojoKey: "refNumber", },
      { name: "Job Title", key: "ip_report.job_title", mojoKey: "title", },
      { name: "Job company", key: "ip_report.job_company", mojoKey: "company" },
      { name: "Job City", key: "ip_report.job_city", mojoKey: "city", },
      { name: "Joveo City", key: "ip_report.joveo_city", mojoKey: "city", },
      { name: "Job Country", key: "ip_report.job_country", mojoKey: "country", },
      { name: "Joveo Country", key: "ip_report.joveo_country", mojoKey: "country", },
      { name: "Job State", key: "ip_report.job_state", mojoKey: "state", },
      { name: "Joveo State", key: "ip_report.joveo_state", mojoKey: "state", },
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
      { name: "Conversion Click ID", key: "ip_report.conversion_click_id", mojoKey: "refNumber", },
    ],
  },
  {
    title: "Event",
    options: [
      { name: "Event City", key: "ip_report.event_city", mojoKey: "city", },
      { name: "Event Timestamp Time", key: "ip_report.event_timestamp_time", mojoKey: "title", },
      { name: "Event IP", key: "ip_report.event_ip", mojoKey: "title", },
      { name: "Click ID", key: "ip_report.click_id", mojoKey: "title", },
      { name: "Device Type", key: "ip_report.device_type", mojoKey: "title", },
      { name: "Event Operating System", key: "ip_report.event_operating_system", mojoKey: "refNumber", },
      { name: "Event Type", key: "ip_report.event_type", mojoKey: "refNumber", },
      { name: "Event Count", key: "ip_report.event_count", mojoKey: "title", },
    ],
  },
];

export const TOTAL_STATS_DIMENSION_GROUPS = [
  {
    title: "Job",
    options: [
      { name: "Job title", key: "total_stats_report.job_title", mojoKey: "title" },
      { name: "Req ID", key: "total_stats_report.job_ref_number", mojoKey: "refNumber" },
      { name: "Job company", key: "total_stats_report.job_company", mojoKey: "company" },
    ]
  },
  {
    title: "Job location(Client/Joveo)",
    options: [
      { name: "Job Zip", key: "total_stats_report.job_zip", mojoKey: "zip" },
      { name: "Job City", key: "total_stats_report.job_city", mojoKey: "city" },
      { name: "Job State", key: "total_stats_report.job_state", mojoKey: "state" },
      { name: "Job Country", key: "total_stats_report.job_country", mojoKey: "country" },
    ]
  },
  {
    title: "Job category",
    options: [
      { name: "Category", key: "total_stats_report.job_category", mojoKey: "category" },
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
      { name: "Day", key: "career_site_reports.event_date" },
      { name: "Month", key: "career_site_reports.event_month" },
      { name: "Week", key: "career_site_reports.event_week" },
    ]
  },
  {
    title: "Geography",
    options: [
      { name: "Country", key: "career_site_reports.event_country" },
      { name: "State", key: "career_site_reports.event_state" },
      { name: "City", key: "career_site_reports.event_city" },
    ]
  },
  {
    title: "Channel",
    options: [
      { name: "Source", key: "career_site_reports.event_source" },
      { name: "DSP", key: "career_site_reports.custom_param1" },
      { name: "Referrer", key: "career_site_reports.referral_url" }
    ]
  },
  {
    title: "UTM parameters",
    options: [
      { name: "UTM Medium", key: "career_site_reports.utm_medium" },
      { name: "UTM Campaign", key: "career_site_reports.utm_campaign" },
      { name: "UTM Source", key: "career_site_reports.utm_source" },
      { name: "UTM Source Type", key: "career_site_reports.utm_source_type" },
      { name: "UTM Audience", key: "career_site_reports.utm_audience" },
      { name: "UTM Content", key: "career_site_reports.utm_content" },
      { name: "UTM Job ID", key: "career_site_reports.utm_job_id" },
      { name: "UTM Page", key: "career_site_reports.utm_page" },
      { name: "UTM Term", key: "career_site_reports.utm_term" }
    ]
  },
  {
    title: "Content",
    options: [
      { name: "Page name", key: "career_site_reports.page_name" },
      { name: "Website ID", key: "career_site_reports.website_id" },
      { name: "Page URL", type: "url", key: "career_site_reports.page_url" }
    ]
  },
  {
    title: "Campaign",
    options: [
      { name: "Campaign name", key: "campaign_info.campaign_name" },
      { name: "Campaign ID", key: "total_stats_report.campaign_id" }
    ]
  },
  {
    title: "Device info",
    options: [
      { name: "Device type", key: "career_site_reports.device_type" },
      { name: "Browser type", key: "career_site_reports.browser_type" },
      { name: "Operating System", key: "career_site_reports.operating_system" }
    ]
  }
]

export const CRM_DIMENSION_GROUPS = [
  {
    title: "Time",
    options: [
      { name: "Day", key: "crm_reports.event_date" },
      { name: "Month", key: "crm_reports.event_month" },
      { name: "Week", key: "crm_reports.event_week" },
    ]
  },
  {
    title: "Candidate",
    options: [
      { name: "Source", key: "crm_reports.source" },
      { name: "Country", key: "crm_reports.country" },
      { name: "State", key: "crm_reports.state" }
    ]
  },
  {
    title: "Campaign",
    options: [
      { name: "Campaign type", key: "crm_reports.delivery_channel" },
      { name: "Campaign name", key: "crm_reports.campaign_name" },
      { name: "Campaign activated", key: "crm_reports.campaign_status" }
    ]
  },
  {
    title: "Recruiter",
    options: [
      { name: "Recruiter name", key: "crm_reports.recruiter_info" }
    ]
  }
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
      { name: "No of expansions", key: "job_performance.no_of_expansions" },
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
      { name: "Applies", key: "expansion_report.applies" },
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
  // default : visitors_reports , page_key : page_wise_reports , dsp_key : dsp_wise_reports
  {
    title: "Traffic",
    options: [
      { name: "Unique visitors", key: "visitors_reports.unique_visitors", pageKey: "page_wise_reports.unique_visitors", dspKey: "dsp_wise_reports.unique_visitors" },
      { name: "Total visitors", key: "visitors_reports.total_visitors", pageKey: "page_wise_reports.total_visitors", dspKey: "dsp_wise_reports.total_visitors" },
      { name: "New visitors", key: "visitors_reports.new_visitors", pageKey: "page_wise_reports.new_visitors", dspKey: "dsp_wise_reports.new_visitors" },
      { name: "Returning visitors", key: "visitors_reports.returning_visitors", pageKey: "page_wise_reports.returning_visitors", dspKey: "dsp_wise_reports.returning_visitors" },
      { name: "Page views", key: "career_site_reports.page_views", pageKey: "career_site_reports.page_views", dspKey: "career_site_reports.page_views" }
    ],
  },
  {
    title: "Engagement",
    options: [
      { name: "Average session duration", type: "seconds", key: "career_site_reports.average_session_duration", pageKey: "career_site_reports.average_session_duration", dspKey: "career_site_reports.average_session_duration" },
      { name: "Sessions per user", key: "career_site_reports.session_per_user", pageKey: "career_site_reports.session_per_user", dspKey: "career_site_reports.session_per_user" },
      { name: "Bounce rate", type: "percentage", key: "career_site_reports.bounce_rate", pageKey: "page_wise_reports.bounce_rate", dspKey: "dsp_wise_reports.bounce_rate" },
      { name: "Scroll depth", type: "percentage", key: "career_site_reports.avg_scroll_depth", pageKey: "career_site_reports.avg_scroll_depth", dspKey: "career_site_reports.avg_scroll_depth" }
    ],
  },
  {
    title: "Conversion",
    options: [
      { name: "Visited jobs page", type: "percentage", key: "visitors_reports.visited_job_page", pageKey: "page_wise_reports.visited_job_page", dspKey: "dsp_wise_reports.visited_job_page" },
      { name: "Started application", type: "percentage", key: "visitors_reports.started_application", pageKey: "page_wise_reports.started_application", dspKey: "dsp_wise_reports.started_application" },
      { name: "Completed application", type: "percentage", key: "visitors_reports.completed_application", pageKey: "page_wise_reports.completed_application", dspKey: "dsp_wise_reports.completed_application" },
      { name: "Conversion rate", type: "percentage", key: "visitors_reports.conversion_rate", pageKey: "page_wise_reports.conversion_rate", dspKey: "dsp_wise_reports.conversion_rate" },
    ]
  }
]

export const CRM_METRIC_GROUPS = [
  {
    title: "Engagement",
    options: [
      { name: "Delivery Rate", type: "percentageFromFraction", key: "crm_reports.delivery_rate" },
      { name: "Open Rate", type: "percentageFromFraction", key: "crm_reports.open_rate" },
      { name: "Click Rate", type: "percentageFromFraction", key: "crm_reports.click_rate" },
      { name: "Unsubscribe Rate", type: "percentageFromFraction", key: "crm_reports.unsubscribe_rate" },
      { name: "Messages Sent", key: "crm_reports.total_sends_by_sms" }
    ],
  },
  {
    title: "Conversion",
    options: [
      { name: "Apply Start", key: "crm_reports.apply_start" },
      { name: "Apply Finish", key: "crm_reports.apply_finish" },
      { name: "Shortlisted", key: "crm_reports.shortlisted" },
      { name: "Call Screened", key: "crm_reports.call_screened" },
      { name: "Interview", key: "crm_reports.interview" },
      { name: "Hires", key: "crm_reports.total_applicants" }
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
        { name: "Job title", key: "job_performance.job_title", mojoKey: "title" },
        { name: "Req ID", key: "job_performance.job_ref_number", mojoKey: "refNumber" }
      ]
    },
  ],
  metrics: [
    {
      title: "Expansions",
      options: [
        { name: "No of expansions", key: "job_performance.no_of_expansions" },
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
        { name: "Original Req ID", key: "inbound_jobs.job_ref_number", mojoKey: "refNumber" },
        { name: "Expanded Req ID", key: "expansion_report.job_ref_number" },
        { name: "Original job title", key: "inbound_jobs.job_title", mojoKey: "title" },
        { name: "Expanded job title", key: "expansion_report.job_title" },
      ]
    },
    {
      title: "Job location",
      options: [
        { name: "Original City", key: "inbound_jobs.job_city", mojoKey: "city" },
        { name: "Expanded Job City", key: "expansion_report.job_city" },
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
        { name: "Job title", key: "total_stats_report.job_title", mojoKey: "title" },
        { name: "Req ID", key: "total_stats_report.job_ref_number", mojoKey: "refNumber" }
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
        { name: "Source", key: "career_site_reports.event_source" },
      ]
    }
  ],
  metrics: [
    {
      title: "Traffic",
      options: [
        { name: "Unique visitors", key: "visitors_reports.unique_visitors", pageKey: "page_wise_reports.unique_visitors", dspKey: "dsp_wise_reports.unique_visitors" },
        { name: "Total visitors", key: "visitors_reports.total_visitors", pageKey: "page_wise_reports.total_visitors", dspKey: "dsp_wise_reports.total_visitors" },
      ],
    },
    {
      title: "Engagement",
      options: [
        { name: "Bounce rate", type: "percentage", key: "career_site_reports.bounce_rate", pageKey: "page_wise_reports.bounce_rate", dspKey: "dsp_wise_reports.bounce_rate" },
        { name: "Average session duration", type: "seconds", key: "career_site_reports.average_session_duration", pageKey: "career_site_reports.average_session_duration", dspKey: "career_site_reports.average_session_duration" },
      ]
    },
    {
      title: "Conversion",
      options: [
        { name: "Started application", type: "percentage", key: "visitors_reports.started_application", pageKey: "page_wise_reports.started_application", dspKey: "dsp_wise_reports.started_application" },
        { name: "Completed application", type: "percentage", key: "visitors_reports.completed_application", pageKey: "page_wise_reports.completed_application", dspKey: "dsp_wise_reports.completed_application" }
      ],
    },
  ]
}

export const CRM_COLUMN_DEFAULTS = {
  dimensions: [
    {
      title: "Recruiter",
      options: [
        { name: "Recruiter name", key: "crm_reports.recruiter_info" }
      ]
    }
  ],
  metrics: [
    {
      title: "Engagement",
      options: [
        { name: "Delivery Rate", type: "percentageFromFraction", key: "crm_reports.delivery_rate" },
        { name: "Open Rate", type: "percentageFromFraction", key: "crm_reports.open_rate" }
      ],
    }
  ]
}

export const REPORTS_CONFIG_MAP = {
  [CAMPAIGN_REPORT_TITLE]: {
    DEFAULT_COLUMNS: CAMPAIGN_PERFORMANCE_COLUMN_DEFAULTS,
    BASE_ADVANCED_FILTERS: CAMPAIGN_PERFORMANCE_ADVANCED_FILTERS,
    DIMENSIONS: CAMPAIGN_PERFORMANCE_DIMENSION_GROUPS,
    METRICS: CAMPAIGN_PERFORMANCE_METRIC_GROUPS,
    ADDITIONAL_FIELDS_IN_DOWNLOAD: ["Currency"],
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
    ADDITIONAL_FIELDS_IN_DOWNLOAD: ["Currency"],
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
    ADDITIONAL_FIELDS_IN_DOWNLOAD: [],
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
    ADDITIONAL_FIELDS_IN_DOWNLOAD: ["Currency"],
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
    ADDITIONAL_FIELDS_IN_DOWNLOAD: ["Currency"],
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
    ADDITIONAL_FIELDS_IN_DOWNLOAD: ["Currency"],
    ADDITIONAL_FIELDS_IN_API: ["Currency"],
    ADDITIONAL_ADVANCED_FILTERS: true,
    JOB_ADDITIONAL_NODE_INDEX: 3,
    UTM_TAGS_LOCATION: 4,
    CURRENCY_KEY: "Currency"
  },
  [CAREER_SITE_REPORT_TITLE]: {
    VIEW: CAREER_SITE_VIEW,
    GLOBAL_FILTERS: CAREER_SITE_GLOBAL_FILTERS,
    DEFAULT_COLUMNS: CAREER_SITE_COLUMN_DEFAULTS,
    // BASE_ADVANCED_FILTERS: TOTAL_STATS_ADVANCED_FILTERS,
    DIMENSIONS: CAREER_SITE_DIMENSION_GROUPS,
    METRICS: CAREER_SITE_METRIC_GROUPS,
    // PREFIX: `${CAREER_SITE_VIEW}.cif`,
    // JOB_NODES_LOCATION: 3,
    ADDITIONAL_FIELDS_IN_DOWNLOAD: [`${CAREER_SITE_VIEW}.currency`],
    ADDITIONAL_FIELDS_IN_API: [`${CAREER_SITE_VIEW}.currency`],
    // ADDITIONAL_ADVANCED_FILTERS: true,
    // SORTS: [`${CAREER_SITE_VIEW}.clicks desc`, `${CAREER_SITE_VIEW}.spend_converted desc`],
    // JOB_ADDITIONAL_NODE_INDEX: 3,
    // UTM_TAGS_LOCATION: 4,
    CURRENCY_KEY: `${CAREER_SITE_VIEW}.currency`
  },
  [CRM_REPORT_TITLE]: {
    VIEW: CRM_VIEW,
    GLOBAL_FILTERS: CRM_GLOBAL_FILTERS,
    DEFAULT_COLUMNS: CRM_COLUMN_DEFAULTS,
    DIMENSIONS: CRM_DIMENSION_GROUPS,
    METRICS: CRM_METRIC_GROUPS,
    ADDITIONAL_FIELDS_IN_DOWNLOAD: [`${CRM_VIEW}.currency`],
    ADDITIONAL_FIELDS_IN_API: [`${CRM_VIEW}.currency`],
    CURRENCY_KEY: `${CRM_VIEW}.currency`
  },
}


export const TABS_IN_DISPLAY_MAX_LIMIT = 8;
export const TABS_IN_DISPLAY_MIN_LIMIT = 1;
export const REPORTS_GROUPS = ["Programmatic", "Career Site", "CRM"]