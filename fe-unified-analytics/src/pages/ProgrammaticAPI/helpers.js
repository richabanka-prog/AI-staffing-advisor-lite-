const WIDGETS = {
  OVERVIEW: "overview",
  SPEND_ANALYSIS: "spendAnalysis",
  HIRE_FUNNEL: "hiringFunnel",
  COMPARE: "compare",
  TIME: "time",
  GEOGRAPHIC: "geographic",
  SOURCE_WISE: "sourceWise",
  PUBLISHER: "publisher",
  PERIOD_OVER_PERIOD: "periodOverPeriod",
  JOB_QUALITY: "jobQuality",
  JOB_COMPENSATION: "jobCompensation",
  PERFORMANCE_METRICS: "performanceMetrics"
}

const campaignPayload = {
  "model": "ui_client_dashboard_prod",
  "view": "entity_performance",
  "pivots": null,
  "filters": {
    "sub_accounts.account_id": "2fc2daa4-165b-4a9f-bb65-2ed60a2c186b",
    "sub_accounts.sub_account_id": "4f7a91f5-0444-4ad9-9704-79230b92efb8",
    "entity_performance.agency_id": "uber",
    "entity_performance.client_id": "18457b0e-361a-4ad5-88e3-9be503cfcc2b",
    "entity_performance.campaign_id": "",
    "entity_performance.job_group_id": "",
    "entity_performance.currency_rate": "inr",
    "entity_performance.event_published_date": "this month",
    "entity_performance.exchange_visibility": "CLOSE"
  },
  "fill_fields": null,
  "limit": "-1",
  "sorts": [
    "entity_performance.clicks desc",
    "entity_performance.spend_converted desc"
  ],
  "column_limit": "100",
  "total": false,
  "row_total": null,
  "subtotals": null,
  "fields": [
    "client_info.client_name",
    "campaign_info.campaign_name",
    "jg_info.job_group_name",
    "entity_performance.clicks",
    "entity_performance.CPC",
    "entity_performance.spend_converted",
    "entity_performance.hires",
    "entity_performance.CPH",
    "entity_performance.applies",
    "entity_performance.CPA",
    "entity_performance.CTA",
    "entity_performance.currency"
  ],
  "cache": true
}

const sponsorPayload = {
  "model": "ui_client_dashboard_prod",
  "view": "job_count_at_entity_level",
  "pivots": null,
  "filters": {
    "sub_accounts.account_id": "2fc2daa4-165b-4a9f-bb65-2ed60a2c186b",
    "sub_accounts.sub_account_id": "4f7a91f5-0444-4ad9-9704-79230b92efb8",
    "job_count_at_entity_level.agency_id": "uber",
    "job_count_at_entity_level.client_id": "18457b0e-361a-4ad5-88e3-9be503cfcc2b",
    "job_count_at_entity_level.campaign_id": "",
    "job_count_at_entity_level.job_group_id": "",
    "job_count_at_entity_level.date_filter": "this month"
  },
  "fill_fields": null,
  "limit": "-1",
  "sorts": [
    "job_count_at_entity_level.event_date desc"
  ],
  "column_limit": "100",
  "total": false,
  "row_total": null,
  "subtotals": null,
  "fields": [
    "job_count_at_entity_level.event_date",
    "job_count_at_entity_level.sponsored_jobs_count",
    "job_count_at_entity_level.total_jobs_count"
  ],
  "cache": true
}

const nonJoveoPayload = {
  "model": "ui_client_dashboard_prod",
  "view": "total_stats_report",
  "pivots": null,
  "filters": {
    "sub_accounts.account_id": "2fc2daa4-165b-4a9f-bb65-2ed60a2c186b",
    "sub_accounts.sub_account_id": "4f7a91f5-0444-4ad9-9704-79230b92efb8",
    "total_stats_report.agency_id": "uber",
    "total_stats_report.client_id": "18457b0e-361a-4ad5-88e3-9be503cfcc2b",
    "total_stats_report.campaign_id": "",
    "total_stats_report.job_group_id": "",
    "total_stats_report.event_published_date": "this month"
  },
  "fill_fields": null,
  "limit": "-1",
  "sorts": [
    "total_stats_report.clicks desc",
    "total_stats_report.spend_converted desc"
  ],
  "column_limit": "100",
  "total": false,
  "row_total": null,
  "subtotals": null,
  "fields": [
    "total_stats_report.job_title",
    "total_stats_report.job_ref_number",
    "total_stats_report.clicks",
    "total_stats_report.hires",
    "total_stats_report.applies",
    "total_stats_report.CTA",
    "total_stats_report.currency"
  ],
  "cache": true
}

export const buildPayload = ({
  filters,
  widgets = WIDGETS
}) => {
  const payload = Object.values(widgets).map((widget, index) => {
    return {
      id: widget,
      payload: index % 3 === 0 ? campaignPayload : index % 3 === 1 ? sponsorPayload : nonJoveoPayload,
      filters
    }
  })

  return payload;
}