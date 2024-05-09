
export const CAMPAIGN_BREAKDOWN_CONFIG = {
  showTitle: true,
  title: "Campaign breakdown",
  sortSelection: true,
  columns: [
    {
      title: "Page",
      dataTargetKey: "hiring_funnel.metric",
      dataValueKey: "value",
    },
    {
      title: "CTR%",
      dataTargetKey: "hiring_funnel.ctr",
      dataValueKey: "value",
      type: "percentage"
    },
    {
      title: "Bounce rate",
      dataTargetKey: "hiring_funnel.bounce",
      dataValueKey: "value",
      type: "percentage"
    },
    {
      title: "Average time spent",
      dataTargetKey: "hiring_funnel.avg_time",
      dataValueKey: "value",
    },
    {
      title: "Unique vistors",
      dataTargetKey: "hiring_funnel.unique",
      dataValueKey: "value",
      type: "number"
    },
    {
      title: "Total vistors",
      dataTargetKey: "hiring_funnel.total",
      dataValueKey: "value",
      type: "number"
    },
  ],
  sortOptions: [
    {
      "key": "All",
      "display": "All"
    },
    {
      "key": "Low CTR%",
      "display": "Low CTR%"
    },
    {
      "key": "High CTR%",
      "display": "High CTR%"
    },
    {
      "key": "High bounce rate",
      "display": "High bounce rate"
    },
    {
      "key": "Low bounce rate",
      "display": "Low bounce rate"
    },
    {
      "key": "Low visitors",
      "display": "Low visitors"
    },
  ]
}

export const CAMPAIGN_BREAKDOWN_DATA = [
  {
    "hiring_funnel.metric": {
      "value": "Customer Service Representative"
    },
    "hiring_funnel.ctr": {
      "value": 23
    },
    "hiring_funnel.bounce": {
      "value": 4
    },
    "hiring_funnel.avg_time": {
      "value": "3m : 24sec"
    },
    "hiring_funnel.unique": {
      "value": 34411
    },
    "hiring_funnel.total": {
      "value": 43411
    }
  },
  {
    "hiring_funnel.metric": {
      "value": "Job listing"
    },
    "hiring_funnel.ctr": {
      "value": 23
    },
    "hiring_funnel.bounce": {
      "value": 4
    },
    "hiring_funnel.avg_time": {
      "value": "3m : 24sec"
    },
    "hiring_funnel.unique": {
      "value": 34411
    },
    "hiring_funnel.total": {
      "value": 43411
    }
  },
  {
    "hiring_funnel.metric": {
      "value": "Job 4"
    },
    "hiring_funnel.ctr": {
      "value": 23
    },
    "hiring_funnel.bounce": {
      "value": 4
    },
    "hiring_funnel.avg_time": {
      "value": "3m : 24sec"
    },
    "hiring_funnel.unique": {
      "value": 34411
    },
    "hiring_funnel.total": {
      "value": 43411
    }
  },
  {
    "hiring_funnel.metric": {
      "value": "Job 5"
    },
    "hiring_funnel.ctr": {
      "value": 23
    },
    "hiring_funnel.bounce": {
      "value": 4
    },
    "hiring_funnel.avg_time": {
      "value": "3m : 24sec"
    },
    "hiring_funnel.unique": {
      "value": 34411
    },
    "hiring_funnel.total": {
      "value": 43411
    }
  },
]
