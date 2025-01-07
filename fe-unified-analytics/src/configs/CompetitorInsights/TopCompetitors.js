
export const TOP_COMPETITORS_CONFIG = {
  "showTitle": true,
  "title": "Top competitors (% Change MoM)",
  "sortSelection": true,
  "sortFilterKey": "top_competitors.sort_by",
  "sortOptions": [
    {
      "key": "All",
      "display": "All"
    },
    {
      "key": "High job postings",
      "display": "High job postings"
    },
    {
      "key": "High market share",
      "display": "High market share"
    },
    {
      "key": "High salary",
      "display": "High salary"
    },
    {
      "key": "High recruitement speed",
      "display": "High recruitement speed"
    }
  ],
  "filterTargets": [
    {
      "name": "sort",
      "target": "top_competitors.sort_by",
      "value": "value"
    }
  ]
}

export const TOP_COMPETITORS_DATA = [
  {
    "top_competitors.client_name": {
      "value": "Vitalia UK"
    },
    "top_competitors.job_posting_count": {
      "value": 1
    },
    "top_competitors.job_posting_count_diff": {
      "value": null,
      "filterable_value": "NULL"
    },
    "top_competitors.market_share": {
      "value": null,
      "filterable_value": "NULL"
    },
    "top_competitors.salary": {
      "value": 0,
      "rendered": "0.00",
      "filterable_value": "0.0"
    },
    "top_competitors.salary_diff": {
      "value": null,
      "filterable_value": "NULL"
    },
    "top_competitors.recruitment_spent": {
      "value": null,
      "filterable_value": "NULL"
    },
    "top_competitors.recruitment_spent_diff": {
      "value": null,
      "filterable_value": "NULL"
    },
    "top_competitors.states": {
      "value": "[\n  \"\"\n]",
      "filterable_value": "\"[\n  \\\"\\\"\n]\""
    },
    "top_competitors.locations": {
      "value": 1
    },
    "top_competitors.locations_diff": {
      "value": null,
      "filterable_value": "NULL"
    },
    "top_competitors.currency": {
      "value": "£"
    }
  }
]