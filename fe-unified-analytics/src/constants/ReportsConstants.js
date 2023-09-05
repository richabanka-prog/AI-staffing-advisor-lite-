import { UNIFIED_ANALYTICS_ORIGIN } from "./AppConstants"

export const CAMPAIGN_PERFORMANCE_VIEW = "entity_performance"
export const JOB_PERFORMANCE_VIEW = "job_performance"

export const UNIFIED_ANALYTICS_REPORT_MODEL = {
  [UNIFIED_ANALYTICS_ORIGIN.STAGING]: "ui_client_dashboard_stage",
  [UNIFIED_ANALYTICS_ORIGIN.PRE_PROD]: "ui_client_dashboard_pre_prod",
  [UNIFIED_ANALYTICS_ORIGIN.PROD]: "ui_client_dashboard_prod",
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

export const PERFORMANCE_REPORTS_DIMENSION_OPTIONS = [
  // {
  //   title: "Agency",
  //   options: [
  //     { id: 13, name: "Agency name", key: "agency_info.agency_name_display" },
  //     { id: 14, name: "Agency ID", key: "entity_performance.agency_id" }
  //   ]
  // },
  {
    title: "Client",
    options: [
      { id: 1, name: "Client name", key: "client_info.client_name" },
      { id: 2, name: "Client ID", key: "entity_performance.client_id" }
    ]
  },
  {
    title: "Campaign",
    options: [
      { id: 3, name: "Campaign name", key: "campaign_info.campaign_name" },
      { id: 4, name: "Campaign ID", key: "entity_performance.campaign_id" }
    ]
  },
  {
    title: "Job group",
    options: [
      { id: 5, name: "Job group name", key: "jg_info.job_group_name" },
      { id: 6, name: "Job group ID", key: "entity_performance.job_group_id" }
    ]
  },
  {
    title: "Publisher",
    options: [
      { id: 8, name: "Publisher name", key: "entity_performance.publisher_name" },
      { id: 7, name: "Publisher ID", key: "publisher_name.publisher_id" },
    ]
  },
  {
    title: "Date",
    options: [
      { id: 10, name: "Day wise", key: "entity_performance.event_published_date" },
      { id: 11, name: "Week wise", key: "entity_performance.week" },
      { id: 12, name: "Month wise", key: "entity_performance.month" }
    ]
  }
]

export const JOB_PERFORMANCE_REPORTS_DIMENSION_OPTIONS = [
  {
    title: "Job",
    options: [
      { id: 1, name: "Job title", key: "job_performance.job_title" },
      { id: 2, name: "Req ID", key: "job_performance.job_ref_number" }
    ]
  },
  {
    title: "Job location(Client/Joveo)",
    options: [
      { id: 3, name: "Zip", key: "job_performance.job_zip" },
      { id: 4, name: "City", key: "job_performance.job_city" },
      { id: 5, name: "State", key: "job_performance.job_state" },
      { id: 6, name: "Country", key: "job_performance.job_country" },
    ]
  },
  {
    title: "Job category",
    options: [
      { id: 7, name: "Category", key: "job_performance.job_category" },
      { id: 8, name: "Detailed Occupation", key: "job_performance.ds_norm_detail_occupation" },
    ]
  },
  {
    title: "Client",
    options: [
      { id: 9, name: "Client name", key: "client_info.client_name" },
      { id: 10, name: "Client ID", key: "job_performance.client_id" }
    ]
  },
  {
    title: "Campaign",
    options: [
      { id: 11, name: "Campaign name", key: "campaign_info.campaign_name" },
      { id: 12, name: "Campaign ID", key: "job_performance.campaign_id" }
    ]
  },
  {
    title: "Job group",
    options: [
      { id: 13, name: "Job group name", key: "jg_info.job_group_name" },
      { id: 14, name: "Job group ID", key: "job_performance.job_group_id" }
    ]
  },
  {
    title: "Publisher",
    options: [
      { id: 15, name: "Publisher name", key: "job_performance.publisher_name" },
      { id: 16, name: "Publisher ID", key: "job_performance.publisher_id" }
    ]
  },
  {
    title: "Date",
    options: [
      { id: 17, name: "Day wise", key: "job_performance.event_published_date" },
      { id: 18, name: "Week wise", key: "job_performance.week" },
      { id: 19, name: "Month wise", key: "job_performance.month" }
    ]
  }
]

export const CAMPAIGN_PERFORMANCE_METRIC_GROUPS = [
  {
    title: "Clicks",
    options: [
      // { name: "Clicks", key: "entity_performance.clicks" },
      { name: "Sponsored clicks", key: "entity_performance.clicks" },
      { name: "CPC", key: "entity_performance.CPC" },
      { name: "Latent clicks", key: "entity_performance.latent_clicks" },
      { name: "Foreign clicks", key: "entity_performance.foreign_clicks" },
      { name: "Bot clicks", key: "entity_performance.bot_clicks" },
      { name: "Duplicate clicks", key: "entity_performance.duplicate_clicks" },
      { name: "Total clicks", key: "entity_performance.total_clicks" },
      { name: "Total bot clicks", key: "entity_performance.total_bot_clicks" },
    ],
    // customFields: [
    //   "Click to Email"
    // ]
  },
  {
    title: "Applies",
    options: [
      // { name: "Applies", key: "entity_performance.applies" },
      { name: "Sponsored applies", key: "entity_performance.applies" },
      { name: "CPA", key: "entity_performance.CPA" },
      { name: "CTA", key: "entity_performance.CTA" },
      { name: "Sponsored apply starts", key: "entity_performance.apply_starts" },
      { name: "Average Apply Time (Minute)", key: "entity_performance.avg_apply_duration" },
      { name: "Total applies", key: "entity_performance.total_applies" },
      { name: "Total apply starts", key: "entity_performance.total_applies_starts" },
      // { name: "Custom Conversion 1", key: "entity_performance.custom_conversion1" },
      // { name: "Custom Conversion 2", key: "entity_performance.custom_conversion2" }
    ],
    customFields: [
      "Custom Conversion 1",
      "Custom Conversion 2",
      "Custom Conversion 3",
      "Custom Conversion 4",
      "Custom Conversion 5",
    ]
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
    ]
  },
  // {
  //   title: "Job detail",
  //   options: [
  //     "Sponsored Jobs Count",
  //     "Total Jobs Count"
  //   ]
  // }
]

export const JOB_PERFORMANCE_METRIC_GROUPS = [
  {
    title: "Clicks",
    options: [
      // { name: "Clicks", key: "job_performance.clicks" },
      { name: "Sponsored clicks", key: "job_performance.clicks" },
      { name: "CPC", key: "job_performance.CPC" },
      { name: "Latent clicks", key: "job_performance.latent_clicks" },
      { name: "Foreign clicks", key: "job_performance.foreign_clicks" },
      { name: "Bot clicks", key: "job_performance.bot_clicks" },
      { name: "Duplicate clicks", key: "job_performance.duplicate_clicks" },
      { name: "Total clicks", key: "job_performance.total_clicks" },
      { name: "Total bot clicks", key: "job_performance.total_bot_clicks" },
    ],
    // customFields: [
    //   "Click to Email"
    // ]
  },
  {
    title: "Applies",
    options: [
      // { name: "Applies", key: "job_performance.applies" },
      { name: "Sponsored applies", key: "job_performance.applies" },
      { name: "CPA", key: "job_performance.CPA" },
      { name: "CTA", key: "job_performance.CTA" },
      { name: "Sponsored apply starts", key: "job_performance.apply_starts" },
      { name: "Average Apply Time (Minute)", key: "job_performance.avg_apply_duration" },
      { name: "Total applies", key: "job_performance.total_applies" },
      { name: "Total apply starts", key: "job_performance.total_applies_starts" },
    ],
    customFields: [
      "Custom Conversion 1",
      "Custom Conversion 2",
      "Custom Conversion 3",
      "Custom Conversion 4",
      "Custom Conversion 5",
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
    ]
  },
  // {
  //   title: "Job detail",
  //   options: [
  //     "Sponsored Jobs Count",
  //     "Total Jobs Count"
  //   ]
  // }
]

export const JOB_PERFORMANCE_REPORT_ADVANCED_FILTERS = [
  { key: "Campaign name", filter: "campaign_info.campaign_name" },
  { key: "Job group name", filter: "jg_info.job_group_name" },
  { key: "Publisher name", filter: "job_performance_report.publisher_name" },
  { key: "Publisher type", filter: "job_performance_report.publisher_bid_type" },
]

export const PERFORMANCE_REPORT_ADVANCED_FILTERS = [
  { key: "Campaign name", filter: "campaign_info.campaign_name" },
  { key: "Job group name", filter: "jg_info.job_group_name" },
  { key: "Publisher name", filter: "entity_performance.publisher_name" },
  { key: "Publisher type", filter: "entity_performance.publisher_bid_type" },
]

export const CAMPAIGN_PERFORMANCE_COLUMN_DEFAULTS = {
  dimensions: [
    {
      "title": "Client",
      "options": [
        {
          "id": 1,
          "name": "Client name",
          "key": "client_info.client_name"
        }
      ]
    },
    {
      "title": "Campaign",
      "options": [
        {
          "id": 3,
          "name": "Campaign name",
          "key": "campaign_info.campaign_name"
        }
      ]
    },
    {
      "title": "Job group",
      "options": [
        {
          "id": 5,
          "name": "Job group name",
          "key": "jg_info.job_group_name"
        }
      ]
    }
  ],
  metrics: [
    { name: "Spend", key: "entity_performance.spend_converted" },
    { name: "Sponsored applies", key: "entity_performance.applies" },
    { name: "CPA", key: "entity_performance.CPA" },
    { name: "Sponsored clicks", key: "entity_performance.clicks" },
    { name: "CTA", key: "entity_performance.CTA" },
    { name: "CPC", key: "entity_performance.CPC" },
    { name: "Hires", key: "entity_performance.hires" },
    { name: "CPH", key: "entity_performance.CPH" }
  ]
}


export const JOB_PERFORMANCE_COLUMN_DEFAULTS = {
  dimensions: [
    {
      "title": "Job",
      "options": [
        {
          "id": 1,
          "name": "Job title",
          "key": "job_performance.job_title"
        },
        {
          "id": 2,
          "name": "Req ID",
          "key": "job_performance.job_ref_number"
        }
      ]
    }
  ],
  metrics: [
    { name: "Spend", key: "job_performance.spend_converted" },
    { name: "Sponsored applies", key: "job_performance.applies" },
    { name: "CPA", key: "job_performance.CPA" },
    { name: "Sponsored clicks", key: "job_performance.clicks" },
    { name: "CTA", key: "job_performance.CTA" },
    { name: "CPC", key: "job_performance.CPC" },
    { name: "Hires", key: "job_performance.hires" },
    { name: "CPH", key: "job_performance.CPH" }
  ]
}

export const ALL_CAMPAIGN_FIELDS = [
  "campaign_info.campaign_name",
  "client_info.client_name",
  "entity_performance.quarter",
  "entity_performance.applies",
  "entity_performance.clicks",
  "entity_performance.hires",
  "entity_performance.spend_converted",
  "entity_performance.tth_1",
  "entity_performance.CPA",
  "entity_performance.CPC",
  "entity_performance.tth_10",
  "entity_performance.tth_2",
  "entity_performance.agency_id",
  "entity_performance.campaign_id",
  "entity_performance.client_id",
  "entity_performance.event_published_date",
  "entity_performance.job_group_id",
  "entity_performance.month",
  "entity_performance.publisher_name",
  "entity_performance.publisher_bid_type",
  "entity_performance.total_applies_starts",
  "entity_performance.week",
  "entity_performance.year",
  "entity_performance.apply_duration",
  "entity_performance.apply_starts",
  "entity_performance.ATH",
  "entity_performance.avg_apply_duration",
  "entity_performance.avg_time_to_hire",
  "entity_performance.bot_clicks",
  "entity_performance.CPH",
  "entity_performance.CTA",
  "entity_performance.currency",
  "entity_performance.custom_conversion1",
  "entity_performance.custom_conversion2",
  "entity_performance.custom_conversion3",
  "entity_performance.custom_conversion4",
  "entity_performance.custom_conversion5",
  "entity_performance.duplicate_clicks",
  "entity_performance.foreign_clicks",
  "entity_performance.latent_clicks",
  "entity_performance.time_to_hire",
  "entity_performance.total_applies",
  "entity_performance.total_bot_clicks",
  "entity_performance.total_clicks",
  "entity_performance.total_hires",
  "entity_performance.tth_3",
  "entity_performance.tth_4",
  "entity_performance.tth_5",
  "entity_performance.tth_6",
  "entity_performance.tth_7",
  "entity_performance.tth_8",
  "entity_performance.tth_9",
  "agency_info.agency_name_display",
  "jg_info.job_group_name",
  "publisher_name.publisher_id",
  "publisher_name.name"
]

export const ALL_JOB_FIELDS = [
  "job_performance.agency_id",
  "job_performance.job_id",
  "job_performance.avg_apply_duration",
  "job_performance.applies",
  "job_performance.apply_duration",
  "job_performance.apply_starts",
  "job_performance.ATH",
  "job_performance.avg_time_to_hire",
  "job_performance.bot_clicks",
  "job_performance.clicks",
  "job_performance.CPA",
  "job_performance.CPC",
  "job_performance.CPH",
  "job_performance.CTA",
  "job_performance.currency",
  "job_performance.duplicate_clicks",
  "job_performance.foreign_clicks",
  "job_performance.hires",
  "job_performance.latent_clicks",
  "job_performance.spend_converted",
  "job_performance.time_to_hire",
  "job_performance.total_applies",
  "job_performance.total_bot_clicks",
  "job_performance.total_clicks",
  "job_performance.total_hires",
  "job_performance.cif_1",
  "job_performance.cif_10",
  "job_performance.cif_11",
  "job_performance.cif_12",
  "job_performance.cif_13",
  "job_performance.cif_14",
  "job_performance.cif_15",
  "job_performance.cif_16",
  "job_performance.cif_17",
  "job_performance.cif_18",
  "job_performance.cif_19",
  "job_performance.cif_2",
  "job_performance.cif_20",
  "job_performance.cif_21",
  "job_performance.cif_22",
  "job_performance.cif_23",
  "job_performance.cif_24",
  "job_performance.cif_25",
  "job_performance.cif_26",
  "job_performance.cif_27",
  "job_performance.cif_28",
  "job_performance.cif_29",
  "job_performance.cif_3",
  "job_performance.cif_30",
  "job_performance.cif_4",
  "job_performance.cif_5",
  "job_performance.cif_6",
  "job_performance.cif_7",
  "job_performance.cif_8",
  "job_performance.cif_9",
  "job_performance.client_id",
  "job_performance.event_published_date",
  "job_performance.ds_norm_detail_occupation",
  "job_performance.job_category",
  "job_performance.job_city",
  "job_performance.job_company",
  "job_performance.job_country",
  "job_performance.job_group_id",
  "job_performance.job_ref_number",
  "job_performance.job_state",
  "job_performance.job_title",
  "job_performance.joveo_country",
  "job_performance.joveo_city",
  "job_performance.job_zip",
  "job_performance.joveo_state",
  "job_performance.ds_norm_major_group",
  "job_performance.ds_norm_minor_group",
  "job_performance.month",
  "job_performance.publisher_name",
  "job_performance.publisher_currency",
  "job_performance.publisher_id",
  "job_performance.publisher_bid_type",
  "job_performance.quarter",
  "job_performance.week",
  "job_performance.year",
  "job_performance.custom_conversion1",
  "job_performance.custom_conversion2",
  "job_performance.custom_conversion4",
  "job_performance.custom_conversion5",
  "job_performance.custom_conversion3",
  "job_performance.total_apply_starts",
  "job_performance.tth_1",
  "job_performance.tth_10",
  "job_performance.tth_2",
  "job_performance.tth_3",
  "job_performance.tth_5",
  "job_performance.tth_6",
  "job_performance.tth_7",
  "job_performance.tth_9",
  "job_performance.tth_4",
  "job_performance.tth_8",
  "job_performance.campaign_id",
  "job_performance.ds_norm_broad_occupation",
  "jg_info.job_group_name",
  "client_info.client_name",
  "campaign_info.campaign_name",
  "agency_info.agency_name"
]

export const INIT_CAMPAIGN_FIELDS = [
  "client_info.client_name",
  "campaign_info.campaign_name",
  "jg_info.job_group_name",
  "entity_performance.applies",
  "entity_performance.clicks",
  "entity_performance.hires",
  "entity_performance.spend_converted",
  "entity_performance.CPA",
  "entity_performance.CPC",
  "entity_performance.total_applies_starts",
  "entity_performance.apply_duration",
  "entity_performance.apply_starts",
  "entity_performance.ATH",
  "entity_performance.avg_apply_duration",
  "entity_performance.avg_time_to_hire",
  "entity_performance.bot_clicks",
  "entity_performance.CPH",
  "entity_performance.CTA",
  "entity_performance.currency",
  "entity_performance.duplicate_clicks",
  "entity_performance.foreign_clicks",
  "entity_performance.latent_clicks",
  "entity_performance.time_to_hire",
  "entity_performance.total_applies",
  "entity_performance.total_bot_clicks",
  "entity_performance.total_clicks",
  "entity_performance.total_hires"
]

export const INIT_JOB_FIELDS = [
  "job_performance.job_title",
  "job_performance.job_ref_number",
  "job_performance.clicks",
  "job_performance.CPC",
  "job_performance.latent_clicks",
  "job_performance.foreign_clicks",
  "job_performance.bot_clicks",
  "job_performance.duplicate_clicks",
  "job_performance.total_clicks",
  "job_performance.total_bot_clicks",
  "job_performance.applies",
  "job_performance.CPA",
  "job_performance.CTA",
  "job_performance.apply_starts",
  "job_performance.avg_apply_duration",
  "job_performance.total_applies",
  "job_performance.total_applies_starts",
  "job_performance.spend_converted",
  "job_performance.hires",
  "job_performance.CPH",
  "job_performance.ATH",
  "job_performance.currency"
]
