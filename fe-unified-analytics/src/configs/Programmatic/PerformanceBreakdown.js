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
      name: "accountId",
      target: "entity_performance.account_id",
      value: "value"
    },
    {
      name: "subAccountId",
      target: "entity_performance.sub_account_id",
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
