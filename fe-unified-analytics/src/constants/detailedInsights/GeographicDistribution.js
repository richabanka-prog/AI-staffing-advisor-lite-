export const FILTER_CONFIG = {
  title: "Performance metrics",
  inputType: "radio",
  metricTargetKey: "filter_data.attributes",
  metricValueKey: "value",
  filterTargetKey: "filter_data.keys",
  filterValueKey: "value",
  filtersToUpdate: [
    {
      name: "statsDisplayParameter",
    },
  ],
  defaultFilters: [
    {
      name: "Spend",
    },
  ],
}

export const WIDGET_CONFIG = {
  "showTitle": false,
  "title": "Geographic distribution on",
  "optionSelection": false,
  "countrySelection": false,
  "countryTargetKey": "view_geographical_events.joveo_country",
  "countryValueKey": "value",
  "stateTargetKey": "view_geographical_events.joveo_state",
  "stateValueKey": "value",
  "hcTargetKey": "view_geographical_events.hc_key",
  "hcValueKey": "value",
  "metricTargetKey": "view_geographical_events.dimension_1",
  "metricValueKey": "value",
  "countryFilter": true,
  "lookerFilters": [
    {
      "key": "country",
      "filterTargetKey": "view_geographical_events.joveo_country",
      "filterValueKey": "value"
    }
  ],
  "filtersToUpdate": [
    {
      "name": "countryFilter"
    }
  ],
  "viewMore": false
}

export const TABLE_CONFIG = {
  "pagination": false,
  "fillEmptyRows": true,
  "dynamicColumns": true,
  "dynamicRows": false,
  "currencyTargetKey": "view_geographical_events.currency",
  "currencyValueKey": "value",
  "columns": [
    {
      "title": "Joveo State",
      "dataTargetKey": "view_geographical_events.joveo_state",
      "dataValueKey": "value"
    },
    {
      "title": "$$1",
      "dataTargetKey": "view_geographical_events.dimension_1",
      "dataValueKey": "value",
      "type": "number"
    }
  ],
  "lookerFilters": [
    {
      "name": "view_geographical_events.parameter_1"
    }
  ],
  "units": [
    {
      "name": "spend",
      "type": "currency"
    },
    {
      "name": "cta",
      "type": "percentage"
    },
    {
      "name": "cpc",
      "type": "currency"
    },
    {
      "name": "cpa",
      "type": "currency"
    },
    {
      "name": "cph",
      "type": "currency"
    },
    {
      "name": "ath",
      "type": "percentage"
    }
  ]
}