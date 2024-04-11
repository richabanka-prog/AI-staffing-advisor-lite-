export const TOP_EMPLOYERS_CONFIG = {
  showTitle: true,
  title: "Top employers",
  columns: [
    {
      title: "Title",
      dataTargetKey: "hiring_funnel.metric",
      dataValueKey: "value",
    },
    {
      title: "# of job postings",
      dataTargetKey: "hiring_funnel.value",
      dataValueKey: "value",
      type: "number"
    },
  ],
}

export const TOP_EMPLOYERS_DATA = [
  {
    "hiring_funnel.metric": {
      "value": "Customer Service Representative"
    },
    "hiring_funnel.value": {
      "value": 43411
    }
  },
  {
    "hiring_funnel.metric": {
      "value": "Billingual Customer service"
    },
    "hiring_funnel.value": {
      "value": 43411
    }
  },
  {
    "hiring_funnel.metric": {
      "value": "Call center Representative"
    },
    "hiring_funnel.value": {
      "value": 43411
    }
  },
  {
    "hiring_funnel.metric": {
      "value": "Administrator"
    },
    "hiring_funnel.value": {
      "value": 43411
    }
  }
]
