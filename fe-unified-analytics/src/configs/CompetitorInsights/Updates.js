export const UPDATES_CONFIG = {
  showTitle: true,
  title: "Updates",
  clientTargetKey: "clients.client_name",
  clientValueKey: "value",
  metricTargetKey: "competitor_updates.metric",
  metricValueKey: "value",
  updateTargetKey: "competitor_updates.value",
  updateValueKey: "value",
  locationTargetKey: "competitor_updates.location",
  locationValueKey: "value"
}

export const UPDATES_DATA = [
  {
    "clients.client_name": {
      "value": "AT&T",
      "filterable_value": "\"AT&T\""
    },
    "competitor_updates.metric": {
      "value": "JOB_SALARY",
      "filterable_value": "\"JOB_SALARY\""
    },
    "competitor_updates.updates": {
      "value": "AT&T has increased salaries  in Texas by 16.32%.",
      "filterable_value": "\"AT&T has increased salaries  in Texas by 16.32%.\""
    },
    "competitor_updates.value": {
      "value": "16.82%",
      "filterable_value": "\"16.32%\""
    },
    "competitor_updates.location": {
      "value": "Texas"
    }
  },
  {
    "clients.client_name": {
      "value": "Spectrum"
    },
    "competitor_updates.metric": {
      "value": "JOB_LOCATION",
      "filterable_value": "\"JOB_LOCATION\""
    },
    "competitor_updates.updates": {
      "value": "Spectrum has started posting jobs in Texas."
    },
    "competitor_updates.value": {
      "value": "Texas,New York"
    },
    "competitor_updates.location": {
      "value": null,
      "filterable_value": "NULL"
    }
  },
  {
    "clients.client_name": {
      "value": "T-Mobile",
      "filterable_value": "\"T-Mobile\""
    },
    "competitor_updates.metric": {
      "value": "JOB_POSTING",
      "filterable_value": "\"JOB_POSTING\""
    },
    "competitor_updates.updates": {
      "value": "T-Mobile has increased their hiring volume by 42.86%.",
      "filterable_value": "\"T-Mobile has increased their hiring volume by 42.86%.\""
    },
    "competitor_updates.value": {
      "value": "42.86%",
      "filterable_value": "\"42.86%\""
    },
    "competitor_updates.location": {
      "value": null,
      "filterable_value": "NULL"
    }
  }
]