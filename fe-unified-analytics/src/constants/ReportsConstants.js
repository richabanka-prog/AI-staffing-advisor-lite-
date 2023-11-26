import { UNIFIED_ANALYTICS_ORIGIN } from "./AppConstants"
import {
  JOB_PERFORMANCE_REPORT_ROUTE,
  JOB_PERFORMANCE_REPORT_ROUTE_IDENTIFIER,
  PERFORMANCE_REPORT_ROUTE,
  CAMPAIGN_PERFORMANCE_REPORT_ROUTE_IDENTIFIER,
  JOB_SPONSORSHIP_REPORT_ROUTE,
  JOB_SPONSORSHIP_REPORT_ROUTE_IDENTIFIER,
  EXPANSIONS_REPORT_ROUTE_IDENTIFIER,
  EXPANSIONS_REPORT_ROUTE,
  EVENT_REPORT_ROUTE,
  EVENT_REPORT_ROUTE_IDENTIFIER
} from './AppRoutes';

export const CAMPAIGN_PERFORMANCE_VIEW = "entity_performance"
export const JOB_PERFORMANCE_VIEW = "job_performance"
export const JOB_SPONSORSHIP_VIEW = "job_count_at_entity_level"
export const EXPANSIONS_VIEW = "expansion_report"
export const EVENT_VIEW = "ip_report"

export const CAMPAIGN_REPORT_TITLE = 'Campaign Performance'
export const JOB_PERFORMANCE_REPORT_TITLE = 'Job Performance'
export const JOB_SPONSORSHIP_REPORT_TITLE = 'Job Sponsorship'
export const EXPANSIONS_REPORT_TITLE = 'Expansions'
export const EVENT_REPORT_TITLE = 'Event'

const JOB_PERFORMANCE_REPORT_DISABLED_TEXT = "Select the instance and client to enable the job performance report"
const EVENT_REPORT_DISABLED_TEXT = "Select the instance and client to enable the event report"
const EXPANSIONS_REPORT_DISABLED_TEXT = "Select the instance and client to enable the expansions report"

export const UNIFIED_ANALYTICS_REPORT_MODEL = {
  [UNIFIED_ANALYTICS_ORIGIN.STAGING]: "ui_client_dashboard_stage",
  [UNIFIED_ANALYTICS_ORIGIN.PRE_PROD]: "ui_client_dashboard_pre_prod",
  [UNIFIED_ANALYTICS_ORIGIN.PROD]: "ui_client_dashboard_prod",
}

export const CAMPAIGN_PERFORMANCE_GLOBAL_FILTERS = {
  AGENCY_ID: `${CAMPAIGN_PERFORMANCE_VIEW}.agency_id`,
  CLIENT_ID: `${CAMPAIGN_PERFORMANCE_VIEW}.client_id`,
  CAMPAIGN_ID: `${CAMPAIGN_PERFORMANCE_VIEW}.campaign_id`,
  JOB_GROUP_ID: `${CAMPAIGN_PERFORMANCE_VIEW}.job_group_id`,
  CURRENCY_RATE: `${CAMPAIGN_PERFORMANCE_VIEW}.currency_rate`,
  DATE: `${CAMPAIGN_PERFORMANCE_VIEW}.event_published_date`
}

export const JOB_PERFORMANCE_GLOBAL_FILTERS = {
  AGENCY_ID: `${JOB_PERFORMANCE_VIEW}.agency_id`,
  CLIENT_ID: `${JOB_PERFORMANCE_VIEW}.client_id`,
  CAMPAIGN_ID: `${JOB_PERFORMANCE_VIEW}.campaign_id`,
  JOB_GROUP_ID: `${JOB_PERFORMANCE_VIEW}.job_group_id`,
  CURRENCY_RATE: `${JOB_PERFORMANCE_VIEW}.currency_rate`,
  DATE: `${JOB_PERFORMANCE_VIEW}.event_published_date`
}

export const JOB_SPONSORSHIP_GLOBAL_FILTERS = {
  AGENCY_ID: `${JOB_SPONSORSHIP_VIEW}.agency_id`,
  CLIENT_ID: `${JOB_SPONSORSHIP_VIEW}.client_id`,
  CAMPAIGN_ID: `${JOB_SPONSORSHIP_VIEW}.campaign_id`,
  JOB_GROUP_ID: `${JOB_SPONSORSHIP_VIEW}.job_group_id`,
  CURRENCY_RATE: `${JOB_SPONSORSHIP_VIEW}.currency_rate`,
  DATE: `${JOB_SPONSORSHIP_VIEW}.date_filter`
}

export const EVENT_GLOBAL_FILTERS = {
  AGENCY_ID: `${EVENT_VIEW}.agency_id`,
  CLIENT_ID: `${EVENT_VIEW}.client_id`,
  CAMPAIGN_ID: `${EVENT_VIEW}.campaign_id`,
  JOB_GROUP_ID: `${EVENT_VIEW}.job_group_id`,
  CURRENCY_RATE: `${EVENT_VIEW}.currency_rate`,
  DATE: `${EVENT_VIEW}.event_publisher_date`
}

export const EXPANSIONS_GLOBAL_FILTERS = {
  AGENCY_ID: `${EXPANSIONS_VIEW}.agency_id`,
  CLIENT_ID: `${EXPANSIONS_VIEW}.client_id`,
  CAMPAIGN_ID: `${EXPANSIONS_VIEW}.campaign_id`,
  JOB_GROUP_ID: `${EXPANSIONS_VIEW}.job_group_id`,
  CURRENCY_RATE: `${EXPANSIONS_VIEW}.currency_rate`,
  DATE: `${EXPANSIONS_VIEW}.event_publisher_date`
}

export const REPORT_TITLE = {
  CAMPAIGN: CAMPAIGN_REPORT_TITLE,
  JOB_PERFORMANCE: JOB_PERFORMANCE_REPORT_TITLE,
  JOB_SPONSORSHIP: JOB_SPONSORSHIP_REPORT_TITLE,
  EXPANSIONS: EXPANSIONS_REPORT_TITLE,
  EVENT: EVENT_REPORT_TITLE
}

export const REPORTS_TABS = [
  { title: REPORT_TITLE.CAMPAIGN, redirect: CAMPAIGN_PERFORMANCE_REPORT_ROUTE_IDENTIFIER, route: PERFORMANCE_REPORT_ROUTE },
  { title: REPORT_TITLE.JOB_PERFORMANCE, redirect: JOB_PERFORMANCE_REPORT_ROUTE_IDENTIFIER, route: JOB_PERFORMANCE_REPORT_ROUTE, disabledText: JOB_PERFORMANCE_REPORT_DISABLED_TEXT },
  { title: REPORT_TITLE.JOB_SPONSORSHIP, redirect: JOB_SPONSORSHIP_REPORT_ROUTE_IDENTIFIER, route: JOB_SPONSORSHIP_REPORT_ROUTE },
  { title: REPORT_TITLE.EXPANSIONS, redirect: EXPANSIONS_REPORT_ROUTE_IDENTIFIER, route: EXPANSIONS_REPORT_ROUTE, disabledText: EXPANSIONS_REPORT_DISABLED_TEXT },
  { title: REPORT_TITLE.EVENT, redirect: EVENT_REPORT_ROUTE_IDENTIFIER, route: EVENT_REPORT_ROUTE, disabledText: EVENT_REPORT_DISABLED_TEXT },
]

export const CAMPAIGN_PERFORMANCE_ADVANCED_FILTERS = [
  { name: "Campaign name", field: "campaign_info.campaign_name" },
  { name: "Job group name", field: "jg_info.job_group_name" },
  { name: "Publisher name", field: `${CAMPAIGN_PERFORMANCE_VIEW}.publisher_name` },
  { name: "Publisher type", field: `${CAMPAIGN_PERFORMANCE_VIEW}.publisher_bid_type` },
]

export const JOB_PERFORMANCE_ADVANCED_FILTERS = [
  { name: "Campaign name", field: "campaign_info.campaign_name" },
  { name: "Job group name", field: "jg_info.job_group_name" },
  { name: "Publisher name", field: `${JOB_PERFORMANCE_VIEW}.publisher_name` },
  { name: "Publisher type", field: `${JOB_PERFORMANCE_VIEW}.publisher_bid_type` },
  { name: "Expansions", field: `${JOB_PERFORMANCE_VIEW}.is_job_expanded` },
]

export const JOB_SPONSORSHIP_ADVANCED_FILTERS = [
  { name: "Campaign name", field: "campaign_info.campaign_name" },
  { name: "Job group name", field: "jg_info.job_group_name" },
]

export const EXPANSIONS_ADVANCED_FILTERS = [
  { name: "Campaign name", field: "campaign_info.campaign_name" },
  { name: "Job group name", field: "jg_info.job_group_name" },
  { name: "Publisher name", field: `${EXPANSIONS_VIEW}.publisher_name` },
  { name: "Publisher type", field: `${EXPANSIONS_VIEW}.publisher_bid_type` },
]

export const EVENT_ADVANCED_FILTERS = [
  { name: "Campaign name", field: "campaign_info.campaign_name" },
  { name: "Job group name", field: "jg_info.job_group_name" },
  { name: "Publisher name", field: `${EVENT_VIEW}.publisher_name` },
  { name: "Publisher type", field: `${EVENT_VIEW}.publisher_bid_type` },
];

export const CAMPAIGN_PERFORMANCE_DIMENSION_GROUPS = [
  {
    title: "Client",
    options: [
      { name: "Client name", key: "client_info.client_name" },
      { name: "Client ID", key: "entity_performance.client_id" }
    ]
  },
  {
    title: "Campaign",
    options: [
      { name: "Campaign name", key: "campaign_info.campaign_name" },
      { name: "Campaign ID", key: "entity_performance.campaign_id" }
    ]
  },
  {
    title: "Job group",
    options: [
      { name: "Job group name", key: "jg_info.job_group_name" },
      { name: "Job group ID", key: "entity_performance.job_group_id" }
    ]
  },
  {
    title: "Publisher",
    options: [
      { name: "Publisher name", key: "entity_performance.publisher_name" },
    ]
  },
  {
    title: "Date",
    options: [
      { name: "Day wise", key: "entity_performance.formated_date" },
      { name: "Week wise", key: "entity_performance.week" },
      { name: "Month wise", key: "entity_performance.month" }
    ]
  }
]

export const JOB_PERFORMANCE_DIMENSION_GROUPS = [
  {
    title: "Job",
    options: [
      { name: "Job title", key: "job_performance.job_title", mojoKey: "title" },
      { name: "Req ID", key: "job_performance.job_ref_number", mojoKey: "refNumber" }
    ]
  },
  {
    title: "Job location(Client/Joveo)",
    options: [
      { name: "Zip", key: "job_performance.job_zip", mojoKey: "zip" },
      { name: "City", key: "job_performance.job_city", mojoKey: "city" },
      { name: "State", key: "job_performance.job_state", mojoKey: "state" },
      { name: "Country", key: "job_performance.job_country", mojoKey: "country" },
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
      { name: "Client name", key: "client_info.client_name" },
      { name: "Client ID", key: "job_performance.client_id" }
    ]
  },
  {
    title: "Campaign",
    options: [
      { name: "Campaign name", key: "campaign_info.campaign_name" },
      { name: "Campaign ID", key: "job_performance.campaign_id" }
    ]
  },
  {
    title: "Job group",
    options: [
      { name: "Job group name", key: "jg_info.job_group_name" },
      { name: "Job group ID", key: "job_performance.job_group_id" }
    ]
  },
  {
    title: "Publisher",
    options: [
      { name: "Publisher name", key: "job_performance.publisher_name" },
    ]
  },
  {
    title: "Date",
    options: [
      { name: "Day wise", key: "job_performance.formated_date" },
      { name: "Week wise", key: "job_performance.week" },
      { name: "Month wise", key: "job_performance.month" }
    ]
  }
]

export const JOB_SPONSORSHIP_DIMENSIONS_GROUPS = [
  {
    title: "Event",
    options: [
      { name: "Event date", key: "job_count_at_entity_level.sponsored_jobs_count" }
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
    ]
  },
  {
    title: "Job location",
    options: [
      { name: "Original Zip", key: "inbound_jobs.job_zip", mojoKey: "zip" },
      { name: "Expanded Zip", key: "expansion_report.job_zip" },
      { name: "Original City", key: "inbound_jobs.job_city", mojoKey: "city" },
      { name: "Expanded City", key: "expansion_report.job_city" },
      { name: "Original State", key: "inbound_jobs.job_state", mojoKey: "state" },
      { name: "Expanded State", key: "expansion_report.job_state" },
      { name: "Original Country", key: "inbound_jobs.job_country", mojoKey: "country" },
      { name: "Expanded Country", key: "expansion_report.job_country" },
    ]
  },
  {
    title: "Job category",
    options: [
      { name: "Category", key: "inbound_jobs.job_category", mojoKey: "category" },
    ]
  },
  {
    title: "Date",
    options: [
      { name: "Day wise", key: "expansion_report.formated_date" },
      { name: "Week wise", key: "expansion_report.week" },
      { name: "Month wise", key: "expansion_report.month" }
    ]
  }
]

export const EVENT_DIMENSION_GROUPS = [
  {
    title: "Job",
    options: [
      {
        name: "Job Req ID",
        key: "ip_report.job_ref_number",
        mojoKey: "refNumber",
      },
      {
        name: "Job Title",
        key: "ip_report.job_title",
        mojoKey: "title",
      },
      {
        name: "Job City",
        key: "ip_report.job_city",
        mojoKey: "city",
      },
    ],
  },
  {
    title: "Publisher",
    options: [
      {
        name: "Publisher Name",
        key: "ip_report.publisher_name",
        mojoKey: "title",
      },
    ],
  },
  {
    title: "Click",
    options: [
      {
        name: "Conversion Click ID",
        key: "ip_report.conversion_click_id",
        mojoKey: "refNumber",
      },
    ],
  },
  {
    title: "Event",
    options: [
      {
        name: "Event Timestamp Time",
        key: "ip_report.event_timestamp_time",
        mojoKey: "title",
      },
      {
        name: "Event IP",
        key: "ip_report.event_ip",
        mojoKey: "title",
      },
      {
        name: "Click ID",
        key: "ip_report.click_id",
        mojoKey: "title",
      },
      {
        name: "Device Type",
        key: "ip_report.device_type",
        mojoKey: "title",
      },
      {
        name: "Event Operating System",
        key: "ip_report.event_operating_system",
        mojoKey: "refNumber",
      },
      {
        name: "Event Type",
        key: "ip_report.event_type",
        mojoKey: "refNumber",
      },
      {
        name: "Event Count",
        key: "ip_report.event_count",
        mojoKey: "title",
      },
    ],
  },
];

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
      { name: "City", key: "jobCity", mojoKey: "city" },
      { name: "State", key: "jobState", mojoKey: "state" },
      { name: "Country", key: "jobCountry", mojoKey: "country" },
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
      { name: "Clicks", key: "entity_performance.clicks" },
      { name: "CPC", key: "entity_performance.CPC" },
      { name: "Latent clicks", key: "entity_performance.latent_clicks" },
      { name: "Foreign clicks", key: "entity_performance.foreign_clicks" },
      { name: "Bot clicks", key: "entity_performance.bot_clicks" },
      { name: "Duplicate clicks", key: "entity_performance.duplicate_clicks" },
    ],
  },
  {
    title: "Applies",
    options: [
      { name: "Applies", key: "entity_performance.applies" },
      { name: "CPA", key: "entity_performance.CPA" },
      { name: "CTA", key: "entity_performance.CTA" },
      { name: "Apply starts", key: "entity_performance.apply_starts" },
      { name: "Average Apply Time (Minute)", key: "entity_performance.avg_apply_duration" },
    ],
  },
  {
    title: "Spend",
    options: [
      { name: "Spend", key: "entity_performance.spend_converted" },
    ]
  },
  {
    title: "Hires",
    options: [
      { name: "Hires", key: "entity_performance.hires" },
      { name: "CPH", key: "entity_performance.CPH" },
      { name: "ATH", key: "entity_performance.ATH" },
      { name: "Avg. Time to Hire (Days)", key: "entity_performance.avg_time_to_hire" }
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
      { name: "Clicks", key: "job_performance.clicks" },
      { name: "CPC", key: "job_performance.CPC" },
      { name: "Latent clicks", key: "job_performance.latent_clicks" },
      { name: "Foreign clicks", key: "job_performance.foreign_clicks" },
      { name: "Bot clicks", key: "job_performance.bot_clicks" },
      { name: "Duplicate clicks", key: "job_performance.duplicate_clicks" },
      // { name: "Total clicks", key: "job_performance.total_clicks" },
      // { name: "Total bot clicks", key: "job_performance.total_bot_clicks" },
    ]
  },
  {
    title: "Applies",
    options: [
      { name: "Applies", key: "job_performance.applies" },
      { name: "CPA", key: "job_performance.CPA" },
      { name: "CTA", key: "job_performance.CTA" },
      { name: "Apply starts", key: "job_performance.apply_starts" },
      { name: "Average Apply Time (Minute)", key: "job_performance.avg_apply_duration" },
      // { name: "Total applies", key: "job_performance.total_applies" },
      // { name: "Total apply starts", key: "job_performance.total_applies_starts" },
    ]
  },
  {
    title: "Spend",
    options: [
      { name: "Spend", key: "job_performance.spend_converted" },
    ]
  },
  {
    title: "Hires",
    options: [
      { name: "Hires", key: "job_performance.hires" },
      { name: "CPH", key: "job_performance.CPH" },
      { name: "ATH", key: "job_performance.ATH" },
      { name: "Avg. Time to Hire (Days)", key: "job_performance.avg_time_to_hire" }
    ]
  }
]

export const JOB_SPONSORSHIP_METRIC_GROUPS = [
  {
    title: "Jobs",
    options: [
      { name: "Sponsored Jobs Count", key: "job_count_at_entity_level.total_jobs_count" },
      { name: "Total Jobs Count", key: "job_count_at_entity_level.total_jobs_count" },
    ]
  },
]

export const EXPANSIONS_METRIC_GROUPS = [
  {
    title: "Clicks",
    options: [
      { name: "Clicks", key: "expansion_report.clicks" },
      { name: "CPC", key: "expansion_report.CPC" },
      { name: "Latent clicks", key: "expansion_report.latent_clicks" },
      { name: "Foreign clicks", key: "expansion_report.foreign_clicks" },
      { name: "Bot clicks", key: "expansion_report.bot_clicks" },
      { name: "Duplicate clicks", key: "expansion_report.duplicate_clicks" },
    ]
  },
  {
    title: "Applies",
    options: [
      { name: "Applies", key: "expansion_report.applies" },
      { name: "CPA", key: "expansion_report.CPA" },
      { name: "CTA", key: "expansion_report.CTA" },
      { name: "Apply starts", key: "expansion_report.apply_starts" },
      { name: "Average Apply Time (Minute)", key: "expansion_report.avg_apply_duration" },
    ]
  },
  {
    title: "Spend",
    options: [
      { name: "Spend", key: "expansion_report.spend_converted" },
    ]
  },
  {
    title: "Hires",
    options: [
      { name: "Hires", key: "expansion_report.hires" },
      { name: "CPH", key: "expansion_report.CPH" },
      { name: "ATH", key: "expansion_report.ATH" },
      { name: "Avg. Time to Hire (Days)", key: "expansion_report.avg_time_to_hire" }
    ]
  }
]

export const EVENT_METRIC_GROUPS = [
  {
    title: "Spend",
    options: [
      { name: "Spend", key: "ip_report.spend_converted" },
    ]
  },
]

export const CAMPAIGN_PERFORMANCE_COLUMN_DEFAULTS = {
  dimensions: [
    {
      title: "Client",
      options: [
        { name: "Client name", key: "client_info.client_name" }
      ]
    },
    {
      title: "Campaign",
      options: [
        { name: "Campaign name", key: "campaign_info.campaign_name" }
      ]
    },
    {
      title: "Job group",
      options: [
        { name: "Job group name", key: "jg_info.job_group_name" },
      ]
    },
  ],
  metrics: [
    { name: "Clicks", key: "entity_performance.clicks" },
    { name: "CPC", key: "entity_performance.CPC" },
    { name: "Applies", key: "entity_performance.applies" },
    { name: "CPA", key: "entity_performance.CPA" },
    { name: "CTA", key: "entity_performance.CTA" },
    { name: "Spend", key: "entity_performance.spend_converted" },
    { name: "Hires", key: "entity_performance.hires" },
    { name: "CPH", key: "entity_performance.CPH" }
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
    { name: "No of expansions", key: "job_performance.no_of_expansions" },
    { name: "Clicks", key: "job_performance.clicks" },
    { name: "CPC", key: "job_performance.CPC" },
    { name: "Applies", key: "job_performance.applies" },
    { name: "CPA", key: "job_performance.CPA" },
    { name: "CTA", key: "job_performance.CTA" },
    { name: "Spend", key: "job_performance.spend_converted" },
    { name: "Hires", key: "job_performance.hires" },
    { name: "CPH", key: "job_performance.CPH" }
  ]
}

export const JOB_SPONSORSHIP_COLUMN_DEFAULTS = {
  dimensions: [
    {
      title: "Event",
      options: [
        { name: "Event date", key: "job_count_at_entity_level.sponsored_jobs_count" }
      ]
    },
  ],
  metrics: [
    { name: "Sponsored Jobs Count", key: "job_count_at_entity_level.total_jobs_count" },
    { name: "Total Jobs Count", key: "job_count_at_entity_level.total_jobs_count" },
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
        { name: "Expanded City", key: "expansion_report.job_city" },
      ]
    }
  ],
  metrics: [
    { name: "Clicks", key: "expansion_report.clicks" },
    { name: "CPC", key: "expansion_report.CPC" },
    { name: "Applies", key: "expansion_report.applies" },
    { name: "CPA", key: "expansion_report.CPA" },
    { name: "CTA", key: "expansion_report.CTA" },
    { name: "Spend", key: "expansion_report.spend_converted" },
    { name: "Hires", key: "expansion_report.hires" },
    { name: "CPH", key: "expansion_report.CPH" }
  ]
}

export const EVENT_COLUMN_DEFAULTS = {
  dimensions: [
    {
      title: "Job",
      options: [
        {
          name: "Job Req ID",
          key: "ip_report.job_ref_number",
          mojoKey: "refNumber",
        },
        {
          name: "Job Title",
          key: "ip_report.job_title",
          mojoKey: "title",
        },
        {
          name: "Job City",
          key: "ip_report.job_city",
          mojoKey: "city",
        },
      ],
    },
    {
      title: "Publisher",
      options: [
        {
          name: "Publisher Name",
          key: "ip_report.publisher_name",
          mojoKey: "title",
        },
      ],
    },
    {
      title: "Event",
      options: [
        {
          name: "Event Timestamp Time",
          key: "ip_report.event_timestamp_time",
          mojoKey: "title",
        },
        {
          name: "Event IP",
          key: "ip_report.event_ip",
          mojoKey: "title",
        },
        {
          name: "Click ID",
          key: "ip_report.click_id",
          mojoKey: "title",
        },
        {
          name: "Device Type",
          key: "ip_report.device_type",
          mojoKey: "title",
        },
        {
          name: "Event Operating System",
          key: "ip_report.event_operating_system",
          mojoKey: "refNumber",
        },
        {
          name: "Event Type",
          key: "ip_report.event_type",
          mojoKey: "refNumber",
        },
        {
          name: "Event Count",
          key: "ip_report.event_count",
          mojoKey: "title",
        },
      ],
    },
  ],
  metrics: [{ name: "Spend", key: "ip_report.spend_converted" }],
};

export const INIT_CAMPAIGN_FIELDS = [
  "client_info.client_name",
  "campaign_info.campaign_name",
  "jg_info.job_group_name",
  "entity_performance.clicks",
  "entity_performance.CPC",
  "entity_performance.applies",
  "entity_performance.CPA",
  "entity_performance.CTA",
  "entity_performance.spend_converted",
  "entity_performance.hires",
  "entity_performance.CPH",
  "entity_performance.currency",
]

export const INIT_JOB_PERFORMANCE_FIELDS = [
  "job_performance.job_title",
  "job_performance.job_ref_number",
  "job_performance.no_of_expansions",
  "job_performance.clicks",
  "job_performance.CPC",
  "job_performance.applies",
  "job_performance.CPA",
  "job_performance.CTA",
  "job_performance.spend_converted",
  "job_performance.hires",
  "job_performance.CPH",
  "job_performance.currency"
]

export const INIT_EXPANSIONS_FIELDS = [
  "inbound_jobs.job_ref_number",
  "expansion_report.job_ref_number",
  "inbound_jobs.job_title",
  "expansion_report.job_title",
  "inbound_jobs.job_city",
  "expansion_report.job_city",
  "expansion_report.clicks",
  "expansion_report.CPC",
  "expansion_report.applies",
  "expansion_report.CPA",
  "expansion_report.CTA",
  "expansion_report.spend_converted",
  "expansion_report.hires",
  "expansion_report.CPH",
  "expansion_report.currency"
]

export const INIT_EVENT_FIELDS = [
  "ip_report.job_ref_number",
  "ip_report.job_title",
  "ip_report.job_city",
  "ip_report.publisher_name",
  "ip_report.event_timestamp_time",
  "ip_report.event_ip",
  "ip_report.click_id",
  "ip_report.device_type",
  "ip_report.event_operating_system",
  "ip_report.event_type",
  "ip_report.event_count",
  "ip_report.spend_converted",
]

export const REPORTS_CONFIG_MAP = {
  [CAMPAIGN_REPORT_TITLE]: {
    VIEW: CAMPAIGN_PERFORMANCE_VIEW,
    GLOBAL_FILTERS: CAMPAIGN_PERFORMANCE_GLOBAL_FILTERS,
    DEFAULT_COLUMNS: CAMPAIGN_PERFORMANCE_COLUMN_DEFAULTS,
    BASE_ADVANCED_FILTERS: CAMPAIGN_PERFORMANCE_ADVANCED_FILTERS,
    DIMENSIONS: CAMPAIGN_PERFORMANCE_DIMENSION_GROUPS,
    METRICS: CAMPAIGN_PERFORMANCE_METRIC_GROUPS,
    ADDITIONAL_FIELDS_IN_DOWNLOAD: [`${CAMPAIGN_PERFORMANCE_VIEW}.currency`],
    ADDITIONAL_FIELDS_IN_API: [`${CAMPAIGN_PERFORMANCE_VIEW}.currency`],
    ADDITIONAL_ADVANCED_FILTERS: false,
    SORTS: [`${CAMPAIGN_PERFORMANCE_VIEW}.clicks desc`, `${CAMPAIGN_PERFORMANCE_VIEW}.spend_converted desc`],
  },
  [JOB_PERFORMANCE_REPORT_TITLE]: {
    VIEW: JOB_PERFORMANCE_VIEW,
    GLOBAL_FILTERS: JOB_PERFORMANCE_GLOBAL_FILTERS,
    DEFAULT_COLUMNS: JOB_PERFORMANCE_COLUMN_DEFAULTS,
    BASE_ADVANCED_FILTERS: JOB_PERFORMANCE_ADVANCED_FILTERS,
    DIMENSIONS: JOB_PERFORMANCE_DIMENSION_GROUPS,
    METRICS: JOB_PERFORMANCE_METRIC_GROUPS,
    PREFIX: "job_performance.cif",
    SLICE_COUNT: 3,
    ADDITIONAL_FIELDS_IN_DOWNLOAD: [`${JOB_PERFORMANCE_VIEW}.currency`],
    ADDITIONAL_FIELDS_IN_API: [`${JOB_PERFORMANCE_VIEW}.currency`],
    ADDITIONAL_ADVANCED_FILTERS: true,
    SORTS: [`${JOB_PERFORMANCE_VIEW}.clicks desc`, `${JOB_PERFORMANCE_VIEW}.spend_converted desc`],
    JOB_ADDITIONAL_NODE_INDEX: 3
  },
  [JOB_SPONSORSHIP_REPORT_TITLE]: {
    VIEW: JOB_SPONSORSHIP_VIEW,
    GLOBAL_FILTERS: JOB_SPONSORSHIP_GLOBAL_FILTERS,
    DEFAULT_COLUMNS: JOB_SPONSORSHIP_COLUMN_DEFAULTS,
    BASE_ADVANCED_FILTERS: JOB_SPONSORSHIP_ADVANCED_FILTERS,
    DIMENSIONS: JOB_SPONSORSHIP_DIMENSIONS_GROUPS,
    METRICS: JOB_SPONSORSHIP_METRIC_GROUPS,
    ADDITIONAL_FIELDS_IN_DOWNLOAD: [],
    ADDITIONAL_FIELDS_IN_API: [],
    ADDITIONAL_ADVANCED_FILTERS: false,
    SORTS: [`${JOB_SPONSORSHIP_VIEW}.event_date asc`]
  },
  [EXPANSIONS_REPORT_TITLE]: {
    VIEW: EXPANSIONS_VIEW,
    GLOBAL_FILTERS: EXPANSIONS_GLOBAL_FILTERS,
    DEFAULT_COLUMNS: EXPANSIONS_COLUMN_DEFAULTS,
    BASE_ADVANCED_FILTERS: EXPANSIONS_ADVANCED_FILTERS,
    DIMENSIONS: EXPANSIONS_DIMENSION_GROUPS,
    METRICS: EXPANSIONS_METRIC_GROUPS,
    PREFIX: "expansion_report.cif",
    SLICE_COUNT: 3,
    ADDITIONAL_FIELDS_IN_DOWNLOAD: [`${EXPANSIONS_VIEW}.currency`],
    ADDITIONAL_FIELDS_IN_API: [`${EXPANSIONS_VIEW}.currency`],
    ADDITIONAL_ADVANCED_FILTERS: true,
    SORTS: [`${EXPANSIONS_VIEW}.clicks desc`, `${EXPANSIONS_VIEW}.spend_converted desc`],
    JOB_ADDITIONAL_NODE_INDEX: 3
  },
  [EVENT_REPORT_TITLE]: {
    VIEW: EVENT_VIEW,
    GLOBAL_FILTERS: EVENT_GLOBAL_FILTERS,
    DEFAULT_COLUMNS: EVENT_COLUMN_DEFAULTS,
    BASE_ADVANCED_FILTERS: EVENT_ADVANCED_FILTERS,
    DIMENSIONS: EVENT_DIMENSION_GROUPS,
    METRICS: EVENT_METRIC_GROUPS,
    PREFIX: "ip_report.cif",
    SLICE_COUNT: 2,
    ADDITIONAL_FIELDS_IN_DOWNLOAD: [`${EVENT_VIEW}.currency`],
    ADDITIONAL_FIELDS_IN_API: [`${EVENT_VIEW}.currency`],
    ADDITIONAL_ADVANCED_FILTERS: true,
    SORTS: [`${EVENT_VIEW}.event_timestamp_time desc`],
    JOB_ADDITIONAL_NODE_INDEX: 2
  }
}
